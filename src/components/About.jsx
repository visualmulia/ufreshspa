import React from 'react';
import './About.css';

const features = [
  {
    id: 1,
    icon: "🍊",
    title: "Signature Citrus Oils",
    desc: "We use organic massage oils infused with natural citrus extracts to cleanse, brighten, and revitalize your skin."
  },
  {
    id: 2,
    icon: "🧘‍♂️",
    title: "Certified Spa Therapists",
    desc: "Our therapists are certified professionals trained in specialized family-safe and deep tissue therapies."
  },
  {
    id: 3,
    icon: "💨",
    title: "Private Steam Sauna",
    desc: "Detoxify and open your pores in our clean, private steam sauna rooms before starting your massage treatments."
  },
  {
    id: 4,
    icon: "✨",
    title: "Family-Friendly Cleanliness",
    desc: "We maintain hospital-grade sanitization protocols for a safe, hygienic environment for kids and adults alike."
  }
];

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="subtitle">Signature Care</span>
          <h2 className="title">Why Choose Ufresh Family Spa</h2>
          <p className="description">
            We combine ancient Balinese massage wisdom with modern refreshing treatments in a pristine, welcoming environment tailored for families.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="about-grid">
          {features.map(f => (
            <div key={f.id} className="about-card glass-panel">
              <div className="about-card-icon">{f.icon}</div>
              <h3 className="about-card-title">{f.title}</h3>
              <p className="about-card-desc">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
