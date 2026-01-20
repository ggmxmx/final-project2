import React, { useState, useEffect } from "react";
import axios from "axios";
import { auth } from "../firebase";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "",
    stock: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const getAuthToken = async () => {
    const user = auth.currentUser;
    if (!user) throw new Error("No user logged in");
    return await user.getIdToken();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await getAuthToken();
      
      if (editingId) {
        // Update existing product
        await axios.put(
          `http://localhost:4000/api/products/${editingId}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Product updated successfully!");
      } else {
        // Create new product
        await axios.post(
          "http://localhost:4000/api/products",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Product created successfully!");
      }

      // Reset form and refresh products
      setFormData({
        title: "",
        description: "",
        price: "",
        imageUrl: "",
        category: "",
        stock: "",
      });
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      console.error("Error creating/updating product:", error);
      alert("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl || "",
      category: product.category || "",
      stock: product.stock || "",
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const token = await getAuthToken();
      
      await axios.delete(`http://localhost:4000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Error deleting product: " + (error.response?.data?.message || error.message));
    }
  };

  const handleCancel = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      imageUrl: "",
      category: "",
      stock: "",
    });
    setEditingId(null);
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Admin Dashboard</h1>\

      <a></a>

      {/* Product Form */}
      <div
        style={{
          backgroundColor: "#f5f5f5",
          padding: "2rem",
          borderRadius: "8px",
          marginBottom: "3rem",
          border: "2px solid #ddd",
        }}
      >
        <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Product Name"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            disabled={loading}
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            disabled={loading}
            rows="4"
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            disabled={loading}
            step="0.01"
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            disabled={loading}
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            disabled={loading}
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="number"
            placeholder="Stock"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
            disabled={loading}
            style={{
              display: "block",
              width: "100%",
              margin: "1rem 0",
              padding: "0.75rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                flex: 1,
                backgroundColor: loading ? "#666" : "#28a745",
                color: "#fff",
                border: "none",
                padding: "0.75rem",
                borderRadius: "4px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              {loading ? "Processing..." : editingId ? "Update Product" : "Add Product"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                style={{
                  flex: 1,
                  backgroundColor: "#6c757d",
                  color: "#fff",
                  border: "none",
                  padding: "0.75rem",
                  borderRadius: "4px",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Products List */}
      <div>
        <h2 style={{ marginBottom: "1rem" }}>Products List ({products.length})</h2>
        {products.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666", padding: "2rem" }}>
            No products yet. Add your first product above!
          </p>
        ) : (
          <div style={{ display: "grid", gap: "1rem" }}>
            {products.map((product) => (
              <div
                key={product._id}
                style={{
                  display: "flex",
                  gap: "1rem",
                  padding: "1.5rem",
                  border: "2px solid #ddd",
                  borderRadius: "8px",
                  backgroundColor: "#fff",
                }}
              >
                {product.imageUrl && (
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: "1px solid #ddd",
                    }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "0 0 0.5rem 0" }}>{product.title}</h3>
                  <p style={{ color: "#666", margin: "0.5rem 0" }}>
                    {product.description}
                  </p>
                  <p style={{ margin: "0.5rem 0" }}>
                    <strong>Price:</strong> ${product.price}
                  </p>
                  {product.category && (
                    <p style={{ margin: "0.5rem 0" }}>
                      <strong>Category:</strong> {product.category}
                    </p>
                  )}
                  {product.stock !== undefined && (
                    <p style={{ margin: "0.5rem 0" }}>
                      <strong>Stock:</strong> {product.stock}
                    </p>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <button
                    onClick={() => handleEdit(product)}
                    style={{
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "none",
                      padding: "0.5rem 1rem",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      padding: "0.5rem 1rem",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;