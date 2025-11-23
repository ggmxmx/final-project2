import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../firebase";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();

  const saveUserToDatabase = async (user, name) => {
    try {
      console.log("=== SIGNUP DEBUG START ===");
      console.log("1. User created in Firebase");
      console.log("   UID:", user.uid);
      console.log("   Email:", user.email);
      
      // Wait a bit for Firebase to fully process the user
      console.log("2. Waiting 1 second for Firebase to process...");
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Force refresh the token to ensure it's valid
      console.log("3. Getting Firebase ID token...");
      const token = await user.getIdToken(true);
      
      console.log("4. Token generated successfully");
      console.log("   Length:", token.length, "characters");
      console.log("   Preview:", token.substring(0, 30) + "...");
      
      console.log("5. Sending request to backend...");
      console.log("   URL: http://localhost:4000/api/users/signup");
      console.log("   Data:", { name, email: user.email });
      
      const response = await axios.post(
        "http://localhost:4000/api/users/signup",
        { 
          name: name || user.displayName || "User", 
          email: user.email 
        },
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          } 
        }
      );

      console.log("User saved to database:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error saving to database:", error.response?.data || error.message);
      throw error;
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Creating Firebase user...");
      
      // Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      console.log("Firebase user created:", user.uid);

      // Save to MongoDB
      await saveUserToDatabase(user, displayName);

      alert("Signup successful! Welcome to the store.");
      navigate("/");
    } catch (error) {
      console.error("Signup failed:", error);
      
      // Provide more specific error messages
      let errorMessage = "Signup failed: ";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage += "This email is already registered.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage += "Password should be at least 6 characters.";
      } else if (error.code === 'auth/invalid-email') {
        errorMessage += "Invalid email address.";
      } else if (error.response?.status === 401) {
        errorMessage += "Authentication failed. Please try again.";
      } else {
        errorMessage += error.response?.data?.message || error.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    
    try {
      console.log("Starting Google sign-in...");
      
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      console.log("Google sign-in successful:", user.uid);

      // Save to MongoDB
      await saveUserToDatabase(user, user.displayName);

      alert("Google signup successful! Welcome to the store.");
      navigate("/");
    } catch (err) {
      console.error("Google sign-in error:", err);
      
      let errorMessage = "Google sign-in failed: ";
      if (err.code === 'auth/popup-closed-by-user') {
        errorMessage += "Sign-in popup was closed.";
      } else if (err.code === 'auth/cancelled-popup-request') {
        errorMessage += "Sign-in cancelled.";
      } else {
        errorMessage += err.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "3rem auto",
        padding: "2rem",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Create Account</h2>

      <form onSubmit={handleSignup} style={{ marginTop: "1rem" }}>
        <input
          type="text"
          placeholder="Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
          disabled={loading}
          style={{
            display: "block",
            width: "100%",
            margin: "1rem 0",
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          style={{
            display: "block",
            width: "100%",
            margin: "1rem 0",
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="password"
          placeholder="Password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
          minLength="6"
          style={{
            display: "block",
            width: "100%",
            margin: "1rem 0",
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            backgroundColor: loading ? "#666" : "#222",
            color: "#fff",
            border: "none",
            padding: "0.75rem",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      <div style={{ textAlign: "center", margin: "1rem 0", color: "#666" }}>
        — or —
      </div>

      <button
        onClick={handleGoogleSignup}
        disabled={loading}
        style={{
          backgroundColor: loading ? "#888" : "#4285F4",
          color: "#fff",
          border: "none",
          padding: "0.75rem",
          width: "100%",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Processing..." : "Continue with Google"}
      </button>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;