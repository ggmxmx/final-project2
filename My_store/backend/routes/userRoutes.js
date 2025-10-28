import express from "express";
import admin from "firebase-admin";
import User from "../models/User.js"; // Your Mongoose model

const router = express.Router();

// Verify Firebase token middleware
const verifyFirebaseToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (err) {
    console.error("Token verification failed:", err);
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

// POST /api/users/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email } = req.body;

    // Check if user already exists
    let existingUser = await User.findOne({ email });
    if (existingUser) return res.status(200).json({ message: "User already exists" });

    // Create new user in MongoDB
    const newUser = await User.create({
      name,
      email,
      role: "user",
    });

    res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating user" });
  }
});

export default router;