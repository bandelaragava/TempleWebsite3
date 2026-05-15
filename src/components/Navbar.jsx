import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Menu, X, Bell, User, ShoppingCart } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { auth } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🔱</span>
          <div className="logo-text">
            <span className="temple-name">SHIVA SHAKTI</span>
            <span className="temple-tag">Mahadev Mandir</span>
          </div>
        </Link>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
          <div className="dropdown">
            <span className="drop-label">Darshan</span>
            <div className="dropdown-content">
              <Link to="/timings" onClick={() => setIsMenuOpen(false)}>Timings</Link>
              <Link to="/live-darshan" onClick={() => setIsMenuOpen(false)}>Live Darshan</Link>
              <Link to="/virtual-tour" onClick={() => setIsMenuOpen(false)}>360° Tour</Link>
            </div>
          </div>
          <Link to="/seva" onClick={() => setIsMenuOpen(false)}>Book Seva</Link>
          <Link to="/festivals" onClick={() => setIsMenuOpen(false)}>Festivals</Link>
          <Link to="/meditation" onClick={() => setIsMenuOpen(false)}>Meditation</Link>
          <Link to="/store" onClick={() => setIsMenuOpen(false)}>Store</Link>
          <Link to="/donation" className="donate-btn-mobile" onClick={() => setIsMenuOpen(false)}>Donate</Link>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="nav-icon-btn cart-nav-btn">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
          </Link>
          <button 
            className="nav-icon-btn" 
            onClick={() => {
              setIsMenuOpen(false);
              if (!auth) navigate('/login');
              else if (auth.role === 'admin') navigate('/admin');
              else navigate('/account');
            }}
          >
            <User size={20} />
          </button>
          <Link to="/donation" className="btn-primary donate-btn">Donate Now</Link>
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
