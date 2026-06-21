import React, { useState } from 'react';
import './Services.css';

export const treatments = [
  {
    id: 'bali-massage',
    name: "Balinese Body Massage",
    category: "massage",
    duration: 90,
    price: 180000,
    desc: "A full-body massage combining gentle stretching, acupressure, and aromatherapy oils to relieve muscle tension.",
    popular: true
  },
  {
    id: 'royal-reflexology',
    name: "Royal Reflexology",
    category: "reflexology",
    duration: 60,
    price: 120000,
    desc: "Reflexology therapy focused on pressure points in your feet and hands, combined with a relaxing head and shoulder massage.",
    popular: false
  },
  {
    id: 'citrus-scrub',
    name: "Citrus Glow Scrub",
    category: "scrubs",
    duration: 120,
    price: 250000,
    desc: "Exfoliate and polish your skin with our signature citrus-infused natural scrub, followed by a warm shower and hydration lotion.",
    popular: true
  },
  {
    id: 'aromatherapy',
    name: "Deep Aromatherapy Healing",
    category: "massage",
    duration: 90,
    price: 200000,
    desc: "Gentle Swedish-style massage strokes utilizing choice organic lavender, peppermint, or jasmine essential oils.",
    popular: false
  },
  {
    id: 'ginger-therapy',
    name: "Ginger Warm Therapy",
    category: "massage",
    duration: 90,
    price: 210000,
    desc: "Therapeutic massage using heated ginger oils to improve circulation, warm the joints, and detoxify the body.",
    popular: false
  },
  {
    id: 'sauna-spa',
    name: "Sauna & Spa Package",
    category: "scrubs",
    duration: 120,
    price: 300000,
    desc: "Combine 30 minutes of refreshing herbal steam sauna with 90 minutes of Balinese massage for the ultimate wellness reboot.",
    popular: true
  }
];

const Services = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTreatments = activeFilter === 'all' 
    ? treatments 
    : treatments.filter(t => t.category === activeFilter);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  };

  return (
    <section id="services" className="section services-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="subtitle">Our Treatment Menu</span>
          <h2 className="title">Refreshing Spa Packages</h2>
          <p className="description">
            Choose from our range of body therapies, reflexology, and premium herbal scrub packages. Customized for adults, couples, and families.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="services-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Services
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'massage' ? 'active' : ''}`}
            onClick={() => setActiveFilter('massage')}
          >
            Body Massages
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'reflexology' ? 'active' : ''}`}
            onClick={() => setActiveFilter('reflexology')}
          >
            Reflexology
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'scrubs' ? 'active' : ''}`}
            onClick={() => setActiveFilter('scrubs')}
          >
            Scrubs & Sauna
          </button>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {filteredTreatments.map(t => (
            <div key={t.id} className="service-card glass-panel">
              {t.popular && <span className="popular-tag">Popular choice</span>}
              <div className="service-header">
                <h3 className="service-title">{t.name}</h3>
                <span className="service-duration">⏱️ {t.duration} Mins</span>
              </div>
              <p className="service-desc">{t.desc}</p>
              
              <div className="service-footer">
                <span className="service-price">{formatPrice(t.price)}</span>
                <a href="#booking" className="btn btn-secondary service-book-btn">Book Now</a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
