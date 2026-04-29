import React from "react";
import { useParams } from "react-router-dom";
import products from "../products";

function ProductDetails({ setCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  return (
    <div className="container">
     <img
  src={product.image}
  alt={product.name}
  style={{
    width: "300px",
    height: "300px",
    objectFit: "contain",
    background: "#fff",
    borderRadius: "15px",
    padding: "10px"
  }}
/>
/
      <h1>{product.name}</h1>
      <p>₹{product.price}</p>

      <button onClick={() => setCart(prev => [...prev, product])}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;