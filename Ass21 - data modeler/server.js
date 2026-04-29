const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// ✅ Import Models
const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

// ✅ Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));


// 🌐 Home Route
app.get("/", (req, res) => {
  res.send("🚀 Blog API Running");
});


// 👤 CREATE USER
app.get("/create-user", async (req, res) => {
  try {
    const user = new User({
      name: "Mehak",
      email: "mehak@gmail.com",
      password: "123456"
    });

    await user.save();
    res.json(user);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 📝 CREATE POST
app.get("/create-post", async (req, res) => {
  try {
    // get first user
    const user = await User.findOne();

    if (!user) return res.send("❌ No user found. Create user first");

    const post = new Post({
      title: "My First Blog",
      content: "This is blog content",
      author: user._id,
      tags: ["tech", "node"]
    });

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 💬 CREATE COMMENT
app.get("/create-comment", async (req, res) => {
  try {
    const user = await User.findOne();
    const post = await Post.findOne();

    if (!user || !post) return res.send("❌ Create user & post first");

    const comment = new Comment({
      text: "Nice blog!",
      user: user._id,
      post: post._id
    });

    await comment.save();
    res.json(comment);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 📄 GET ALL POSTS WITH AUTHOR
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find().populate("author");
    res.json(posts);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// 💬 GET COMMENTS WITH USER & POST
app.get("/comments", async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("user")
      .populate("post");

    res.json(comments);

  } catch (err) {
    res.status(500).send(err.message);
  }
});


// ▶️ START SERVER
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});