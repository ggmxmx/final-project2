import express from "express";
import admin from "../config/firebaseAdmin.js";
import User from "../models/User.js";
import { verifyFirebaseToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// POST /api/users/signup - Create user in MongoDB after Firebase signup
router.post("/signup", async (req, res) => {
  try {
    console.log("\n=== BACKEND SIGNUP REQUEST ===");
    console.log("1. Request received");
    
    const authHeader = req.headers.authorization;
    console.log("2. Authorization header:", authHeader ? "✅ Present" : "❌ Missing");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.error("❌ No Bearer token in Authorization header");
      console.log("=== REQUEST FAILED ===\n");
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    console.log("3. Token extracted");
    console.log("   Length:", token.length, "characters");
    console.log("   Preview:", token.substring(0, 30) + "...");
    
    // Verify Firebase token
    console.log("4. Verifying token with Firebase Admin SDK...");
    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(token);
      console.log("5. ✅ Token verified successfully!");
      console.log("   User UID:", decodedToken.uid);
      console.log("   Email:", decodedToken.email);
    } catch (tokenError) {
      console.error("5. ❌ Token verification FAILED");
      console.error("   Error code:", tokenError.code);
      console.error("   Error message:", tokenError.message);
      console.error("\n🔍 TROUBLESHOOTING:");
      
      if (tokenError.code === "auth/argument-error") {
        console.error("   → Token format is invalid");
        console.error("   → Check if token was generated correctly");
      } else if (tokenError.code === "auth/id-token-expired") {
        console.error("   → Token has expired");
        console.error("   → Frontend should generate fresh token");
      } else if (tokenError.message.includes("invalid signature")) {
        console.error("   → ⚠️ PROJECT MISMATCH!");
        console.error("   → Frontend and backend using different Firebase projects");
        console.error("   → Check projectId in both places");
      }
      
      console.log("=== REQUEST FAILED ===\n");
      return res.status(401).json({ 
        message: "Unauthorized: Invalid Firebase token",
        error: tokenError.message,
        code: tokenError.code
      });
    }
    
    const { name, email } = req.body;
    console.log("6. User data from request:", { name, email });

    // Check if user already exists
    console.log("7. Checking if user exists in MongoDB...");
    let existingUser = await User.findOne({ firebaseUid: decodedToken.uid });
    
    if (existingUser) {
      console.log("8. ℹ️ User already exists in database");
      console.log("   MongoDB ID:", existingUser._id);
      console.log("=== REQUEST COMPLETED ===\n");
      return res.status(200).json({ 
        message: "User already exists", 
        user: existingUser 
      });
    }

    // Create new user in MongoDB
    console.log("8. Creating new user in MongoDB...");
    const newUser = await User.create({
      name: name || decodedToken.name || "User",
      email: email || decodedToken.email,
      firebaseUid: decodedToken.uid,
      role: "user",
    });

    console.log("9. ✅ User created successfully!");
    console.log("   MongoDB ID:", newUser._id);
    console.log("   Name:", newUser.name);
    console.log("   Email:", newUser.email);
    console.log("   Role:", newUser.role);
    console.log("=== REQUEST COMPLETED ===\n");

    res.status(201).json({ 
      message: "User created successfully", 
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error("\n=== BACKEND ERROR ===");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Stack trace:", error.stack);
    console.log("=== ERROR END ===\n");
    
    res.status(500).json({ 
      message: "Error creating user", 
      error: error.message 
    });
  }
});

// GET /api/users/role - Get current user's role
router.get("/role", verifyFirebaseToken, async (req, res) => {
  try {
    res.json({ 
      role: req.user.role,
      user: {
        name: req.user.name,
        email: req.user.email,
        id: req.user._id
      }
    });
  } catch (error) {
    console.error("Error fetching role:", error);
    res.status(500).json({ message: "Error fetching role" });
  }
});

// GET /api/users/me - Get current user info
router.get("/me", verifyFirebaseToken, async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Error fetching user" });
  }
});

export default router;