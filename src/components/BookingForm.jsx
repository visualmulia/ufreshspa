import React, { useState, useEffect } from 'react';
import './BookingForm.css';
import { treatments } from './Services';

const BookingForm = () => {
  const [booking, setBooking] = useState({
    treatmentId: treatments[0].id,
    duration: treatments[0].duration,
    guests: 1,
    therapistPref: 'no-pref',
    date: '',
    time: '',
    name: '',
    phone: '',
    notes: ''
  });

  const [totalPrice, setTotalPrice] = useState(0);

  // Recalculate price when treatment, duration, or guests change
  useEffect(() => {
    const selected = treatments.find(t => t.id === booking.treatmentId);
    if (selected) {
      // Calculate price base. If duration is adjusted, adjust price proportionally.
      const baseDuration = selected.duration;
      const basePrice = selected.price;
      const ratio = booking.duration / baseDuration;
      const calculatedBasePrice = basePrice * ratio;
      setTotalPrice(calculatedBasePrice * booking.guests);
    }
  }, [booking.treatmentId, booking.duration, booking.guests]);

  const handleTreatmentChange = (e) => {
    const selectedId = e.target.value;
    const selected = treatments.find(t => t.id === selectedId);
    if (selected) {
      setBooking(prev => ({
        ...prev,
        treatmentId: selectedId,
        duration: selected.duration
      }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBooking(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!booking.name || !booking.phone || !booking.date || !booking.time) {
      alert('Please fill in all required fields.');
      return;
    }

    const selected = treatments.find(t => t.id === booking.treatmentId);
    const formatPrice = (p) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p);

    // Format WhatsApp message
    const msg = `Hello Ufresh Spa 🍊
I would like to book a spa appointment:

*Reservation details:*
• Treatment: ${selected ? selected.name : ''}
• Duration: ${booking.duration} Minutes
• Guests: ${booking.guests} Pax
• Therapist Pref: ${booking.therapistPref === 'no-pref' ? 'No Preference' : booking.therapistPref === 'male' ? 'Male Therapist' : 'Female Therapist'}
• Date & Time: ${booking.date} at ${booking.time} WITA

*Guest details:*
• Name: ${booking.name}
• Contact: ${booking.phone}
${booking.notes ? `• Special Requests: ${booking.notes}` : ''}

*Total Estimated Price:* ${formatPrice(totalPrice)}

Please confirm my appointment. Thank you!`;

    const studioWA = '6281999122828'; // Ufresh Spa Mahendradatta
    const url = `https://wa.me/${studioWA}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="booking" className="section booking-section">
      <div className="container">
        
        <div className="booking-grid">
          
          {/* Left Column: Form */}
          <div className="booking-form-container glass-panel">
            <h3 className="booking-form-title font-serif">Instant WhatsApp Scheduler</h3>
            <p className="booking-form-subtitle">Customize your wellness session and book instantly via WhatsApp.</p>
            
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="treatmentId">Select Treatment</label>
                  <select 
                    id="treatmentId"
                    name="treatmentId" 
                    value={booking.treatmentId}
                    onChange={handleTreatmentChange}
                  >
                    {treatments.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="duration">Session Duration</label>
                  <select 
                    id="duration"
                    name="duration" 
                    value={booking.duration}
                    onChange={handleInputChange}
                  >
                    <option value={60}>60 Minutes</option>
                    <option value={90}>90 Minutes</option>
                    <option value={120}>120 Minutes</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guests">Number of Guests</label>
                  <select 
                    id="guests"
                    name="guests" 
                    value={booking.guests}
                    onChange={handleInputChange}
                  >
                    <option value={1}>1 Pax</option>
                    <option value={2}>2 Pax (Couple)</option>
                    <option value={3}>3 Pax</option>
                    <option value={4}>4 Pax</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="therapistPref">Therapist Preference</label>
                  <select 
                    id="therapistPref"
                    name="therapistPref" 
                    value={booking.therapistPref}
                    onChange={handleInputChange}
                  >
                    <option value="no-pref">No Preference</option>
                    <option value="female">Female Therapist Only</option>
                    <option value="male">Male Therapist Only</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Booking Date</label>
                  <input 
                    type="date" 
                    id="date"
                    name="date"
                    value={booking.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="time">Preferred Time</label>
                  <input 
                    type="time" 
                    id="time"
                    name="time"
                    value={booking.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    placeholder="e.g. John Doe"
                    value={booking.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Contact Number (WA)</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    placeholder="e.g. +62 812-3456-7890"
                    value={booking.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Special Requests / Notes (Optional)</label>
                <textarea 
                  id="notes" 
                  name="notes" 
                  rows="3"
                  placeholder="e.g. Back pain focus, room for couple, room with sauna..."
                  value={booking.notes}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary btn-submit-booking">
                Confirm & Book via WhatsApp 💬
              </button>
            </form>
          </div>

          {/* Right Column: Calculator / Pitch summary */}
          <div className="booking-summary-container glass-panel">
            <h4 className="summary-title font-serif">Booking Summary</h4>
            <div className="summary-divider"></div>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Treatment:</span>
                <strong>{treatments.find(t => t.id === booking.treatmentId)?.name}</strong>
              </div>
              <div className="summary-row">
                <span>Duration:</span>
                <strong>{booking.duration} Minutes</strong>
              </div>
              <div className="summary-row">
                <span>Guests:</span>
                <strong>{booking.guests} Pax</strong>
              </div>
              <div className="summary-row">
                <span>Therapist Pref:</span>
                <strong style={{ textTransform: 'capitalize' }}>{booking.therapistPref.replace('-', ' ')}</strong>
              </div>
              {booking.date && (
                <div className="summary-row">
                  <span>Scheduled:</span>
                  <strong>{booking.date} at {booking.time}</strong>
                </div>
              )}
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total-box">
              <span className="total-label">Estimated Total:</span>
              <span className="total-price-val">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(totalPrice)}
              </span>
            </div>
            
            <p className="summary-guarantee-text">
              🔒 No deposit required. Pay at the spa counters (Cash, Credit Card, or QRIS).
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default BookingForm;
