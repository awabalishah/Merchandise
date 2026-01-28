import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';

const Header = () => {
  const { getTotalItems } = useCart();

  return (
    <header style={{
      backgroundColor: '#2c5530',
      color: 'white',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          {/* Logo */}
          <Link to="/" style={{
            textDecoration: 'none',
            color: 'white',
            fontSize: '1.8rem',
            fontWeight: 'bold'
          }}>
            Barakah
          </Link>

          {/* Navigation */}
          <nav style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <Link to="/" style={{
              textDecoration: 'none',
              color: 'white',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}>
              Home
            </Link>
            <Link to="/products" style={{
              textDecoration: 'none',
              color: 'white',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}>
              Products
            </Link>
            
            {/* Search Bar */}
            <div style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center'
            }}>
              <input
                type="text"
                placeholder="Search products..."
                style={{
                  padding: '0.5rem 1rem 0.5rem 2.5rem',
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '0.9rem',
                  width: '200px',
                  outline: 'none'
                }}
              />
              <FaSearch style={{
                position: 'absolute',
                left: '0.8rem',
                color: '#666',
                fontSize: '0.9rem'
              }} />
            </div>

            {/* Cart */}
            <Link to="/cart" style={{
              textDecoration: 'none',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '25px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              transition: 'background-color 0.3s ease'
            }}>
              <FaShoppingCart />
              <span>Cart</span>
              {getTotalItems() > 0 && (
                <span style={{
                  backgroundColor: '#ff6b6b',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '0.2rem 0.5rem',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  minWidth: '20px',
                  textAlign: 'center'
                }}>
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* User Account */}
            <Link to="/account" style={{
              textDecoration: 'none',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '25px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              transition: 'background-color 0.3s ease'
            }}>
              <FaUser />
              <span>Account</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
