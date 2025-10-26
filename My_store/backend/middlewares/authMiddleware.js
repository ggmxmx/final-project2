import admin from "../config/firebaseAdmin.js";
import User from "../models/User.js";

// Verify Firebase token
export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) return res.status(401).json({ error: "Missing token" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = { uid: decoded.uid, email: decoded.email };

    // Load or create user in MongoDB
    let userDoc = await User.findOne({ uid: decoded.uid });
    if (!userDoc) userDoc = await User.create({ uid: decoded.uid, email: decoded.email });

    req.currentUser = userDoc;
    next();
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};
