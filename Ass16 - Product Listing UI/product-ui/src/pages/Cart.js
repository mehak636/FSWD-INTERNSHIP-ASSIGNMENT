import React from "react";

function Cart({ cart, setCart }) {

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cart.map((item, index) => (
        <div key={index} className="card">
          <h2>{item.name}</h2>
          <p>₹{item.price}</p>
          <button onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default Cart;