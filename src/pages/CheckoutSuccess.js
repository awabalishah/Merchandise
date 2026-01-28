import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaHome, FaShoppingBag } from 'react-icons/fa';

const CheckoutSuccess = () => {
  return (
    <div style={{ padding: '4rem 0', minHeight: '60vh' }}>
      <div className="container">
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <div style={{
            fontSize: '5rem',
            color: '#4CAF50',
            marginBottom: '2rem'
          }}>
            <FaCheckCircle />
          </div>
          
          <h1 style={{
            fontSize: '2.5rem',
            color: '#2c5530',
            marginBottom: '1rem'
          }}>
            Order Confirmed!
          </h1>
          
          <p style={{
            fontSize: '1.2rem',
            color: '#666',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Thank you for your purchase! Your order has been successfully placed and 
            you will receive a confirmation email shortly.
          </p>
          
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '1.5rem',
            borderRadius: '8px',
            marginBottom: '2rem',
            textAlign: 'left'
          }}>
            <h3 style={{
              fontSize: '1.2rem',
              color: '#2c5530',
              marginBottom: '1rem'
            }}>
              What's Next?
            </h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{
                padding: '0.5rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: '#4CAF50' }}>✓</span>
                Order confirmation email sent
              </li>
              <li style={{
                padding: '0.5rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: '#4CAF50' }}>✓</span>
                Payment processed successfully
              </li>
              <li style={{
                padding: '0.5rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: '#FFA726' }}>⏳</span>
                Order being prepared for shipment
              </li>
              <li style={{
                padding: '0.5rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span style={{ color: '#FFA726' }}>⏳</span>
                Tracking information will be sent via email
              </li>
            </ul>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link to="/" className="btn btn-primary" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2rem'
            }}>
              <FaHome />
              Back to Home
            </Link>
            
            <Link to="/products" className="btn btn-outline" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2rem'
            }}>
              <FaShoppingBag />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
