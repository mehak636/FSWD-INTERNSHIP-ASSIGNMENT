const express = require("express");
const app = express();

const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// -------- BLOG DATA -------- //
let blogs = [
  { id: 1, title: "First Blog", content: "This is my first blog 🚀" },
  { id: 2, title: "Node.js", content: "Backend made easy ⚡" }
];

// -------- STYLE (BIG + AESTHETIC) -------- //
const style = `
<style>
  body {
    margin: 0;
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(to right, #667eea, #764ba2);
    color: white;
    font-size: 20px;
  }

  nav {
    text-align: center;
    padding: 20px;
    background: rgba(0,0,0,0.3);
  }

  nav a {
    color: white;
    margin: 0 20px;
    text-decoration: none;
    font-weight: bold;
    font-size: 22px;
  }

  nav a:hover {
    text-decoration: underline;
  }

  .container {
    text-align: center;
    padding: 40px;
  }

  h1 {
    font-size: 42px;
  }

  h3 {
    font-size: 26px;
  }

  p {
    font-size: 20px;
  }

  .card {
    background: white;
    color: black;
    padding: 25px;
    margin: 20px auto;
    width: 400px;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    transition: 0.3s;
  }

  .card:hover {
    transform: scale(1.05);
  }

  input, textarea {
    width: 85%;
    padding: 15px;
    margin: 10px;
    border-radius: 10px;
    border: none;
    font-size: 18px;
  }

  textarea {
    height: 120px;
  }

  button {
    padding: 12px 25px;
    border: none;
    background: #667eea;
    color: white;
    border-radius: 10px;
    cursor: pointer;
    font-size: 18px;
  }

  button:hover {
    background: #5a67d8;
  }
</style>
`;

// -------- HOME -------- //
app.get("/", (req, res) => {
  res.send(`
    ${style}
    <nav>
      <a href="/">Home</a>
      <a href="/blogs">Blogs</a>
    </nav>

    <div class="container">
      <h1>✨ Welcome to My Blog App</h1>
      <p>Create, read and enjoy blogs easily 🚀</p>
    </div>
  `);
});

// -------- BLOG PAGE (FORM + LIST) -------- //
app.get("/blogs", (req, res) => {

  const blogList = blogs.map(blog => `
    <div class="card">
      <h3>${blog.title}</h3>
      <p>${blog.content}</p>
    </div>
  `).join("");

  res.send(`
    ${style}
    <nav>
      <a href="/">Home</a>
      <a href="/blogs">Blogs</a>
    </nav>

    <div class="container">
      <h1>📝 Create Blog</h1>

      <form method="POST" action="/add-blog">
        <input type="text" name="title" placeholder="Enter Title" required />
        <br>
        <textarea name="content" placeholder="Write your blog..." required></textarea>
        <br>
        <button type="submit">Add Blog</button>
      </form>

      <h1>📚 All Blogs</h1>
      ${blogList}
    </div>
  `);
});

// -------- ADD BLOG -------- //
app.post("/add-blog", (req, res) => {
  const { title, content } = req.body;

  const newBlog = {
    id: blogs.length + 1,
    title,
    content
  };

  blogs.push(newBlog);

  res.redirect("/blogs");
});

// -------- 404 PAGE -------- //
app.use((req, res) => {
  res.status(404).send(`
    ${style}
    <div class="container">
      <h1>🚫 404 Page Not Found</h1>
      <a href="/">Go Home</a>
    </div>
  `);
});

// -------- SERVER -------- //
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});