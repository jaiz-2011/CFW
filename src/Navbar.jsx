import React, { useState } from 'react';
import logo from './assets/Logo.png'
import './Styles/Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleMobileServices = () => {
    setIsMobileServicesOpen(!isMobileServicesOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <div className="logo-img">
            <img src={logo} alt="Logo" />
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <a href="/">HOME</a>
          
          {/* Services with Dropdown */}
          <div 
            className="services-item"
            onMouseEnter={() => setIsServicesHovered(true)}
            onMouseLeave={() => setIsServicesHovered(false)}
          >
            <a href="#services" className="services-link">SERVICES</a>
            <div className={`services-dropdown ${isServicesHovered ? 'visible' : ''}`}>
              <a href="#content-strategy">Content Strategy</a>
              <a href="#short-long-form">Short & Long Form Content</a>
              <a href="#performance-marketing">Performance Marketing</a>
              <a href="#community-orm">Community & ORM</a>
            </div>
          </div>
          
          <a href="#work">OUR WORK</a>
          <a href="#contact">CONTACT US</a>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-content">
            <a href="/" onClick={() => setIsMenuOpen(false)}>HOME</a>
            
            {/* Mobile Services with Dropdown */}
            <div className="mobile-services-item">
              <a 
                href="#services" 
                className="mobile-services-link"
                onClick={(e) => {
                  e.preventDefault();
                  toggleMobileServices();
                }}
              >
                SERVICES
              </a>
              <div className={`mobile-services-dropdown ${isMobileServicesOpen ? 'visible' : ''}`}>
                <a href="#content-strategy" onClick={() => setIsMenuOpen(false)}>Content Strategy</a>
                <a href="#short-long-form" onClick={() => setIsMenuOpen(false)}>Short & Long Form Content</a>
                <a href="#performance-marketing" onClick={() => setIsMenuOpen(false)}>Performance Marketing</a>
                <a href="#community-orm" onClick={() => setIsMenuOpen(false)}>Community & ORM</a>
              </div>
            </div>
            
            <a href="#work" onClick={() => setIsMenuOpen(false)}>OUR WORK</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>CONTACT US</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;