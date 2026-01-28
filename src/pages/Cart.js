import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaPlus, FaMinus, FaTrash, FaShoppingBag } from 'react-icons/fa';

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
      <div style={{ padding: '4rem 0', minHeight: '60vh' }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              fontSize: '5rem',
              marginBottom: '2rem',
              opacity: 0.3
            }}>
              <FaShoppingBag />
            </div>
            <h2 style={{
              fontSize: '2rem',
              color: '#666',
              marginBottom: '1rem'
            }}>
              Your cart is empty
            </h2>
            <p style={{
              color: '#999',
              marginBottom: '2rem',
              fontSize: '1.1rem'
            }}>
              Add some Islamic merchandise to get started
            </p>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            color: '#2c5530'
          }}>
            Shopping Cart
          </h1>
          <button
            onClick={clearCart}
            style={{
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background-color 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#d32f2f';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f44336';
            }}
          >
            <FaTrash />
            Clear Cart
          </button>
        </div>

        <div className="cart-layout" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '2rem',
          alignItems: 'start'
        }}>
          {/* Cart Items */}
          <div>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              {items.map((item) => (
                <div key={item.id} style={{
                  display: 'flex',
                  padding: '1.5rem',
                  borderBottom: '1px solid #f0f0f0',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '100px',
                      height: '100px',
                      objectFit: 'cover',
                      borderRadius: '8px'
                    }}
                  />

                  {/* Product Info */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.2rem',
                      marginBottom: '0.5rem',
                      color: '#333'
                    }}>
                      {item.name}
                    </h3>
                    <p style={{
                      color: '#666',
                      fontSize: '0.9rem',
                      marginBottom: '0.5rem'
                    }}>
                      {item.category}
                    </p>
                    <p style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      color: '#2c5530'
                    }}>
                      ${item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        style={{
                          backgroundColor: '#f8f9fa',
                          border: 'none',
                          padding: '0.8rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background-color 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#e9ecef';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = '#f8f9fa';
                        }}
                      >
                        <FaMinus style={{ fontSize: '0.8rem' }} />
                      </button>
                      
                      <span style={{
                        padding: '0.8rem 1rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        minWidth: '50px',
                        textAlign: 'center',
                        backgroundColor: 'white'
                      }}>
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        style={{
                          backgroundColor: '#f8f9fa',
                          border: 'none',
                          padding: '0.8rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background-color 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#e9ecef';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = '#f8f9fa';
                        }}
                      >
                        <FaPlus style={{ fontSize: '0.8rem' }} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        backgroundColor: 'transparent',
                        color: '#f44336',
                        border: '2px solid #f44336',
                        padding: '0.8rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#f44336';
                        e.target.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = 'transparent';
                        e.target.style.color = '#f44336';
                      }}
                    >
                      <FaTrash style={{ fontSize: '0.9rem' }} />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div style={{
                    textAlign: 'right',
                    minWidth: '100px'
                  }}>
                    <p style={{
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      color: '#2c5530'
                    }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            padding: '2rem',
            position: 'sticky',
            top: '2rem'
          }}>
            <h3 style={{
              fontSize: '1.5rem',
              marginBottom: '1.5rem',
              color: '#2c5530'
            }}>
              Order Summary
            </h3>

            <div style={{
              marginBottom: '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span>Items ({getTotalItems()})</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span>Shipping</span>
                <span style={{ color: '#4CAF50' }}>Free</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span>Tax</span>
                <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
              </div>
              <hr style={{
                border: 'none',
                borderTop: '2px solid #e0e0e0',
                margin: '1rem 0'
              }} />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: '#2c5530'
              }}>
                <span>Total</span>
                <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.1rem',
                marginBottom: '1rem'
              }}
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/products"
              className="btn btn-outline"
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1rem'
              }}
            >
              Continue Shopping
            </Link>

            {/* Security Notice */}
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              fontSize: '0.9rem',
              color: '#666',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0 }}>
                🔒 Secure checkout with SSL encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
