import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
      <div className="container navbar-container">
        
        {/* Brand Logo */}
        <a href="#home" className="navbar-logo" onClick={() => setIsMobileMenuOpen(false)}>
          <span className="logo-emoji">🍊</span>
          <div className="logo-text">
            <span className="logo-main">u fresh</span>
            <span className="logo-sub">FAMILY SPA & SALON</span>
          </div>
        </a>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-toggle-btn" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Menu Links */}
        <ul className="navbar-links">
          <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Treatments</a></li>
          <li><a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a></li>
          <li className="nav-btn-wrapper">
            <a 
              href="#booking" 
              className="btn btn-primary nav-cta-btn"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Appointment
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
