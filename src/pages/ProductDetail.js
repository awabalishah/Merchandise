import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { FaShoppingCart, FaHeart, FaShare, FaCheck } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (!product) {
    return (
      <div style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2>Product not found</h2>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Find related products from the same category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{
          marginBottom: '2rem',
          color: '#666'
        }}>
          <Link to="/" style={{ color: '#2c5530', textDecoration: 'none' }}>Home</Link>
          {' / '}
          <Link to="/products" style={{ color: '#2c5530', textDecoration: 'none' }}>Products</Link>
          {' / '}
          <Link 
            to={`/products?category=${product.category}`}
            style={{ color: '#2c5530', textDecoration: 'none' }}
          >
            {product.category}
          </Link>
          {' / '}
          <span>{product.name}</span>
        </div>

        {/* Product Details */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          marginBottom: '4rem'
        }}>
          {/* Product Image */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          </div>

          {/* Product Info */}
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              color: '#2c5530',
              marginBottom: '1rem'
            }}>
              {product.name}
            </h1>

            <div style={{
              fontSize: '2rem',
              color: '#2c5530',
              fontWeight: 'bold',
              marginBottom: '1.5rem'
            }}>
              ${product.price}
            </div>

            <p style={{
              color: '#666',
              lineHeight: '1.8',
              marginBottom: '2rem'
            }}>
              {product.description}
            </p>

            {/* Stock Status */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '2rem'
            }}>
              <span style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: product.inStock ? '#4CAF50' : '#f44336'
              }} />
              <span style={{ color: product.inStock ? '#4CAF50' : '#f44336' }}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity Selector */}
            <div style={{
              marginBottom: '2rem'
            }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#666'
              }}>
                Quantity
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  -
                </button>
                <span style={{
                  padding: '0.5rem 2rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  minWidth: '60px',
                  textAlign: 'center'
                }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="btn btn-primary"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {addedToCart ? (
                  <>
                    <FaCheck />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <FaShoppingCart />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                className="btn btn-outline"
                style={{
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <FaHeart />
              </button>
              <button
                className="btn btn-outline"
                style={{
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <FaShare />
              </button>
            </div>

            {/* Additional Info */}
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '1.5rem',
              borderRadius: '12px'
            }}>
              <h3 style={{
                color: '#2c5530',
                marginBottom: '1rem',
                fontSize: '1.2rem'
              }}>
                Product Details
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                <li style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <span style={{ color: '#666' }}>Category</span>
                  <span style={{ color: '#2c5530', fontWeight: '500' }}>{product.category}</span>
                </li>
                <li style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <span style={{ color: '#666' }}>SKU</span>
                  <span style={{ color: '#2c5530', fontWeight: '500' }}>BRK-{product.id}</span>
                </li>
                <li style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0'
                }}>
                  <span style={{ color: '#666' }}>Source</span>
                  <span style={{ color: '#2c5530', fontWeight: '500' }}>Sacred Islamic Sites</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: '4rem' }}>
            <h2 style={{
              color: '#2c5530',
              marginBottom: '2rem',
              fontSize: '2rem'
            }}>
              Related Products
            </h2>
            <div className="grid grid-4">
              {relatedProducts.map(relatedProduct => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  style={{
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <div className="card">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover'
                      }}
                    />
                    <div style={{ padding: '1rem' }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        marginBottom: '0.5rem',
                        color: '#2c5530'
                      }}>
                        {relatedProduct.name}
                      </h3>
                      <p style={{
                        color: '#2c5530',
                        fontWeight: '600'
                      }}>
                        ${relatedProduct.price}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
