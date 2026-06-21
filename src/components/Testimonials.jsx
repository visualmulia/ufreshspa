import React from 'react';
import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: "Sarah Montgomery",
    status: "Expat Family",
    rating: 5,
    text: "The best family spa in Denpasar Barat! I brought my kids here for reflexology and they absolutely loved it. The Citrus Scrub smells incredibly refreshing, and the rooms are pristine.",
    avatar: "👩‍👧‍👦"
  },
  {
    id: 2,
    name: "Wayan Agus Setiawan",
    status: "Denpasar Local Partner",
    rating: 5,
    text: "Tempatnya sangat bersih dan tenang. Seluruh terapisnya profesional dan bersertifikat. Paket sauna uap + Balinese massage di sini benar-benar menyegarkan setelah minggu kerja yang melelahkan.",
    avatar: "👨"
  },
  {
    id: 3,
    name: "David Kowalski",
    status: "Digital Nomad",
    rating: 5,
    text: "Amazing value for money. I was looking for a high-quality local spa near Mahendradatta and Ufresh exceeded my expectations. Professional deep tissue strokes, organic oils, and fast booking.",
    avatar: "💻"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="subtitle">Client Reviews</span>
          <h2 className="title">Loved by Locals & Travelers</h2>
          <p className="description">
            Hear from families, expat residents, and travelers who have experienced the relaxing, fresh atmosphere of Ufresh Spa Denpasar.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {reviews.map(r => (
            <div key={r.id} className="review-card glass-panel animate-fade-up">
              <div className="review-rating">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <span key={i} className="star-icon">⭐</span>
                ))}
              </div>
              <p className="review-text">"{r.text}"</p>
              
              <div className="review-user">
                <span className="user-avatar">{r.avatar}</span>
                <div>
                  <h4 className="user-name">{r.name}</h4>
                  <span className="user-status">{r.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
