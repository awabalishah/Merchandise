import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaPlus, FaMinus, FaTrash, FaShoppingBag, FaArrowRight } from 'react-icons/fa';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice, getTotalItems, clearCart } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-page empty islamic-pattern">
        <style>{`
          .cart-page { padding: 120px 0; min-height: 80vh; }
          .empty-cart-card {
            background: white;
            padding: 80px 40px;
            border-radius: var(--radius);
            box-shadow: var(--shadow-lg);
            text-align: center;
            max-width: 600px;
            margin: 0 auto;
          }
          .empty-cart-icon {
            font-size: 5rem;
            color: rgba(44, 85, 48, 0.1);
            margin-bottom: 30px;
          }
        `}</style>
        <div className="container">
          <div className="empty-cart-card">
            <div className="empty-cart-icon"><FaShoppingBag /></div>
            <h2 className="premium-font" style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Your Cart Awaits</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem' }}>Start your journey by adding spiritual treasures to your collection.</p>
            <Link to="/products" className="btn btn-primary">Continue Exploring</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page islamic-pattern">
      <style>{`
        .cart-page { padding: 120px 0; }
        .cart-title { font-size: 3.5rem; margin-bottom: 40px; color: var(--primary); }
        .cart-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 40px;
          align-items: start;
        }
        .cart-items {
          background: white;
          border-radius: var(--radius);
          box-shadow: var(--shadow-md);
          overflow: hidden;
        }
        .cart-item {
          display: flex;
          padding: 30px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          align-items: center;
          gap: 24px;
        }
        .cart-item-image {
          width: 120px;
          height: 120px;
          object-fit: cover;
          border-radius: 12px;
        }
        .cart-item-info { flex: 1; }
        .cart-item-info h3 { font-family: 'Playfair Display', serif; font-size: 1.4rem; margin-bottom: 8px; }
        .qty-controls {
          display: flex;
          align-items: center;
          background: #f8f9fa;
          border-radius: 50px;
          padding: 4px;
        }
        .qty-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: none;
          background: white;
          color: var(--primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        .qty-btn:hover { background: var(--primary); color: white; }
        .qty-val { font-weight: 700; width: 40px; text-align: center; }

        .summary-card {
          background: var(--primary);
          color: white;
          padding: 40px;
          border-radius: var(--radius);
          box-shadow: var(--shadow-lg);
          position: sticky;
          top: 100px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          opacity: 0.8;
        }
        .summary-total {
          display: flex;
          justify-content: space-between;
          margin-top: 30px;
          padding-top: 30px;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 1.8rem;
          font-family: 'Playfair Display', serif;
          color: var(--secondary);
        }
        @media (max-width: 1100px) {
          .cart-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <div className="container">
        <h1 className="cart-title premium-font">Shopping Cart</h1>

        <div className="cart-grid">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.category}</p>
                  <p style={{ fontWeight: '700', color: 'var(--primary)', marginTop: '8px' }}>${item.price.toFixed(2)}</p>
                </div>

                <div className="qty-controls">
                  <button className="qty-btn" onClick={() => handleQuantityChange(item.id, item.quantity - 1)}><FaMinus /></button>
                  <span className="qty-val">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => handleQuantityChange(item.id, item.quantity + 1)}><FaPlus /></button>
                </div>

                <button className="btn btn-secondary" style={{ padding: '12px', borderRadius: '50%' }} onClick={() => removeFromCart(item.id)}>
                  <FaTrash style={{ color: '#c62828' }} />
                </button>
              </div>
            ))}
            <div style={{ padding: '20px', textAlign: 'right' }}>
              <button className="btn btn-outline" style={{ border: 'none' }} onClick={clearCart}>Clear All</button>
            </div>
          </div>

          <div className="summary-card">
            <h3 className="premium-font" style={{ fontSize: '2rem', marginBottom: '30px', color: 'var(--white)' }}>Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: 'var(--secondary)' }}>Complimentary</span>
            </div>
            <div className="summary-row">
              <span>Tax (8%)</span>
              <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', background: 'var(--secondary)', color: 'var(--primary-dark)', marginTop: '40px' }}>
              Checkout Now <FaArrowRight />
            </Link>

            <div style={{ marginTop: '30px', textAlign: 'center', opacity: '0.6', fontSize: '0.8rem' }}>
              <p>🔒 Secured with sacred encryption</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
