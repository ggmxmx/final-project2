// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { motion } from "framer-motion";

const ProfilePage = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="text-center text-gray-600 border border-gray-200 bg-white/70 backdrop-blur-sm rounded-3xl shadow-sm p-10">
          <h2 className="text-2xl font-semibold mb-3">You’re not logged in</h2>
          <p>Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto mt-16 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-md p-8"
    >
      <div className="flex flex-col items-center">
        <div className="border-4 border-gray-100 rounded-full p-1">
          <img
            src={user.photoURL || "https://placehold.co/120x120"}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover shadow-sm"
          />
        </div>

        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          {user.displayName || "Unnamed User"}
        </h2>
        <p className="text-gray-500 border-b border-gray-200 pb-2 w-full text-center mt-2">
          {user.email}
        </p>

        <div className="w-full mt-8 space-y-3">
          <button
            onClick={() => signOut(auth)}
            className="w-full border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 py-2 rounded-xl font-medium"
          >
            Log Out
          </button>

          <button
            onClick={() => alert('Feature coming soon!')}
            className="w-full border border-blue-400 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 py-2 rounded-xl font-medium"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
