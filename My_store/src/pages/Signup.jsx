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
  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2️⃣ Get Firebase ID token
      const token = await user.getIdToken();

      // 3️⃣ Save user in MongoDB
      await axios.post(
        "http://localhost:4000/api/users/signup",
        { name: displayName, email: user.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Signup successful! User saved in MongoDB.");
      navigate("/");
    } catch (error) {
      console.error("Signup failed:", error);
      alert("Signup failed: " + (error.response?.data?.message || error.message));
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const token = await user.getIdToken();

      await axios.post(
        "http://localhost:4000/api/users/signup",
        { name: user.displayName, email: user.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Google signup successful!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Google sign-in failed: " + err.message);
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
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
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
          style={{
            width: "100%",
            backgroundColor: "#222",
            color: "#fff",
            border: "none",
            padding: "0.75rem",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </form>

      <div style={{ textAlign: "center", margin: "1rem 0", color: "#666" }}>— or —</div>

      <button
        onClick={handleGoogleSignup}
        style={{
          backgroundColor: "#4285F4",
          color: "#fff",
          border: "none",
          padding: "0.75rem",
          width: "100%",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Continue with Google
      </button>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;
