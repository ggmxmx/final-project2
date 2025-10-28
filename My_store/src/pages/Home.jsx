import React from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";



const Home = () => {
  let products = []
  async function fetchProducts() {
  const response = await axios.get("http://localhost:4000/api/products");
  products = response.data;
  console.log(products);

}

  fetchProducts();
  
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1rem",
    }}>
      {/* {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))} */}
    </div>
  );
};

export default Home;
