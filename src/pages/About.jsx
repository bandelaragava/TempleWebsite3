import React, { useState } from 'react';
import { History, BookOpen, Map, Sparkles, Shield, Download } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './About.css';
import historyImg from '../assets/temple_history.png';
import legendImg from '../assets/temple_legend.png';

const About = () => {
  const { siteContent } = useSite();
  const about = siteContent?.about || {};
  const [reportMsg, setReportMsg] = useState('');
  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero">
        <div className="container">
          <h1 className="gold-text fade-in">{about.title || 'About Us'}</h1>
          <p className="fade-in">Tracing the origins of our divine shrine through the ages</p>
        </div>
      </section>

      {/* History & Legend */}
      <section className="section-padding history-section">
        <div className="container">
          <div className="grid-2">
            <div className="content-box">
              <div className="section-tag"><History size={16} /> Temple History</div>
              <h2>Established in <span className="gold-text">1947</span></h2>
              <p style={{whiteSpace: 'pre-line'}}>{about.history}</p>
              <p style={{whiteSpace: 'pre-line', marginTop: '1rem'}}>{about.vision}</p>
            </div>
            <div className="image-box glass-morphism fade-in">
              <img src={historyImg} alt="Temple History" className="about-visual" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding legend-section bg-alt">
        <div className="container">
          <div className="grid-2 reverse">
            <div className="content-box">
              <div className="section-tag"><BookOpen size={16} /> Sthala Puranam</div>
              <h2>The Legend of <span className="gold-text">Kailasa Dhara</span></h2>
              <p>According to local folklore, a sage once performed intense penance at this very spot. Impressed by his devotion, Lord Shiva appeared and blessed the land with a divine spring (Dhara) that never dries up. The Shiva Lingam installed here is said to represent the cooling energy of that sacred water.</p>
              <div className="quote-box">
                "Wherever Shiva is worshipped with pure heart, that place becomes Kailasa itself."
              </div>
            </div>
            <div className="image-box glass-morphism fade-in">
              <img src={legendImg} alt="Temple Legend" className="about-visual" />
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="section-padding arch-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Architectural <span className="gold-text">Marvels</span></h2>
            <p>Every stone tells a story of devotion and Vastu Shastra</p>
          </div>

          <div className="arch-grid">
            <div className="arch-card glass-morphism">
              <h3>Garbhagriha</h3>
              <p>The inner sanctum where the main Shiva Lingam resides, designed to maximize spiritual resonance.</p>
            </div>
            <div className="arch-card glass-morphism">
              <h3>Gopuram</h3>
              <p>The majestic entrance tower standing 50 feet tall, adorned with intricate carvings of the 12 Jyotirlingas.</p>
            </div>
            <div className="arch-card glass-morphism">
              <h3>Nandi Mandapam</h3>
              <p>The pavilion facing the Lord, where a massive stone Nandi sits in eternal devotion.</p>
            </div>
            <div className="arch-card glass-morphism">
              <h3>Dwajasthambam</h3>
              <p>The holy flagpole that symbolizes the temple's spiritual authority and connects earth to heaven.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-padding trust-section bg-alt">
        <div className="container">
          <div className="trust-card glass-morphism">
            <div className="trust-content">
              <Shield className="trust-icon" size={48} />
              <h2>Temple Trust & <span className="gold-text">Governance</span></h2>
              <p>The temple is managed by the Shiva Shakti Spiritual Trust, a non-profit organization dedicated to spiritual service, social welfare, and the preservation of Vedic culture. Our board consists of dedicated scholars, social workers, and devotees who ensure transparency and excellence in temple administration.</p>
              {reportMsg ? (
                <div className="about-notice">
                  <Download size={14} /> {reportMsg}
                </div>
              ) : (
                <button className="btn-secondary"
                  onClick={() => setReportMsg('Annual Report 2025-26 will be available for download shortly. Please check your email. 🙏')}>
                  View Annual Report
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
