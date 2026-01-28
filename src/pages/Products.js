import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { FaSearch, FaFilter, FaSortAmountDown } from 'react-icons/fa';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = products;
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });
    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category === 'All' ? '' : category);
  };

  return (
    <div className="products-page islamic-pattern">
      <style>{`
        .products-page { padding: 120px 0; }
        .page-header { text-align: center; margin-bottom: 60px; }
        .page-header h1 { font-size: 3.5rem; color: var(--primary); margin-bottom: 15px; }
        
        .filter-bar {
          background: white;
          padding: 24px;
          border-radius: var(--radius);
          box-shadow: var(--shadow-md);
          display: flex;
          gap: 20px;
          margin-bottom: 40px;
          align-items: center;
          flex-wrap: wrap;
        }
        .search-box {
          flex: 1;
          position: relative;
          min-width: 300px;
        }
        .search-box input {
          width: 100%;
          padding: 14px 20px 14px 45px;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.1);
          font-size: 1rem;
          outline: none;
          transition: var(--transition);
        }
        .search-box input:focus { border-color: var(--primary); box-shadow: 0 0 0 4px rgba(44, 85, 48, 0.05); }
        .search-box i { position: absolute; left: 18px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }

        .filter-select {
          padding: 14px 20px;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.1);
          background: white;
          font-weight: 600;
          color: var(--text-main);
          cursor: pointer;
          outline: none;
          min-width: 180px;
        }

        .category-bubbles {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 50px;
          flex-wrap: wrap;
        }
        .bubble {
          padding: 10px 24px;
          border-radius: 50px;
          border: 1px solid rgba(44, 85, 48, 0.1);
          background: white;
          color: var(--primary);
          cursor: pointer;
          transition: var(--transition);
          font-weight: 500;
        }
        .bubble.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 12px rgba(44, 85, 48, 0.2);
        }
        .bubble:hover:not(.active) { background: rgba(44, 85, 48, 0.05); }

        .empty-state {
          text-align: center;
          padding: 100px 0;
          background: white;
          border-radius: var(--radius);
          box-shadow: var(--shadow-sm);
        }
        @media (max-width: 768px) {
          .page-header h1 { font-size: 2.5rem; }
          .filter-bar { flex-direction: column; }
          .search-box { min-width: 100%; }
          .filter-select { width: 100%; }
        }
      `}</style>

      <div className="container">
        <div className="page-header">
          <h1 className="premium-font">Holy Collections</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Curated essentials for a spiritually enriched life</p>
        </div>

        <div className="filter-bar">
          <div className="search-box">
            <i style={{ position: 'absolute', left: '18px', top: '18px' }}><FaSearch /></i>
            <input
              type="text"
              placeholder="Search for treasures..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select className="filter-select" value={selectedCategory} onChange={(e) => handleCategoryChange(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>

          <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="name">Alphabetical</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-4" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🕋</div>
            <h3 className="premium-font">No match found</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Try exploring other spiritual treasures</p>
            <button className="btn btn-primary" onClick={() => { setSearchTerm(''); setSelectedCategory(''); }}>Browse All</button>
          </div>
        )}

        <div className="category-bubbles">
          <button className={`bubble ${selectedCategory === '' ? 'active' : ''}`} onClick={() => setSelectedCategory('')}>All</button>
          {categories.map(c => (
            <button
              key={c.id}
              className={`bubble ${selectedCategory === c.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(c.name)}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
