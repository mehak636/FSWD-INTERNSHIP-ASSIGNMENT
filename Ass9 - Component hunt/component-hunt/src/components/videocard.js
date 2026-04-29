import React from "react";

function VideoCard({ title, channel, image }) {
  return (
    <div className="videoCard">

      <img src={image} alt="thumbnail" />

      <div className="videoInfo">
        <h3>{title}</h3>
        <p>{channel}</p>
      </div>

    </div>
  );
}

export default VideoCard;