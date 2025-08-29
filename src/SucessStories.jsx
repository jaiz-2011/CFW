import React, { useState, useEffect, useRef } from 'react';
import './Styles/SuccessStories.css';
import Stories from './assets/Stories.jpg'

const SuccessStories = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Stats data
  const stats = [
    { 
      number: 4, 
      suffix: 'Yrs', 
      title: 'Services', 
      description: ' Four years of building, testing, failing, and finally—cracking what works.' 
    },
    { 
      number: 500, 
      suffix: 'M+ ', 
      title: 'Reach', 
      description: ' That’s half a billion views across our clients—no bots, just strategy.' 
    }
  ];

  // Set up intersection observer to detect when section is in view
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
    <section className="animated-stats" ref={sectionRef}>
      <div className="ss-container">
        <div className="stats-header">
          <h1 className={isVisible ? 'fade-in' : ''}>
            Making Your Brand
         CLICK With <br/>The
         Right Audience 

          </h1>
          <div className="divider"></div>
        </div>
        
        <div className="stats-content">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`stat-item ${isVisible ? 'fade-in' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="stat-number">
                  <Counter 
                    target={stat.number} 
                    suffix={stat.suffix} 
                    isVisible={isVisible} 
                  />
                </div>
                <h3 className="stat-title">{stat.title}</h3>
                <p className="stat-description">{stat.description}</p>
              </div>
            ))}
          </div>
          
          <div className="image-placeholder">
            <img src={Stories} />
          </div>
        </div>
      </div>
    </section>
  );
};

// Counter component for animated numbers
const Counter = ({ target, suffix, isVisible }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 20); // Calculate increment for smooth animation
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 20);
      
      return () => clearInterval(timer);
    }
  }, [isVisible, target]);
  
  return (
    <span>
      {count}{suffix}
    </span>
  );
};

export default SuccessStories;