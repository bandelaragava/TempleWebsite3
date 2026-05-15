import React, { useState } from 'react';
import { Heart, ShieldCheck, Download, CreditCard, Landmark } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Donation.css';

const Donation = () => {
  const { siteContent } = useSite();
  const donationTypes = siteContent.donations?.options || [];
  
  const [selectedType, setSelectedType] = useState(donationTypes[0]?.id || 'maintenance');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);
  const [receiptMsg, setReceiptMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
    // Simulate payment process
    setTimeout(() => setStep(3), 2000);
  };

  return (
    <div className="donation-page section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">E-Hundi & <span className="white-text">Donations</span></h1>
          <p>Your contribution helps us preserve the divine legacy of Lord Shiva</p>
        </div>

        <div className="donation-grid">
          <div className="donation-form-container glass-morphism">
            {step === 1 && (
              <form onSubmit={handleSubmit} className="donation-form">
                <h3>Make a Contribution</h3>
                
                <div className="form-group">
                  <label>Select Donation Type</label>
                  <div className="type-selector">
                    {donationTypes.map(type => (
                      <div 
                        key={type.id} 
                        className={`type-card ${selectedType === type.id ? 'active' : ''}`}
                        onClick={() => setSelectedType(type.id)}
                      >
                        <span className="type-icon">{type.icon || '🔱'}</span>
                        <span className="type-title">{type.label || type.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Amount (INR)</label>
                  <div className="amount-input-wrapper">
                    <span className="currency">₹</span>
                    <input 
                      type="number" 
                      placeholder="Enter amount" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="amount-presets">
                    {[501, 1116, 2500, 5000].map(val => (
                      <button key={val} type="button" onClick={() => setAmount(val)}>₹{val}</button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Devotee Name</label>
                  <input type="text" placeholder="Full Name" required />
                </div>

                <button type="submit" className="btn-primary full-width">Proceed to Secure Payment</button>
                <p className="secure-text"><ShieldCheck size={14} /> 256-bit Secure Transaction</p>
              </form>
            )}

            {step === 2 && (
              <div className="payment-loading text-center">
                <div className="spinner"></div>
                <h3>Processing Transaction...</h3>
                <p>Please do not refresh the page</p>
              </div>
            )}

            {step === 3 && (
              <div className="success-message text-center">
                <div className="success-icon">✨</div>
                <h3>Jai Mahadev!</h3>
                <p>Your donation of ₹{amount} has been received. A receipt has been sent to your email.</p>
                {receiptMsg ? (
                  <div className="receipt-notice">
                    <Download size={16} /> {receiptMsg}
                  </div>
                ) : (
                  <button className="btn-secondary sm"
                    onClick={() => setReceiptMsg('Your 80G Tax Receipt is being generated and will be emailed to you within 24 hours. 🙏')}>
                    <Download size={16} /> Download 80G Receipt
                  </button>
                )}
                <button className="btn-primary mt-20" onClick={() => setStep(1)}>Back to Donations</button>
              </div>
            )}
          </div>

          <div className="donation-info">
            <div className="info-card glass-morphism">
              <Landmark className="info-icon" />
              <h4>Tax Benefits</h4>
              <p>All donations are exempt under Section 80G of the Income Tax Act.</p>
            </div>
            <div className="info-card glass-morphism">
              <Heart className="info-icon" />
              <h4>Donor Wall</h4>
              <p>Top contributors will be recognized on our Temple Recognition Wall.</p>
            </div>
            <div className="info-card glass-morphism">
              <CreditCard className="info-icon" />
              <h4>Monthly Seva</h4>
              <p>Set up a recurring donation to support the temple's daily rituals.</p>
            </div>
            
            <div className="e-hundi-promo">
              <h3>Scan to Donate via UPI</h3>
              <div className="qr-placeholder">
                <div className="qr-inner">QR CODE</div>
              </div>
              <p>Scan using any UPI App (GPay, PhonePe, Paytm)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;
