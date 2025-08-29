import React from "react";
import './Styles/WhyUs.css'
import icon1 from "./assets/icon-1.png"
import icon2 from "./assets/icon-2.png"
import icon3 from "./assets/icon-3.png"
import left from "./assets/left-shape.png"
import energy from "./assets/energy-shape.png"

const WhyUs = () => {
  return (
    <section id="features" className="features-section">
      <div className="features-header">
        <div className="text-butt">Why Us</div>
        <div className="services">
            <h2 className="text-Wott">Real GROWTH, not just pretty<br/>posts and promises.</h2>
        <div className="text-Wuh">
          Discover the amazing features offered by web hosting,  <br/>companies to
          enhance your online presence.
        </div>
        </div>
      </div>

      <div className="features-grid">

        <img className="left-img" src={left}/>
        {/* Card 1 */}
        <div className="feature-card">
          <div className="feature-content">
            <div className="feature-icon">
              <img className="icon-a" src={icon1}/>
            </div>
            <div>
              <h3 className="text-Wa">3x Your Brand Presense <br/> in First 60 Days.</h3>
              <div className="text-Wu">
                Be seen where it matters. From reels to shorts, we amplify your presence with content that speaks to your audience—and spreads fast.
              </div>
              <a className="Wu-detailed" href="#"><p>READ MORE</p></a>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="feature-card">
          <div className="feature-content">
            <div className="feature-icon">
              <img className="icon-a" src={icon2}/>
            </div>
            <div>
              <h3 className="text-Wa"> Nail Your Online Market <br/>Positioning in 60 Days</h3>
              <div className="text-Wu">We don’t just create content—we shape perception. Your brand will finally hold its ground with clarity, confidence, and authority in a crowded market.</div>
              <a className="Wu-detailed" href="#"><p>READ MORE</p></a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="feature-card">
          <div className="feature-content">
            <div className="feature-icon">
              <img className="icon-a" src={icon3}/>
            </div>
            <div>
              <h3 className="text-Wa">Content That Converts,<br/> Not Just Collects Likes</h3>
              <div className="text-Wu">Every video is built with intent—to drive followers, DMs, leads, and ultimately, business growth.</div>
              <a className="Wu-detailed" href="#"><p>READ MORE</p></a>
            </div>
          </div>
          
        </div>
        <img className="h-icon" src={energy}/>
        
      </div>
    </section>
  );
};

export default WhyUs;
