const express = require("express");
const router = express.Router();

// ✅ Dummy books data
let books = [
  { id: 1, title: "Atomic Habits", author: "James Clear" },
  { id: 2, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" }
];

// ✅ GET all books
router.get("/", (req, res) => {
  res.json(books);
});

module.exports = router;