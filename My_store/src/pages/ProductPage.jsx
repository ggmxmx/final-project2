import React from "react";
import { useParams } from "react-router-dom";

const ProductPage = () => {
  const { id } = useParams();
  // You could fetch real data from API here
  return (
    <div>
      <h2>Product #{id}</h2>
      <p>Here’s more information about this product.</p>
    </div>
  );
};

export default ProductPage;
