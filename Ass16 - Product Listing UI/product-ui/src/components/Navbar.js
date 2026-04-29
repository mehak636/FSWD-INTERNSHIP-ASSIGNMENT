import React from "react";

function Navbar({ cart, setOpenCart }) {
  return (
    <div className="navbar">
      <h2>🛒 Store</h2>
      <button onClick={() => setOpenCart(true)}>
        Cart ({cart.length})
      </button>
    </div>
  );
}

export default Navbar;