import React, { useState } from 'react';
import { Calendar, Clock, Info, CheckCircle, X, Download } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Festivals.css';

/* inline toast */
const Toast = ({ msg, onClose }) => (
  <div className="fest-toast glass-morphism">
    <CheckCircle size={16} />
    <span>{msg}</span>
    <button onClick={onClose}><X size={13} /></button>
  </div>
);

/* registration modal */
const RegModal = ({ festivalName, onClose, onSuccess }) => {
  const [name, setName]   = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(`Registration confirmed for ${name}! Details for ${festivalName} sent to ${email}. 🙏`);
    onClose();
  };

  return (
    <div className="fest-modal-backdrop" onClick={onClose}>
      <div className="fest-modal glass-morphism" onClick={e => e.stopPropagation()}>
        <div className="fest-modal-header">
          <Calendar size={20} />
          <h3>Register for {festivalName}</h3>
          <button className="fest-modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <form className="fest-reg-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" required placeholder="Your name"
              value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required placeholder="your@email.com"
              value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" required placeholder="+91 XXXXX XXXXX"
              value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            Confirm Registration
          </button>
        </form>
      </div>
    </div>
  );
};

const Festivals = () => {
  const { siteContent } = useSite();
  const festivals = siteContent.festivals || [];
  
  const [showReg, setShowReg]   = useState(null); // stores festival name or null
  const [toast, setToast]       = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const upcomingMajor = festivals.find(f => f.name.includes('Shivaratri')) || festivals[0];

  return (
    <div className="festivals-page section-padding">
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
      {showReg && <RegModal festivalName={showReg} onClose={() => setShowReg(null)} onSuccess={notify} />}

      <div className="container">
        <div className="section-header text-center">
          <h1 className="gold-text">Festivals &amp; <span className="white-text">Events</span></h1>
          <p>Join us in celebrating the divine manifestations of Mahadev</p>
        </div>

        {/* Featured Festival */}
        {upcomingMajor && (
          <div className="featured-festival glass-morphism">
            <div className="ff-content">
              <span className="ff-tag">Upcoming Major Festival</span>
              <h2>{upcomingMajor.name} <span className="gold-text">{upcomingMajor.date.split(',').pop() || ''}</span></h2>
              <p>{upcomingMajor.description || upcomingMajor.desc}</p>
              <div className="ff-countdown">
                <div className="cd-item"><span>12</span><label>Days</label></div>
                <div className="cd-item"><span>14</span><label>Hours</label></div>
                <div className="cd-item"><span>45</span><label>Mins</label></div>
              </div>
              <button className="btn-primary" onClick={() => setShowReg(upcomingMajor.name)}>
                Register for Event
              </button>
            </div>
          </div>
        )}

        <div className="festival-list">
          {festivals.map(fest => (
            <div key={fest.id} className="fest-card glass-morphism">
              <div className="fest-date">
                <Calendar size={20} />
                <span>{fest.date}</span>
              </div>
              <h3>{fest.name}</h3>
              <p className="fest-desc">{fest.description || fest.desc}</p>

              <div className="fest-details">
                <div className="detail-group">
                  <label><Info size={14} /> Significance</label>
                  <p>{fest.significance || 'Ancient Vedic tradition and cosmic alignment.'}</p>
                </div>
                <div className="detail-group">
                  <label><Clock size={14} /> Key Rituals</label>
                  <ul className="rituals-list">
                    {(fest.rituals || ['Abhishekam', 'Deeparadhana', 'Sankalpam']).map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              </div>

              <div className="fest-footer">
                <button className="btn-secondary sm"
                  onClick={() => notify(`Downloading Home Pooja Guide for ${fest.name}… (PDF ready soon)`)}>
                  <Download size={14} /> Home Pooja Guide
                </button>
                <button className="btn-secondary sm"
                  onClick={() => notify(`Detailed schedule for ${fest.name} will be published 30 days before the event.`)}>
                  View Schedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Festivals;
