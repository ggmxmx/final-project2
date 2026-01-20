import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import './styles.css'

import axios from "axios"; // ✅ Don't forget to import axios!

const ProductPage = () => {

  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  const [products, setProducts] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("http://localhost:4000/api/products");
        setProducts(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts();
  }, []);
  function addToCart() {
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  alert("Product added to cart!");

  // Check if product already in cart
  const existingItem = cartItems.find((item) => item._id === product._id);

  if (existingItem) {
    // Increase quantity
    existingItem.quantity += 1;
  } else {
    // Add new item with quantity
    cartItems.push({ ...product, quantity: 1 });
  }

  // Save back to localStorage
  localStorage.setItem("cartItems", JSON.stringify(cartItems));

  console.log(cartItems);
}


  const product = products.find(item => item._id === id);

  return (
    <div>
      <h2>{products.title}</h2>
      {product ? (
        <div className="product-details">
                    <img src={product.imageUrl} alt={product.title} />
          <p>Name: {product.title}</p>
          <p>Price: ${product.price}</p>
          <p>Description: {product.description}</p>
          <button onClick={addToCart}>add to the cart</button>
        </div>
      ) : (
        <p>Loading or product not found...</p>
      )}
    </div>
  );
};

export default ProductPage;