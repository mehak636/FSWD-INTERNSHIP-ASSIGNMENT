import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">YouTube</div>

      <input
        type="text"
        placeholder="Search videos..."
        className="search"
      />

      <div className="profile">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFCsBL7OOuE1Zx5vT_xL3ZwMHO9h44kpSeSg&s"
          alt="profile"
        />
      </div>
    </div>
  );
}

export default Navbar;