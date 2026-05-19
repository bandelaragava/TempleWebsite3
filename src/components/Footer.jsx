import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaTwitter, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useSite } from '../context/SiteContext';
import './Footer.css';

const Footer = () => {
  const { siteContent } = useSite();
  const location = useLocation();

  if (location.pathname === '/admin' || location.pathname === '/account') {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">🔱 SHIVA SHAKTI</div>
          <p>The cosmic dance of creation and destruction begins with Mahadev. Join our spiritual community to experience the divine.</p>
          <div className="social-links">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={18} /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube size={18} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">Temple History</Link></li>
            <li><Link to="/timings">Temple Timings</Link></li>
            <li><Link to="/seva">Book Seva</Link></li>
            <li><Link to="/donation">E-Hundi</Link></li>
            <li><Link to="/festivals">Festival Calendar</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Devotee Services</h4>
          <ul>
            <li><Link to="/live-darshan">Live Darshan</Link></li>
            <li><Link to="/store">Spiritual Store</Link></li>
            <li><Link to="/virtual-tour">360° Tour</Link></li>
            <li><Link to="/account">My Bookings</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <MapPin size={18} />
            <span>{siteContent.contact.address}</span>
          </div>
          <div className="contact-item">
            <Phone size={18} />
            <span>{siteContent.contact.phone}</span>
          </div>
          <div className="contact-item">
            <Mail size={18} />
            <span>{siteContent.contact.email}</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2026 Shiva Shakti Mandir Trust. All Rights Reserved.</p>
          <p className="developer-credit">
            Developed by{' '}
            <a href="https://futureinvo.com/" target="_blank" rel="noopener noreferrer">
              Future Invo Solutions
            </a>
          </p>
          <div className="bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/80g">80G Certification</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
