import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Calendar, MapPin, Phone, Clock, Users, Heart } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './Home.css';
import hero1 from '../assets/hero_bg_cosmic.png';
import hero2 from '../assets/hero_bg.png';
import hero3 from '../assets/meditation_bg.png';
import hero4 from '../assets/temple_legend.png';
import JapaCounter from '../components/JapaCounter';
import ProblemSolver from '../components/ProblemSolver';

const heroImages = [hero1, hero2, hero3, hero4];

const Home = () => {
  const { siteContent } = useSite();
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [devoteeCount, setDevoteeCount] = useState(1245);
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const aartiTime = new Date();
      aartiTime.setHours(19, 0, 0);

      if (now > aartiTime) {
        aartiTime.setDate(aartiTime.getDate() + 1);
      }

      const diff = aartiTime - now;
      setTimeLeft({
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);

    const countInterval = setInterval(() => {
      setDevoteeCount(prev => prev + Math.floor(Math.random() * 5));
    }, 5000);

    const heroInterval = setInterval(() => {
      setCurrentHeroIdx(prev => (prev + 1) % heroImages.length);
    }, 4000);

    return () => {
      clearInterval(timer);
      clearInterval(countInterval);
      clearInterval(heroInterval);
    };
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        {heroImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt="Shiva Temple"
            className={`hero-img ${currentHeroIdx === idx ? 'active' : ''}`}
          />
        ))}

        <div className="container hero-content">
          <div className="hero-badges fade-in">
            <span className="badge">Est. 1947</span>
            <span className="badge"><MapPin size={14} /> Varanasi, India</span>
          </div>

          <h1 className="hero-title fade-in">
            {siteContent.home.heroTitle}
          </h1>

          <p className="hero-tagline fade-in">
            {siteContent.home.heroSubtitle}
          </p>

          <div className="hero-ctas fade-in">
            <Link to="/live-darshan" className="btn-primary hero-btn">
              <Play size={18} fill="currentColor" /> Live Darshan
            </Link>
            <Link to="/seva" className="btn-secondary hero-btn">Book Seva</Link>
          </div>
        </div>

        {/* Live Counters */}
        <div className="live-counters">
          <div className="counter-item">
            <span className="counter-label">Next Aarti In</span>
            <div className="countdown">
              {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
            </div>
          </div>
          <div className="counter-item">
            <span className="counter-label">Praying Now</span>
            <div className="live-count">
              <Users size={16} /> {devoteeCount.toLocaleString()}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Features */}
      <JapaCounter />
      <ProblemSolver />

      {/* Featured Sections */}
      <section className="section-padding featured-grid">
        <div className="container">
          <div className="section-header text-center">
            <h2>Spiritual <span className="gold-text">Pathways</span></h2>
            <p>Connect with Mahadev through our digital sanctuary</p>
          </div>

          <div className="grid">
            <Link to="/meditation" className="feature-card glass-morphism">
              <div className="feature-icon">🕉️</div>
              <h3>Digital Japa</h3>
              <p>Join the global Om Namah Shivaya chant circle.</p>
            </Link>
            <div className="feature-card glass-morphism" onClick={() => document.getElementById('problem-solver')?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="feature-icon">🔥</div>
              <h3>Remedy Solver</h3>
              <p>Seek spiritual guidance for life's challenges.</p>
            </div>
            <Link to="/seva" className="feature-card glass-morphism">
              <div className="feature-icon">🍯</div>
              <h3>Online Seva</h3>
              <p>Book Abhishekam and Archana from anywhere.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
