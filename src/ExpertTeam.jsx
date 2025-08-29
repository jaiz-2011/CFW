import React, { useEffect, useRef, useState } from 'react';
import './Styles/ExpertTeam.css';
import ET1 from './assets/ETI1.png';
import ET2 from './assets/ETI2.png';
import ET3 from './assets/ETI3.png';
import ET4 from './assets/ETI4.png';
import OT from './assets/OT.png';

const ExpertTeam = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className={`expert-team ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="et-container">
        <div className="et-content">
          <div className="et-image-placeholder">
            <img src={OT} alt="Expert Team" className="main-image" />
            <div className="icons-container">
              <div className="floating-icon icon-1">
                <img src={ET1} alt="Icon 1" />
              </div>
              <div className="floating-icon icon-2">
                <img src={ET2} alt="Icon 2" />
              </div>
              <div className="floating-icon icon-3">
                <img src={ET3} alt="Icon 3" />
              </div>
              <div className="floating-icon icon-4">
                <img src={ET4} alt="Icon 4" />
              </div>
            </div>
          </div>
          
          <div className="et-text">
            <h5>OUR EXPERT TEAM</h5>
            <h2>Is Your Brand Getting Lost in the Noise?</h2>
            <p>
              You're showing up online—but it's not landing. Your content feels off, 
              your audience isn't engaging, and your competitors? They're growing louder, 
              faster, sharper. It's not that your brand lacks potential. You just haven't 
              had the right team to bring it to life.
            </p>
            
            <div className="et-features">
              <div className="feature-item">
                <div className="feature-icon">!</div>
                <span>Flat, Forgettable content</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">!</div>
                <span>Zero engagement traction</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">!</div>
                <span>No clear direction</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">!</div>
                <span>Unpolished brand presence</span>
              </div>
            </div>
            
            <button className="et-cta-button">Let's Fix That</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertTeam;