import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        <div className="footer-grid">
          
          {/* Column 1: Studio branding & hours */}
          <div className="footer-col brand-col">
            <a href="#home" className="footer-logo">
              <span className="logo-emoji">🍊</span>
              <div className="logo-text">
                <span className="logo-main">u fresh</span>
                <span className="logo-sub">FAMILY SPA & SALON</span>
              </div>
            </a>
            <p className="brand-desc">
              Your premier eco-luxury family sanctuary in Denpasar. Experience refreshing Balinese massages, reflexology, and natural skincare treatments.
            </p>
            <div className="operating-hours-box">
              <h4>🕒 Opening Hours</h4>
              <p>Daily: 10:00 AM – 10:00 PM WITA</p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col links-col">
            <h3 className="footer-title">Navigation</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About signature</a></li>
              <li><a href="#services">Spa menu</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#booking">Book Appointment</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Address */}
          <div className="footer-col contact-col">
            <h3 className="footer-title">Address & Contact</h3>
            <p className="address-text">
              📍 Jl. Mahendradatta No. 238, Padangsambian, Kec. Denpasar Barat, Kota Denpasar, Bali 80117 (Besampingan dengan Kantor Topindoku)
            </p>
            
            <div className="footer-contacts">
              <a href="https://wa.me/6281999122828" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                <span className="contact-icon">💬</span>
                <div>
                  <h4>WhatsApp Booking</h4>
                  <p>+62 819-9912-2828</p>
                </div>
              </a>

              <a href="mailto:hello@ufreshspa.com" className="footer-contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <h4>Email Address</h4>
                  <p>hello@ufreshspa.com</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Ufresh Family Spa. All Rights Reserved.</p>
            <p className="creator-credit">
              Designed & Developed by <a href="https://kriya.web.id" target="_blank" rel="noopener noreferrer">Kriya Web Studio</a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
