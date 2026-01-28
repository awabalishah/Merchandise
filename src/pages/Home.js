import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: `linear-gradient(rgba(44, 85, 48, 0.85), rgba(44, 85, 48, 0.85)), url('/assets/Hero.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white',
        padding: '8rem 0',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{
            maxWidth: '600px',
            textAlign: 'left'
          }}>
            <h1 style={{
              fontSize: '3.5rem',
              marginBottom: '1.5rem',
              fontWeight: 'bold',
              lineHeight: '1.2',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              Welcome to Barakah
            </h1>
            <p style={{
              fontSize: '1.3rem',
              marginBottom: '2.5rem',
              opacity: 0.95,
              lineHeight: '1.6',
              textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
            }}>
              Discover authentic Islamic products including prayer caps, tasbeeh beads, 
              Islamic books, and accessories to enhance your spiritual journey.
            </p>
            <Link to="/products" className="btn btn-primary" style={{
              fontSize: '1.2rem',
              padding: '1.2rem 2.5rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
              backgroundColor: '#fff',
              color: '#2c5530',
              border: 'none'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#2c5530';
              e.target.style.color = '#fff';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#fff';
              e.target.style.color = '#2c5530';
              e.target.style.transform = 'translateY(0)';
            }}>
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: 'white'
      }}>
        <div className="container">
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: '#2c5530'
          }}>
            Shop by Category
          </h2>
          <div className="grid grid-4">
            {categories.map(category => (
              <Link
                key={category.id}
                to={`/products?category=${category.name}`}
                style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div className="card" style={{
                  textAlign: 'center',
                  padding: '2rem',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    fontSize: '4rem',
                    marginBottom: '1rem'
                  }}>
                    {category.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.3rem',
                    color: '#2c5530',
                    fontWeight: '600'
                  }}>
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#f8f9fa'
      }}>
        <div className="container">
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: '#2c5530'
          }}>
            Featured Products
          </h2>
          <div className="grid grid-3">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{
            textAlign: 'center',
            marginTop: '3rem'
          }}>
            <Link to="/products" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: 'white'
      }}>
        <div className="container">
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: '#2c5530'
          }}>
            Why Choose Us?
          </h2>
          <div className="grid grid-3">
            <div style={{
              textAlign: 'center',
              padding: '2rem'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem'
              }}>
                ✨
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                marginBottom: '1rem',
                color: '#2c5530'
              }}>
                Authentic Products
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                All our products are carefully selected to ensure authenticity and quality 
                for your spiritual needs.
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '2rem'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem'
              }}>
                🚚
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                marginBottom: '1rem',
                color: '#2c5530'
              }}>
                Fast Shipping
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                Quick and reliable shipping to your doorstep. Free shipping on orders 
                over $50.
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '2rem'
            }}>
              <div style={{
                fontSize: '3rem',
                marginBottom: '1rem'
              }}>
                💝
              </div>
              <h3 style={{
                fontSize: '1.3rem',
                marginBottom: '1rem',
                color: '#2c5530'
              }}>
                Customer Support
              </h3>
              <p style={{
                color: '#666',
                lineHeight: '1.6'
              }}>
                Our dedicated customer support team is here to help you with any 
                questions or concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#2c5530',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '1rem'
          }}>
            Stay Updated
          </h2>
          <p style={{
            fontSize: '1.1rem',
            marginBottom: '2rem',
            opacity: 0.9
          }}>
            Subscribe to our newsletter for the latest products and Islamic content.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '1rem',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <button className="btn btn-secondary" style={{
              padding: '1rem 2rem',
              whiteSpace: 'nowrap'
            }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
