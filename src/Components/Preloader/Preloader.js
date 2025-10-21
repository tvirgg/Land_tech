import React, { useState } from 'react';
import "./Preloader.css";
import wrapvideo from "../../images/loading.mp4";

// Simplified preloader with minimal animations
const Preloader = ({ progress = 0 }) => {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    
    const handleVideoLoaded = () => {
        setIsVideoLoaded(true);
    };

    return (
        <div className="preloader">
            <div className="logo" id="preloader">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    className="logo_center"
                    onLoadedData={handleVideoLoaded}
                >
                    <source src={wrapvideo} type="video/mp4"/>
                </video>
            </div>
            
            {isVideoLoaded && (
                <div className="loading-text">
                    {progress < 100 ? `Loading... ${Math.round(progress)}%` : 'Ready!'}
                </div>
            )}
        </div>
    );
};

export default Preloader;
