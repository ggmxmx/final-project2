import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product._id}`)}
      className="product-card"
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img src={product.imageUrl} alt={product.title} style={{ width: "100%" , borderRadius: "10px"}} />
      <h3>{product.title}</h3>
      <p>{product.price}</p>

    </div>
  );
};

export default ProductCard;
