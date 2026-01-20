import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]); // ✅ use state so React tracks changes

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("http://localhost:4000/api/products");
        setProducts(response.data); // ✅ update state, triggers re-render
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts(); // ✅ only runs once when the component mounts
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "3rem",
        marginRight:"50px"
      }}
    >
      {products.map((p) => (
        <ProductCard product={p} price={p.price} /> 
      ))}
    </div>
  );
};

export default Home;
