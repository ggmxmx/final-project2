import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { auth } from "../firebase";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", image: "", description: "" });
  const [editing, setEditing] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:4000/api/products");
    const data = await res.json();
    setProducts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = await auth.currentUser.getIdToken();
    const method = editing ? "PUT" : "POST";
    const url = editing
      ? `http://localhost:4000/api/products/${editing}`
      : "http://localhost:4000/api/products";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    setForm({ name: "", price: "", image: "", description: "" });
    setEditing(null);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    const token = await auth.currentUser.getIdToken();
    await fetch(`http://localhost:4000/api/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto mt-12 p-8 bg-white border border-gray-200 rounded-3xl shadow-lg"
    >
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Admin Dashboard</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <input
          type="text"
          placeholder="Product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border border-gray-300 rounded-xl p-2"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border border-gray-300 rounded-xl p-2"
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="border border-gray-300 rounded-xl p-2 md:col-span-2"
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border border-gray-300 rounded-xl p-2 md:col-span-2"
        />
        <button
          type="submit"
          className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl transition-all"
        >
          {editing ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Products List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="border border-gray-200 rounded-2xl shadow-sm p-4 flex flex-col"
          >
            <img
              src={p.image || "https://placehold.co/200x200"}
              alt={p.name}
              className="rounded-xl mb-3"
            />
            <h3 className="text-xl font-semibold text-gray-800">{p.name}</h3>
            <p className="text-gray-500">${p.price}</p>
            <p className="text-sm text-gray-400 mt-2 flex-grow">{p.description}</p>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setForm(p) || setEditing(p._id)}
                className="text-blue-500 border border-blue-400 rounded-xl px-3 py-1 hover:bg-blue-50"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="text-red-500 border border-red-400 rounded-xl px-3 py-1 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
