import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, Users, Flame } from 'lucide-react';
import './JapaCounter.css';

const JapaCounter = () => {
  const [count, setCount] = useState(0);
  const [globalCount, setGlobalCount] = useState(124567890);
  const [streak, setStreak] = useState(5);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleChant = () => {
    setCount(prev => prev + 1);
    setGlobalCount(prev => prev + 1);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    
    // Play subtle sound or haptic (if mobile)
    if (navigator.vibrate) navigator.vibrate(50);
  };

  useEffect(() => {
    // Simulate global count increasing
    const interval = setInterval(() => {
      setGlobalCount(prev => prev + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="japa-section section-padding">
      <div className="container japa-container">
        <div className="japa-info">
          <h2 className="gold-text">Digital Japa Mala</h2>
          <p>Join millions in the sacred chant of <strong>Om Namah Shivaya</strong>. Every chant contributes to the global spiritual energy.</p>
          
          <div className="japa-stats">
            <div className="stat-card glass-morphism">
              <Users size={20} className="stat-icon" />
              <div>
                <span className="stat-label">Global Chants</span>
                <span className="stat-value">{globalCount.toLocaleString()}</span>
              </div>
            </div>
            <div className="stat-card glass-morphism">
              <Flame size={20} className="stat-icon streak" />
              <div>
                <span className="stat-label">Your Daily Streak</span>
                <span className="stat-value">{streak} Days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="japa-counter-box">
          <div className={`chant-circle ${isAnimating ? 'pulse' : ''}`} onClick={handleChant}>
            <div className="circle-inner">
              <span className="chant-text">ॐ</span>
              <span className="chant-count">{count}</span>
            </div>
            <div className="ripple"></div>
          </div>
          <button className="btn-primary chant-btn" onClick={handleChant}>
            Tap to Chant
          </button>
          <p className="hint-text">Click the Om or Button to count your Japam</p>
        </div>
      </div>
    </section>
  );
};

export default JapaCounter;
