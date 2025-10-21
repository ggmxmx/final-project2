// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// Optional: only import analytics if you really use it
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD99evNhX7NFxoZh-_psaHNiwzNub7hJgU",
  authDomain: "my-store-85943.firebaseapp.com",
  projectId: "my-store-85943",
  storageBucket: "my-store-85943.firebasestorage.app",
  messagingSenderId: "49958931653",
  appId: "1:49958931653:web:caac9e4c8e2e21a2b174ac",
  measurementId: "G-LC57E06SS9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Create and export the Auth instance for login/signup
export const auth = getAuth(app);

// Optional: Initialize Analytics (browser-only)
// let analytics;
// if (typeof window !== "undefined") {
//   analytics = getAnalytics(app);
// }
// export { analytics };
