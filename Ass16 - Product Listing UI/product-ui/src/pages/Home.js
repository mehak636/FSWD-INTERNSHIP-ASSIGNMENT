import React, { useState } from "react";
import products from "../products";

function Home({ setCart }) {
  const [search, setSearch] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🛒 Premium Store</h1>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products">
        {filtered.map((p) => (
          <div className="card" key={p.id}>
            
            <span className="badge">{p.tag}</span>

            <div className="image-box">
              <img src={p.image} alt={p.name} />
            </div>

            <h2>{p.name}</h2>
            <p className="price">₹{p.price}</p>
            <p>⭐ {p.rating}</p>

            <button onClick={() => setCart(prev => [...prev, p])}>
              Add to Cart
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;