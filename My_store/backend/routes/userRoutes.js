import express from "express";
import admin from "firebase-admin";
import User from "../models/User.js"; // Your Mongoose model

const router = express.Router();

// ✅ Middleware to verify Firebase token
const verifyFirebaseToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken; // contains uid, email, etc.
    next();
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

// ✅ Route: Create new user after Firebase signup
router.post("/signup", verifyFirebaseToken, async (req, res) => {
  try {
    const { name, email } = req.body;
    const firebaseUid = req.user.uid; // 👈 comes from Firebase token

    // Check if user already exists
    let existingUser = await User.findOne({ email });
    if (existingUser)
      return res
        .status(200)
        .json({ message: "User already exists", user: existingUser });

    // Create user in MongoDB
    const newUser = await User.create({
      name,
      email,
      firebaseUid,
      role: "user",
    });

    res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
});

// ✅ Optional: Get logged-in user's profile (for testing)
router.get("/me", verifyFirebaseToken, async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.user.uid });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching user" });
  }
});

// Add this at the bottom of routes/userRoutes.js
router.get("/role", verifyFirebaseToken, async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.user.uid });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ role: user.role });
  } catch (error) {
    res.status(500).json({ message: "Error getting role", error: error.message });
  }
});


export default router;
