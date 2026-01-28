import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';

const Header = () => {
  const { getTotalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 20px 0;
          transition: var(--transition);
          background: transparent;
        }
        .header.scrolled {
          padding: 12px 0;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-md);
        }
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
          letter-spacing: -0.5px;
        }
        .header.scrolled .logo {
          font-size: 1.8rem;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .nav-link {
          text-decoration: none;
          color: var(--text-main);
          font-weight: 500;
          font-size: 0.95rem;
          transition: var(--transition);
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--secondary);
          transition: var(--transition);
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .search-container {
          position: relative;
          display: flex;
          align-items: center;
        }
        .search-input {
          padding: 10px 15px 10px 40px;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 50px;
          font-size: 0.9rem;
          width: 220px;
          outline: none;
          transition: var(--transition);
          background: rgba(255,255,255,0.5);
        }
        .search-input:focus {
          width: 280px;
          border-color: var(--primary);
          background: white;
          box-shadow: var(--shadow-sm);
        }
        .search-icon {
          position: absolute;
          left: 15px;
          color: var(--text-muted);
        }
        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 50px;
          text-decoration: none;
          color: var(--white);
          background: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
          transition: var(--transition);
        }
        .action-btn:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(44, 85, 48, 0.2);
        }
        .cart-tag {
          background: var(--secondary);
          color: var(--primary-dark);
          font-size: 0.75rem;
          height: 20px;
          min-width: 20px;
          padding: 0 6px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        @media (max-width: 992px) {
          .nav-links { display: none; }
          .search-input { width: 150px; }
          .search-input:focus { width: 180px; }
        }
      `}</style>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            Barakah
          </Link>

          <nav className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Collections</Link>
            <Link to="/about" className="nav-link">Our Story</Link>
            <Link to="/faq" className="nav-link">FAQ</Link>
          </nav>

          <div className="header-actions">
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input type="text" placeholder="Search..." className="search-input" />
            </div>

            <Link to="/cart" className="action-btn">
              <FaShoppingCart />
              <span>Cart</span>
              {getTotalItems() > 0 && (
                <span className="cart-tag">{getTotalItems()}</span>
              )}
            </Link>

            <Link to="/account" className="action-btn" style={{ background: 'rgba(44, 85, 48, 0.1)', color: 'var(--primary)' }}>
              <FaUser />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
