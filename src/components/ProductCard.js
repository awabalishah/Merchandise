import React from 'react';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card card">
      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          position: relative;
          background: var(--white);
          border: 1px solid rgba(0,0,0,0.05);
        }
        .product-image-container {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }
        .product-card:hover .product-image {
          transform: scale(1.1);
        }
        .stock-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          padding: 6px 12px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 2;
        }
        .stock-in { background: #e8f5e9; color: #2e7d32; }
        .stock-out { background: #ffebee; color: #c62828; }
        
        .product-info {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .product-category {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted);
          margin-bottom: 8px;
          font-weight: 600;
        }
        .product-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          margin-bottom: 12px;
          color: var(--text-main);
          line-height: 1.2;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 20px;
          display: block;
        }
        .product-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }
        .add-to-cart-btn {
          flex: 1;
          height: 48px;
        }
        .view-btn {
          width: 48px;
          height: 48px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }
      `}</style>

      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <span className={`stock-badge ${product.inStock ? 'stock-in' : 'stock-out'}`}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <span className="product-price">${product.price.toFixed(2)}</span>

        <div className="product-actions">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="btn btn-primary add-to-cart-btn"
          >
            <FaShoppingCart />
            Add
          </button>
          <button className="btn btn-secondary view-btn">
            <FaEye />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
