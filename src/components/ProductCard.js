import React from 'react';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="card">
      <div style={{
        position: 'relative',
        overflow: 'hidden'
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '250px',
            objectFit: 'cover',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
          }}
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          backgroundColor: product.inStock ? '#4CAF50' : '#f44336',
          color: 'white',
          padding: '0.3rem 0.6rem',
          borderRadius: '15px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <div style={{
          fontSize: '0.9rem',
          color: '#666',
          marginBottom: '0.5rem',
          fontWeight: '500'
        }}>
          {product.category}
        </div>
        
        <h3 style={{
          fontSize: '1.2rem',
          marginBottom: '0.8rem',
          color: '#333',
          fontWeight: '600',
          lineHeight: '1.3'
        }}>
          {product.name}
        </h3>

        <p style={{
          color: '#666',
          fontSize: '0.9rem',
          lineHeight: '1.5',
          marginBottom: '1rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description}
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#2c5530'
          }}>
            ${product.price}
          </span>
        </div>

        <div style={{
          display: 'flex',
          gap: '0.5rem'
        }}>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            style={{
              flex: 1,
              backgroundColor: product.inStock ? '#2c5530' : '#ccc',
              color: 'white',
              border: 'none',
              padding: '0.8rem',
              borderRadius: '8px',
              cursor: product.inStock ? 'pointer' : 'not-allowed',
              fontSize: '0.9rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              if (product.inStock) {
                e.target.style.backgroundColor = '#1e3a21';
                e.target.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (product.inStock) {
                e.target.style.backgroundColor = '#2c5530';
                e.target.style.transform = 'translateY(0)';
              }
            }}
          >
            <FaShoppingCart />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>

          <button style={{
            backgroundColor: 'transparent',
            color: '#2c5530',
            border: '2px solid #2c5530',
            padding: '0.8rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2c5530';
            e.target.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = '#2c5530';
          }}
          >
            <FaEye />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
