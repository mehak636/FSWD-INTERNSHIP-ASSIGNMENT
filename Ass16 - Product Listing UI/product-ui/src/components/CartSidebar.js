import React from "react";

function CartSidebar({ cart, openCart }) {
  return (
    <div className={`cart ${openCart ? "open" : ""}`}>
      <h2>Your Cart</h2>

      {cart.map((item, i) => (
        <div key={i}>
          <p>{item.name}</p>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default CartSidebar;