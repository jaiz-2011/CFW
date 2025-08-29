import React from 'react';
import './Styles/AboutCompany.css';
import About from './assets/About.png';

const AboutCompany = () => {
  return (
    <section className="about-company">
      <div className="container">
        <div className="about-image">
          <img className='About-img' src={About} alt="About Click Fox Media"></img>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h5>ABOUT US</h5>
            <h2>Making your brand the one they notice and remember.</h2>
            <p>
              At Click Fox Media, we are a content-first creative team that specialises in short-form and long-form content (SFC & LFC), paid ads, and performance-led storytelling.
            </p>
            
            <div className="stats">
              <div className="stat-item">
                <div className="circular-progress">
                  <div className="progress-container">
                    <svg className="progress-ring" viewBox="0 0 120 120">
                      <circle
                        className="progress-ring-background"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                      />
                      <circle
                        className="progress-ring-circle"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                        style={{
                          strokeDasharray: 326.7,
                          strokeDashoffset: 326.7 - (326.7 * 65) / 100
                        }}
                      />
                    </svg>
                    <div className="progress-text">65%</div>
                  </div>
                  <h4>Strategic Awareness</h4>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="circular-progress">
                  <div className="progress-container">
                    <svg className="progress-ring" viewBox="0 0 120 120">
                      <circle
                        className="progress-ring-background"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                      />
                      <circle
                        className="progress-ring-circle"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                        style={{
                          strokeDasharray: 326.7,
                          strokeDashoffset: 326.7 - (326.7 * 85) / 100
                        }}
                      />
                    </svg>
                    <div className="progress-text">85%</div>
                  </div>
                  <h4>Faster Growth</h4>
                </div>
              </div>

              <div className="stat-item">
                <div className="circular-progress">
                  <div className="progress-container">
                    <svg className="progress-ring" viewBox="0 0 120 120">
                      <circle
                        className="progress-ring-background"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                      />
                      <circle
                        className="progress-ring-circle"
                        strokeWidth="8"
                        fill="transparent"
                        r="52"
                        cx="60"
                        cy="60"
                        style={{
                          strokeDasharray: 326.7,
                          strokeDashoffset: 326.7 - (326.7 * 95) / 100
                        }}
                      />
                    </svg>
                    <div className="progress-text">95%</div>
                  </div>
                  <h4>Enhanced Revenue</h4>
                </div>
              </div>
            </div>
            
            <button className="explore-btn">EXPLORE MORE</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;