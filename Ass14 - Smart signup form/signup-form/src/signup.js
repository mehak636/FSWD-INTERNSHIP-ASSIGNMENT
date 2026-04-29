import React, { useState } from "react";
import "./App.css";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("❌ Please enter a valid email address");
      return;
    }

    // Password validation
    if (password.length < 8) {
      setMessage("❌ Password must be at least 8 characters");
      return;
    }

    setMessage("✅ Signup Successful!");
  };

  return (
    <div className="form-container">

      <h1>Smart Signup Form</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Signup</button>

      </form>

      <p className="message">{message}</p>

    </div>
  );
}

export default Signup;