const express = require("express");
const app = express();

const PORT = 3000;

// -------- DATA -------- //
const students = [
  { name: "Amit", course: "AI" },
  { name: "Riya", course: "FullStack" },
  { name: "Rahul", course: "DataScience" }
];

const courses = ["AI", "ML", "FullStack", "DataScience"];

// -------- FUNCTION FOR DATE -------- //
function getDateTime() {
  return new Date().toLocaleString();
}

// -------- API ROUTES -------- //

// Students API
app.get("/students", (req, res) => {
  res.json(students);
});

// Courses API
app.get("/courses", (req, res) => {
  res.json(courses);
});

// -------- WEBSITE ROUTES -------- //

// Home Page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Home</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          text-align: center;
          background: linear-gradient(to right, #6a11cb, #2575fc);
          color: white;
          margin: 0;
          padding: 0;
        }
        nav {
          background: rgba(0,0,0,0.3);
          padding: 15px;
        }
        nav a {
          color: white;
          margin: 0 15px;
          text-decoration: none;
          font-size: 18px;
          font-weight: bold;
        }
        nav a:hover {
          text-decoration: underline;
        }
        h1 {
          margin-top: 60px;
          font-size: 40px;
        }
        p {
          font-size: 20px;
        }
      </style>
    </head>
    <body>

      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
      </nav>

      <h1>Welcome to My Website</h1>
      <p>Current Date & Time:</p>
      <p><b>${getDateTime()}</b></p>

    </body>
    </html>
  `);
});

// About Page
app.get("/about", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>About</title>
      <style>
        body { font-family: Arial; text-align: center; background:#f4f4f4; }
        h1 { color:#333; margin-top:50px; }
        p { font-size:18px; }
        a { text-decoration:none; color:blue; }
      </style>
    </head>
    <body>
      <h1>About Us</h1>
      <p>Hi,my name is Mehak Azmath Iam coding enthusiastic eager to learn new things explore more on tecjnologies work on it and gain experience.</p>
      <p><b>${getDateTime()}</b></p>
      <a href="/">Go Back</a>
    </body>
    </html>
  `);
});

// Services Page
app.get("/services", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Services</title>
      <style>
        body { font-family: Arial; text-align: center; background:#eaf7ff; }
        h1 { margin-top:50px; }
      </style>
    </head>
    <body>
      <h1>Our Services</h1>
      <p>Web Development</p>
      <p>App Development</p>
      <p><b>${getDateTime()}</b></p>
      <a href="/">Go Back</a>
    </body>
    </html>
  `);
});

// Contact Page
app.get("/contact", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Contact</title>
      <style>
        body { font-family: Arial; text-align: center; background:#fff3e6; }
        h1 { margin-top:50px; }
      </style>
    </head>
    <body>
      <h1>Contact Us</h1>
      <p>Email: mehakazmath567@gmail.com</p>
      <p>Phone: 1234567890</p>
      <p><b>${getDateTime()}</b></p>
      <a href="/">Go Back</a>
    </body>
    </html>
  `);
});

// -------- SERVER -------- //
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});