const express = require("express");

const app = express();
const PORT = 5000;

// Home
app.get("/", (req, res) => {
  res.send("🏠 Welcome! This is the main homepage of our server.");
});

// Route 1
app.get("/greeting", (req, res) => {
  res.send("👋 Hello! Hope you are having a great day!");
});

// Route 2
app.get("/motivation", (req, res) => {
  res.send("🔥 Keep going! Success is near!");
});

// Route 3
app.get("/joke", (req, res) => {
  res.send("😂 Why do programmers hate bugs? Because they prefer features!");
});

// Route 4
app.get("/quote", (req, res) => {
  res.send("💡 'Believe in yourself and all that you are.'");
});

// Route 5
app.get("/info", (req, res) => {
  res.send("ℹ️ This server is built using Node.js and Express.");
});

// 404 (must be last)
app.use((req, res) => {
  res.status(404).send("❌ Page not found");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});