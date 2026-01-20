// src/pages/CartPage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const CartPage = () => {
  const { user, role } = useAuth();
  const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem("cartItems")) || []);

  const handleRemove = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  }


  const handleQuantityChange = (id, qty) => {
    setCartItems(cartItems.map((item) => item._id === _id ? { ...item, quantity: qty } : item));
  };


 async function handleCheckout() {
  if (user) { 
    const token = user.accessToken;
    
    // Check the user object
    console.log("User UID:", user.uid);
    console.log("Token (first 50 chars):", token?.substring(0, 50));
    
    if (!token) {
      alert("Authentication token not found. Please log in again.");
      return;
    }
    
    try {
      const items = cartItems.map(item => ({
        productId: item._id,
        title: item.title,
        quantity: item.quantity
      }));
      
      console.log("Sending items:", items);
      
      const response = await axios.post("http://localhost:4000/api/orders", 
        { items },
        {
          headers: {
            Authorization: `Bearer ${token}` 
          }
        }
      );
      
      console.log("Order success:", response.data);
      
      setCartItems([]);
      localStorage.removeItem("cartItems");
      alert("Order placed successfully! ✅");
      
    } catch (error) {
      console.error("Error response data:", error.response?.data);
      alert(`Order failed: ${error.response?.data?.error || error.message}`);
    }
  } else {
    alert("Please log in to checkout");
  }
}
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto mt-14 p-6 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-md"
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">🛍️ Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500 text-lg py-20 border border-gray-200 rounded-2xl">
          Your cart is empty 🕊️
        </div>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between border border-gray-100 rounded-2xl p-4 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-4">
                <img src={item.imageUrl} alt={item.title} className="w-20 h-20 object-cover rounded-xl border border-gray-200" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-700">{item.title}</h3>
                  <p className="text-gray-500">${item.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={item.quantity}
                  min="1"
                  onChange={(e) => handleQuantityChange(item.id, +e.target.value)}
                  className="w-16 text-center border border-gray-300 rounded-xl p-1"
                />
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-500 hover:text-red-600 transition-all border border-transparent hover:border-red-500 rounded-lg p-1"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          ))}

          <div className="flex justify-between items-center mt-8 bg-gray-50 p-4 rounded-2xl border border-gray-200 shadow-inner">
            <p className="text-lg font-semibold text-gray-700">
              Subtotal: <span className="text-blue-600">${subtotal.toFixed(2)}</span>
            </p>
            <button
              onClick={handleCheckout}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-xl font-medium transition-all"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CartPage;
