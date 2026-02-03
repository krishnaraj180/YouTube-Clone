import React from "react";
import "./VideoPlayer.css";

function VideoPlayer({video,onClose}){
    if(!video)
        return null;

    return(
        <div className="video-player-overlay" onClick={onClose}>
           <div className="video-player-container" onClick={(e)=> e.stopPropagation()}>
            <button className="close-btn" onClick={onClose}>x</button>
            <video controls autoplay className="video-player">
                <source src={video.videoUrl} type="video/mp4"/>
                 Your brower does not support the video tag.
            </video>
            <div className="player-info">
              <h2>{video.title}</h2>
              <p className="player-author">{video.author}.{video.subscriber}</p>
              <p className="player-meta">{video.views} views .{video.uploadTime}</p>
               <p className="player-description">{video.description}</p>
            </div>
           </div>
        </div>
    )
}

export default VideoPlayer;