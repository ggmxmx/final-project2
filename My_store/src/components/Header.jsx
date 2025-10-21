import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import React from "react";
import "./styles.css";

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <header className="header">
      <h1>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          MyStore
        </Link>
      </h1>

      <form className="head-form">
        <input
          type="text"
          className="search-bar"
          placeholder="Search products..."
        />
      </form>

      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/cart" style={{ color: "#fff" }}>Cart</Link>
        <Link to="/wishlist" style={{ color: "#fff" }}>Wishlist</Link>
        {user ? (
          <>
            <Link to="/profile" style={{ color: "#fff" }}>Profile</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#fff" }}>Login</Link>
            <Link to="/signup" style={{ color: "#fff" }}>Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
