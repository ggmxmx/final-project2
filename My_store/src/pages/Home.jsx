import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Red Shirt", price: 25, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Blue Jeans", price: 40, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Sneakers", price: 60, image: "https://via.placeholder.com/200" },
];

const Home = () => {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1rem",
    }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default Home;
