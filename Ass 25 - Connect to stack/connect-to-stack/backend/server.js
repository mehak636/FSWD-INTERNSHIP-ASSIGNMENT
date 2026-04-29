const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const User = require("./models/User");
const auth = require("./middleware/auth");
const role = require("./middleware/role");

const app = express();

app.use(express.json());
app.use(cors());

// DB
mongoose.connect("mongodb://127.0.0.1:27017/connectstack")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Test
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Signup
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.json({ message: "User exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({ name, email, password: hashed });
  await user.save();

  res.json({ message: "Signup success" });
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "Invalid" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ message: "Invalid" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  res.json({ token });
});

// Protected
app.get("/dashboard", auth, (req, res) => {
  res.json({ message: "Welcome", user: req.user });
});

// Admin
app.get("/admin", auth, role("admin"), (req, res) => {
  res.json({ message: "Admin only" });
});

// Start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});