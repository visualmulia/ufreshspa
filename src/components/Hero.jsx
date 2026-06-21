import React from 'react';
import './Hero.css';
import heroImg from '../assets/ufresh_spa_hero.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container animate-fade-up">
        
        {/* Left: Pitch Content */}
        <div className="hero-content">
          <span className="hero-subtitle">WELCOME TO UFRESH SPA</span>
          <h1 className="hero-title font-serif">
            A Sanctuary of <span className="highlight-coral">Wellness</span> in the Heart of <span className="highlight-green">Denpasar</span>
          </h1>
          <p className="hero-description">
            Rejuvenate your body and mind with our family-friendly spa treatments, professional therapists, and organic botanical citrus oils. Experience relaxation redefined.
          </p>
          
          <div className="hero-actions">
            <a href="#booking" className="btn btn-primary">Book Appointment</a>
            <a href="#services" className="btn btn-secondary">Explore Treatments</a>
          </div>

          <div className="hero-trust-badges">
            <div className="trust-badge">
              <span className="badge-icon">🌿</span>
              <span>100% Organic Oils</span>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">✨</span>
              <span>Certified Staff</span>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">⭐</span>
              <span>Family Friendly</span>
            </div>
          </div>
        </div>

        {/* Right: Premium Styled Image */}
        <div className="hero-visual">
          <div className="hero-image-wrapper animate-float">
            <div className="hero-accent-blob"></div>
            <img src={heroImg} alt="Ufresh Spa Eco Luxury interior" className="hero-image" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
