import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#1e3a21',
      color: 'white',
      padding: '3rem 0 1rem',
      marginTop: '4rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Company Info */}
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '1rem'
            }}>
              Barakah
            </h3>
            <p style={{
              lineHeight: '1.6',
              color: '#ccc',
              marginBottom: '1rem'
            }}>
              Your trusted source for authentic Islamic products from sacred sites worldwide. 
              We provide high-quality prayer services and Islamic merchandise to enhance your spiritual journey.
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem'
            }}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                fontSize: '1.5rem',
                textDecoration: 'none'
              }}>📘</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                fontSize: '1.5rem',
                textDecoration: 'none'
              }}>📷</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                fontSize: '1.5rem',
                textDecoration: 'none'
              }}>🐦</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1.2rem',
              marginBottom: '1rem',
              color: '#4CAF50'
            }}>
              Quick Links
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0
            }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Home
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/products" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  All Products
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/products?category=Prayer Caps" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Prayer Caps
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/products?category=Tasbeeh Beads" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Tasbeeh Beads
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/products?category=Islamic Books" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Islamic Books
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 style={{
              fontSize: '1.2rem',
              marginBottom: '1rem',
              color: '#4CAF50'
            }}>
              Customer Service
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0
            }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/about" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  About Us
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/faq" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  FAQ
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/refund-policy" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Returns & Refunds
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/about#services" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Our Services
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/about#sacred-sources" style={{
                  color: '#ccc',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }}>
                  Sacred Sources
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontSize: '1.2rem',
              marginBottom: '1rem',
              color: '#4CAF50'
            }}>
              Contact Information
            </h4>
            <div style={{
              color: '#ccc',
              lineHeight: '1.8'
            }}>
              <p>📧 info@islamicmerchandise.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Islamic Street<br />Muslim City, MC 12345</p>
              <p>🕒 Mon-Fri: 9AM-6PM<br />Sat-Sun: 10AM-4PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #333',
          paddingTop: '1rem',
          textAlign: 'center',
          color: '#999'
        }}>
          <p>
            © 2024 Barakah. All rights reserved. | 
            <Link to="/privacy-policy" style={{ color: '#4CAF50', textDecoration: 'none', marginLeft: '0.5rem' }}>
              Privacy Policy
            </Link> | 
            <Link to="/terms-conditions" style={{ color: '#4CAF50', textDecoration: 'none', marginLeft: '0.5rem' }}>
              Terms & Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
