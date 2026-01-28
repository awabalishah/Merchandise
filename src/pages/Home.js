import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { FaTruck, FaShieldAlt, FaHeadset, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page islamic-pattern">
      <style>{`
        .home-page {
          padding-top: 80px;
        }
        
        /* Hero Section */
        .hero {
          height: 90vh;
          display: flex;
          align-items: center;
          position: relative;
          background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1542810634-71277d95dcbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          color: var(--white);
          margin-top: -80px;
        }
        .hero-content {
          max-width: 800px;
          animation: fadeInUp 1s ease-out;
        }
        .hero h1 {
          font-size: 5rem;
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--white);
          text-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        .hero p {
          font-size: 1.25rem;
          margin-bottom: 40px;
          opacity: 0.9;
          max-width: 600px;
          line-height: 1.8;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Category Grid */
        .category-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .category-card {
          position: relative;
          height: 300px;
          border-radius: var(--radius);
          overflow: hidden;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        .category-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.7));
          z-index: 1;
        }
        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }
        .category-card:hover img {
          transform: scale(1.1);
        }
        .category-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }
        .category-info {
          position: relative;
          z-index: 2;
          text-align: center;
          color: var(--white);
        }
        .category-icon {
          font-size: 3rem;
          margin-bottom: 12px;
          display: block;
        }
        .category-info h3 {
          font-size: 1.5rem;
          margin: 0;
        }

        /* Features */
        .features-section {
          background: var(--white);
          border-radius: 40px;
          margin: 0 40px;
          padding: 80px 0;
        }
        .feature-item {
          text-align: center;
          padding: 30px;
          transition: var(--transition);
        }
        .feature-item:hover {
          transform: translateY(-5px);
        }
        .feature-icon {
          width: 80px;
          height: 80px;
          background: rgba(44, 85, 48, 0.05);
          color: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 24px;
        }
        .feature-item h3 {
          margin-bottom: 15px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
        }
        .feature-item p {
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        /* Newsletter Overlay */
        .newsletter-section {
          background: var(--primary);
          position: relative;
          overflow: hidden;
          padding: 120px 0;
          color: var(--white);
          margin-top: 100px;
        }
        .newsletter-section::before {
          content: '☪';
          position: absolute;
          top: -100px;
          right: -50px;
          font-size: 30rem;
          opacity: 0.05;
          pointer-events: none;
        }
        .newsletter-content {
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }
        .newsletter-form {
          display: flex;
          gap: 12px;
          margin-top: 40px;
        }
        .newsletter-input {
          flex: 1;
          padding: 18px 24px;
          border-radius: var(--radius);
          border: none;
          font-size: 1rem;
          outline: none;
        }

        @media (max-width: 1200px) {
          .category-grid { grid-template-columns: repeat(2, 1fr); }
          .hero h1 { font-size: 3.5rem; }
        }
        @media (max-width: 768px) {
          .category-grid { grid-template-columns: 1fr; }
          .newsletter-form { flex-direction: column; }
          .features-section { margin: 0 20px; }
        }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="premium-font">Divine Beauty for Your Spiritual Abode</h1>
            <p>Experience the finest collection of authentic Islamic merchandise, curated with love and devotion to enhance your daily worship.</p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/products" className="btn btn-primary" style={{ background: 'var(--secondary)', color: 'var(--primary-dark)' }}>
                Explore Collection <FaArrowRight />
              </Link>
              <Link to="/about" className="btn btn-outline" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>
                Our Philosphy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section>
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {categories.map((category, index) => (
              <Link key={category.id} to={`/products?category=${category.name}`} className="category-card">
                <img src={`https://images.unsplash.com/photo-${[
                  '1584281723171-897f1f1d1fb1',
                  '1564182842-763d3012708e',
                  '1585032226651-759b368d7246',
                  '1542810634-71277d95dcbb'
                ][index % 4]}?auto=format&fit=crop&w=600&q=80`} alt={category.name} />
                <div className="category-info">
                  <span className="category-icon">{category.icon}</span>
                  <h3>{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ background: 'rgba(44, 85, 48, 0.02)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div>
              <h2 className="premium-font" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Aura of Barakah</h2>
              <p style={{ color: 'var(--text-muted)' }}>Selection of our most cherished products</p>
            </div>
            <Link to="/products" className="nav-link" style={{ fontWeight: '700' }}>View All Products <FaArrowRight /></Link>
          </div>
          <div className="grid grid-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-item">
              <div className="feature-icon"><FaShieldAlt /></div>
              <h3>Sacred Authenticity</h3>
              <p>Every piece is sourced directly from ethical artisans committed to traditional craftsmanship.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaTruck /></div>
              <h3>Global Blessings</h3>
              <p>Swift, tracked delivery to Muslim communities worldwide, handled with utmost care.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaHeadset /></div>
              <h3>Empathetic Support</h3>
              <p>Our team is here to assist your spiritual journey with personalized care and guidance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2 className="premium-font" style={{ fontSize: '3rem', marginBottom: '20px' }}>Join the Barakah Circle</h2>
            <p>Subscribe to receive spiritual insights, early access to new collections, and exclusive blessings.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" className="newsletter-input" />
              <button className="btn btn-primary" style={{ background: 'var(--secondary)', color: 'var(--primary-dark)' }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
