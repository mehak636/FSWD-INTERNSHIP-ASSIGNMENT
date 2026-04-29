const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/User");
const auth = require("./middleware/auth");
const role = require("./middleware/role");

const app = express();
app.use(express.json());


// ================= DB CONNECTION =================
mongoose.connect("mongodb://127.0.0.1:27017/roleguard")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// ================= SIGNUP =================
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role: userRole } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: userRole || "user" // default role
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ================= LOGIN =================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // create token (include role)
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ================= PROTECTED ROUTES =================

// 👤 USER + ADMIN
app.get("/dashboard", auth, role("user", "admin"), (req, res) => {
  res.json({
    message: "Welcome to Dashboard",
    role: req.user.role
  });
});

// 🔐 ADMIN ONLY
app.get("/admin", auth, role("admin"), (req, res) => {
  res.json({
    message: "Welcome Admin!"
  });
});


// ================= START SERVER =================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});