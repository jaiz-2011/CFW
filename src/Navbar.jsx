import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from './assets/Logo.png';
import './Styles/Navbar.css';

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

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
    setIsServicesHovered(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
          <div className="logo-img">
            <img src={logo} alt="Logo" />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <Link to="/" onClick={closeAllMenus}>HOME</Link>
          
          {/* Services with Dropdown */}
          <div 
            className="services-item"
            onMouseEnter={() => setIsServicesHovered(true)}
            onMouseLeave={() => setIsServicesHovered(false)}
          >
            <span className="services-link">SERVICES</span>
            <div className={`services-dropdown ${isServicesHovered ? 'visible' : ''}`}>
              <Link to="/content-strategy" onClick={closeAllMenus}>Content Strategy</Link>
              <Link to="/short-long-form" onClick={closeAllMenus}>Short & Long Form Content</Link>
              <Link to="/performance-marketing" onClick={closeAllMenus}>Performance Marketing</Link>
              <Link to="/community-orm" onClick={closeAllMenus}>Community & ORM</Link>
            </div>
          </div>
          
          <Link to="/our-work" onClick={closeAllMenus}>OUR WORK</Link>
          <Link to="/contact" onClick={closeAllMenus}>CONTACT US</Link>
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
            <Link to="/" onClick={closeAllMenus}>HOME</Link>
            
            {/* Mobile Services with Dropdown */}
            <div className="mobile-services-item">
              <span 
                className="mobile-services-link"
                onClick={toggleMobileServices}
              >
                SERVICES
              </span>
              <div className={`mobile-services-dropdown ${isMobileServicesOpen ? 'visible' : ''}`}>
                <Link to="/content-strategy" onClick={closeAllMenus}>Content Strategy</Link>
                <Link to="/short-long-form" onClick={closeAllMenus}>Short & Long Form Content</Link>
                <Link to="/performance-marketing" onClick={closeAllMenus}>Performance Marketing</Link>
                <Link to="/community-orm" onClick={closeAllMenus}>Community & ORM</Link>
              </div>
            </div>
            
            <Link to="/our-work" onClick={closeAllMenus}>OUR WORK</Link>
            <Link to="/contact" onClick={closeAllMenus}>CONTACT US</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;