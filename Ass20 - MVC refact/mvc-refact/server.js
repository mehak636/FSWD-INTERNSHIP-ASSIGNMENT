const express = require("express");
const app = express();

app.use(express.json());

// Import routes
const taskRoutes = require("./routes/taskRoutes");

// Use routes
app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("✅ MVC Task API Running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});