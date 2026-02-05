import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo/logo.png" alt="S-CUBUS logo" className="footer-logo-image footer-logo-image--bare" />
              <div>
                <h3>S-CUBUS</h3>
                <p className="tagline">समर्पण · सुनिश्चित · सफलता</p>
              </div>
            </div>
            <p className="footer-description">
              Premier coaching institute for Foundation, Olympiad, NEET, and JEE preparation.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/courses/jee-main-advanced">Courses</Link></li>
              <li><Link to="/results">Results</Link></li>
              <li><Link to="/scholarship">Scholarship</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/philosophy">About Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Courses</h4>
            <ul className="footer-links">
              <li><Link to="/courses/foundation-olympiad">Foundation</Link></li>
              <li><Link to="/courses/foundation-olympiad">Olympiad</Link></li>
              <li><Link to="/courses/neet-preparation">NEET</Link></li>
              <li><Link to="/courses/jee-main-advanced">JEE</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/refund">Refund Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📧 info@s-cubus.com</p>
              <p>📞 +91 12345 67890</p>
              <p>📍 Your Address Here</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 S-CUBUS Coaching Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
