import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer islamic-pattern">
      <style>{`
        .footer {
          background: #122615;
          color: var(--white);
          padding: 80px 0 40px;
          margin-top: 100px;
          position: relative;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 60px;
          margin-bottom: 60px;
        }
        .footer-brand h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          margin-bottom: 24px;
          color: var(--secondary);
        }
        .footer-brand p {
          color: rgba(255,255,255,0.7);
          line-height: 1.8;
          margin-bottom: 32px;
        }
        .social-links {
          display: flex;
          gap: 16px;
        }
        .social-link {
          width: 44px;
          height: 44px;
          background: rgba(255,255,255,0.05);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          text-decoration: none;
          transition: var(--transition);
          font-size: 1.2rem;
        }
        .social-link:hover {
          background: var(--secondary);
          color: var(--primary-dark);
          transform: translateY(-5px);
        }
        .footer-heading {
          font-family: 'Inter', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 24px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--white);
        }
        .footer-links {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 12px;
        }
        .footer-link {
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: var(--transition);
          font-size: 0.95rem;
        }
        .footer-link:hover {
          color: var(--secondary);
          padding-left: 5px;
        }
        .contact-info li {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          color: rgba(255,255,255,0.6);
          font-size: 0.95rem;
        }
        .contact-icon {
          color: var(--secondary);
          margin-top: 4px;
        }
        .footer-bottom {
          padding-top: 40px;
          border-top: 1px solid rgba(255,255,255,0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem;
        }
        .legal-links {
          display: flex;
          gap: 24px;
        }
        @media (max-width: 1200px) {
          .footer-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; gap: 20px; text-align: center; }
        }
      `}</style>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Barakah</h3>
            <p>Your sanctuary for authentic Islamic lifestyle products. We bridge the gap between tradition and modern elegance, bringing spiritual abundance to your home.</p>
            <div className="social-links">
              <a href="#" className="social-link"><FaFacebook /></a>
              <a href="#" className="social-link"><FaInstagram /></a>
              <a href="#" className="social-link"><FaTwitter /></a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-links">
              <li><Link to="/products?category=Prayer Caps" className="footer-link">Prayer Caps</Link></li>
              <li><Link to="/products?category=Tasbeeh Beads" className="footer-link">Tasbeeh Beads</Link></li>
              <li><Link to="/products?category=Islamic Books" className="footer-link">Islamic Literature</Link></li>
              <li><Link to="/products" className="footer-link">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/faq" className="footer-link">Help Center</Link></li>
              <li><Link to="/refund-policy" className="footer-link">Returns Policy</Link></li>
              <li><Link to="/terms-conditions" className="footer-link">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="contact-info" style={{ listStyle: 'none' }}>
              <li>
                <FaEnvelope className="contact-icon" />
                <span>blessings@barakahstore.com</span>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <span>+1 (888) BARAKAH</span>
              </li>
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>Heritage Plaza, Suite 402<br />Medina District, 55432</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Barakah Artisanal Store. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy-policy" className="footer-link">Privacy</Link>
            <Link to="/cookies" className="footer-link">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
