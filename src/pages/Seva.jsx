import React, { useState } from 'react';
import { Calendar, User, Info, CheckCircle, Clock } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Seva.css';

const Seva = () => {
  const { siteContent } = useSite();
  const sevas = siteContent?.sevas || [];
  
  const [selectedSeva, setSelectedSeva] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [devoteeName, setDevoteeName] = useState('');
  const [gotra, setGotra] = useState('');
  const [date, setDate] = useState('');
  const [devoteeCount, setDevoteeCount] = useState(1);

  const handleBook = (seva) => {
    setSelectedSeva(seva);
    setDevoteeCount(1);
    setBookingStep(2);
  };

  const handleFinalize = (e) => {
    e.preventDefault();
    setBookingStep(3);
  };

  const getDiscountRate = (count) => {
    if (count >= 5) return 0.15;
    if (count >= 3) return 0.10;
    if (count >= 2) return 0.05;
    return 0;
  };

  const parsePrice = (priceStr) => {
    if (typeof priceStr === 'number') return priceStr;
    return parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
  };

  const baseCharge = selectedSeva ? parsePrice(selectedSeva.price) * devoteeCount : 0;
  const discountRate = getDiscountRate(devoteeCount);
  const discountAmount = Math.floor(baseCharge * discountRate);
  const finalSevaCharge = baseCharge - discountAmount;

  return (
    <div className="seva-page section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">Online Seva <span className="white-text">Booking</span></h1>
          <p>Book your sacred rituals and receive divine blessings from home</p>
        </div>

        {bookingStep === 1 && (
          <div className="seva-grid">
            {sevas.map(seva => (
              <div key={seva.id} className="seva-card glass-morphism">
                <div className="seva-icon-box">{seva.icon || '🔱'}</div>
                <div className="seva-details">
                  <h3>{seva.name || seva.title}</h3>
                  <p className="seva-desc">{seva.description || seva.desc}</p>
                  <div className="seva-meta">
                    <span className="seva-time"><Clock size={14} /> {seva.time || 'Check Schedule'}</span>
                    <span className="seva-price">{seva.price}</span>
                  </div>
                  <button className="btn-primary sm full-width" onClick={() => handleBook(seva)}>Book Now</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {bookingStep === 2 && (
          <div className="booking-container glass-morphism">
            <div className="booking-header">
              <button className="back-link" onClick={() => setBookingStep(1)}>← Back to Sevas</button>
              <h2>Booking: {selectedSeva.name || selectedSeva.title}</h2>
            </div>
            
            <form className="booking-form" onSubmit={handleFinalize}>
              <div className="form-row">
                <div className="form-group">
                  <label><User size={16} /> Main Devotee Name</label>
                  <input type="text" placeholder="Full Name" required value={devoteeName} onChange={(e) => setDevoteeName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label><Info size={16} /> Gothram (Optional)</label>
                  <input type="text" placeholder="Enter Gothram" value={gotra} onChange={(e) => setGotra(e.target.value)} />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label><Calendar size={16} /> Selection Date</label>
                  <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Devotees Count</label>
                  <select value={devoteeCount} onChange={(e) => setDevoteeCount(parseInt(e.target.value))}>
                    <option value={1}>1 Person</option>
                    <option value={2}>2 Persons</option>
                    <option value={3}>3 Persons</option>
                    <option value={4}>4 Persons</option>
                    <option value={5}>Family (Up to 5)</option>
                  </select>
                </div>
              </div>

              <div className="summary-box">
                <div className="summary-item">
                  <span>Seva Charge:</span> 
                  <span>₹{finalSevaCharge}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="summary-item discount-row">
                    <span className="discount-badge">{Math.round(discountRate * 100)}% Group Discount Applied</span>
                    <span className="discount-val">-₹{discountAmount}</span>
                  </div>
                )}
                <div className="summary-item"><span>Service Fee:</span> <span>₹25</span></div>
                <div className="summary-item total"><span>Total Payable:</span> <span>₹{finalSevaCharge + 25}</span></div>
              </div>

              <button type="submit" className="btn-primary full-width">Proceed to Payment</button>
            </form>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="confirmation-box glass-morphism text-center">
            <div className="confirm-icon"><CheckCircle size={64} /></div>
            <h2>Booking Confirmed!</h2>
            <p>Your Seva <strong>{selectedSeva.name || selectedSeva.title}</strong> has been booked for <strong>{date}</strong>.</p>
            <div className="ticket-preview">
              <div className="ticket-header">E-TICKET: #SHIVA-{Math.floor(Math.random() * 9000) + 1000}</div>
              <div className="ticket-body">
                <p><strong>Devotee:</strong> {devoteeName}</p>
                <p><strong>Devotees:</strong> {devoteeCount} {devoteeCount === 1 ? 'Person' : 'Persons'}</p>
                <p><strong>Gothram:</strong> {gotra || 'N/A'}</p>
                <p><strong>Time:</strong> {selectedSeva.time || 'Check Schedule'}</p>
                <p><strong>Amount Paid:</strong> ₹{finalSevaCharge + 25}</p>
              </div>
            </div>
            <p className="whatsapp-note">Confirmation sent to your WhatsApp number.</p>
            <button className="btn-primary" onClick={() => setBookingStep(1)}>Book Another Seva</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Seva;
