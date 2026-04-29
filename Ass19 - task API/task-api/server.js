const express = require("express");
const app = express();

app.use(express.json());

// Import routes
const taskRoutes = require("./routes/tasks");

// Use routes
app.use("/tasks", taskRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("✅ Task API Running");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});