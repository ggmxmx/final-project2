// backend/middlewares/authMiddleware.js
import admin from "firebase-admin";
import User from "../models/User.js";

// Middleware to verify Firebase token
export const verifyFirebaseToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    req.currentUser = decodedToken;  // ADD THIS LINE - your controller expects req.currentUser
    next();
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

// Middleware to check if user is admin
export const verifyAdminRole = async (req, res, next) => {
  const user = await User.findOne({ firebaseUid: req.user.uid });
  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admins only" });
  }
  req.currentUser = { ...req.user, role: user.role };  // Also set role here
  next();
};