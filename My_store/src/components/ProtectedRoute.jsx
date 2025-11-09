import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, role, loading } = useAuth();
  console.log(allowedRoles)
  console.log(role)
  if (loading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/login" />;

  if (allowedRoles.length && !allowedRoles.includes(role)) return <Navigate to="/dashboard" />;

  return children;
};

export default ProtectedRoute;
