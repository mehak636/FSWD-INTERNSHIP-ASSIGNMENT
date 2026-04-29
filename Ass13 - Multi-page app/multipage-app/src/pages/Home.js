import React from "react";
import { useNavigate } from "react-router-dom";

function Home(){

  const navigate = useNavigate();

  return(
    <div className="card">

      <h1>Welcome</h1>

      <p>
        This is a modern <span className="highlight">Multi-Page React Application</span>.
      </p>

      <p>
        Built using React Router with a clean and aesthetic interface.
      </p>

      <button 
        className="btn"
        onClick={() => navigate("/about")}
      >
        Explore More
      </button>

    </div>
  )
}

export default Home;