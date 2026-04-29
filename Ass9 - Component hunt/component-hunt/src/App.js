import React from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import VideoCard from "./components/videocard";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <div>

      <Navbar />

      <div className="main">

        <Sidebar />

        <div className="videos">

          <VideoCard
            title="Learn React in 30 Minutes"
            channel="Programming Hub"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbB4lF2K1_RP68-MyBBwrQ737olZ2py7ZtYw&s"
          />

          <VideoCard
            title="JavaScript Full Course"
            channel="Code Academy"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Fa9M7dJGattXphE9tJ6meVv1_WF_Xe3cwA&s"
          />

          <VideoCard
            title="CSS Flexbox Tutorial"
            channel="Frontend Dev"
            image="https://i.ytimg.com/vi/wsTv9y931o8/hq720.jpg"
          />

          <VideoCard
            title="Build Website with HTML"
            channel="Web School"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMrtInlE7r5SwWlhxi8bQNvae-xlI6zLT2qg&s"
          />

          <VideoCard
            title="Node.js Crash Course"
            channel="Backend Master"
            image="https://i.ytimg.com/vi/fBNz5xF-Kx4/maxresdefault.jpg"
          />

          <VideoCard
            title="React Hooks Explained"
            channel="Dev Simplified"
            image="https://i.ytimg.com/vi/TNhaISOUy6Q/maxresdefault.jpg"
          />

          <VideoCard
            title="Learn Git and GitHub"
            channel="Code World"
            image="https://i.ytimg.com/vi/RGOj5yH7evk/maxresdefault.jpg"
          />

          <VideoCard
            title="Python for Beginners"
            channel="Programming Hub"
            image="https://i.ytimg.com/vi/_uQrJ0TkZlc/maxresdefault.jpg"
          />

          <VideoCard
            title="UI/UX Design Basics"
            channel="Design Studio"
            image="https://i.ytimg.com/vi/c9Wg6Cb_YlU/maxresdefault.jpg"
          />

          <VideoCard
            title="Full Stack Web Development"
            channel="Tech Academy"
            image="https://i.ytimg.com/vi/nu_pCVPKzTk/maxresdefault.jpg"
          />

          {/* Added 2 more videos */}

          <VideoCard
            title="Learn TypeScript Basics"
            channel="Code Academy"
            image="https://i.ytimg.com/vi/BwuLxPH8IDs/maxresdefault.jpg"
          />

          <VideoCard
            title="Next.js Full Course"
            channel="Web Dev Simplified"
            image="https://i.ytimg.com/vi/Sklc_fQBmcs/maxresdefault.jpg"
          />

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default App;