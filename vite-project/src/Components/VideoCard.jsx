import React from "react";
import "./VideoCard.css";

function VideoCard({video,onClick}){
    return (
        <div className="video-card" onClick={()=>onClick(video)}>
          <div className="thumbnail-container">
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="thumbnail"
              />
            <span className="duration">
               {video.duration}
            </span>  
            {video.isLive && <span className="live-badge">Live</span>}
          </div>
          <div className="video-info">
            <h3 className="video-title">{video.title}</h3>
            <p className="video-author">{video.author}</p>
            <p className="video-meta">
                {video.views} views.{video.uploadTime}
            </p>
          </div>
        </div>
    )
}

export default VideoCard;
