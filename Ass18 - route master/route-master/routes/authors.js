const express = require("express");
const router = express.Router();

// ✅ Dummy authors data
let authors = [
  { id: 1, name: "James Clear" },
  { id: 2, name: "Robert Kiyosaki" }
];

// ✅ GET all authors
router.get("/", (req, res) => {
  res.json(authors);
});

module.exports = router;