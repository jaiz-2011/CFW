import React, { useState } from "react";
import './Styles/HeroSection.css'
import hero from "./assets/hero-image.png"
import mike from "./assets/3D-Mega-Phone-01.png"
import Client from "./assets/3D-Mega-Phone-02.png"

function HeroSection() {
  const [pausedStrip, setPausedStrip] = useState(null);

  return (
    <div className="hero-container">
      {/* Background Microphones */}
      <div className="bg-mike bg-mike-1">
        <img src={mike} alt="Background Microphone" />
      </div>
      <div className="bg-mike bg-mike-2">
        <img src={Client} alt="Background Microphone" />
      </div>

      {/* Hero Content */}
      <div className="hero">
        <div className="hero-sec">
            <div className="head-text">
              <div className="h-textH">PERFORMANCE FIRST</div>
              <div className="hM-text">MARKETING AGENCY</div>
            </div>
        </div>    
        <div className="hwords-main">
            <div className="hero-words">
                <div className="hw-1">MAKING YOU</div>
                <div className="Light">Cleverly Visible</div>
                <div className="hw-2">Scroll down to see <br/>the magic Click Fox Media <br/>brings to your Brand</div>
            </div>
            <img className="hero-image" src={hero} alt="Hero" />
        </div>
      </div>
{/* 
      Animated Strips
      <div className="strips-container">
        <div 
          className={`strip strip-1 ${pausedStrip === 1 ? 'paused' : ''}`}
          onMouseEnter={() => setPausedStrip(1)}
          onMouseLeave={() => setPausedStrip(null)}
        >
          <div className="strip-content">
            SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING
          </div>
        </div>
        <div 
          className={`strip strip-2 ${pausedStrip === 2 ? 'paused' : ''}`}
          onMouseEnter={() => setPausedStrip(2)}
          onMouseLeave={() => setPausedStrip(null)}
        >
          <div className="strip-content">
            SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING SWIPE-STOPPING
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default HeroSection;