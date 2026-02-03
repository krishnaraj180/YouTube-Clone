import React from "react";
import VideoCard from "./VideoCard";
import "./VideoGrid.css";

function VideoGrid({ videos, onVideoClick}){
    if(!videos || videos.length === 0){
        return <p className="no-videos">No videos found</p>
    }

    return (
        <div className="video-grid">
            {videos.map((video)=>(
                 <VideoCard
                    key={video.id}
                    video={video}
                    onClick={onVideoClick}
                />    
            ))}
        </div>
    )
}

export default VideoGrid