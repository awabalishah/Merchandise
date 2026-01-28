import React from 'react';

const RefundPolicy = () => {
  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container">
        <h1 style={{
          fontSize: '2.5rem',
          color: '#2c5530',
          marginBottom: '2rem'
        }}>
          Refund Policy
        </h1>

        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <section className="mb-4">
            <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>Return & Refund Policy</h2>
            <p>At Barakah, we want to ensure your complete satisfaction with your purchase. We understand that sometimes a product may not meet your expectations, and we're here to help.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Eligibility for Returns</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#2c5530' }}>✓</span>
                Items must be unused and in original packaging
              </li>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#2c5530' }}>✓</span>
                Return request must be made within 30 days of purchase
              </li>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#2c5530' }}>✓</span>
                Original receipt or proof of purchase required
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Non-Returnable Items</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#f44336' }}>✕</span>
                Religious books and texts
              </li>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#f44336' }}>✕</span>
                Personal items like prayer caps once worn
              </li>
              <li style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#f44336' }}>✕</span>
                Sale or clearance items
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Refund Process</h3>
            <ol style={{ paddingLeft: '1.2rem' }}>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Initiate Return:</strong> Contact our customer service team within 30 days of purchase
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Return Shipping:</strong> Pack items securely in original packaging
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Processing:</strong> Returns are processed within 5-7 business days of receipt
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Refund:</strong> Money will be refunded to original payment method
              </li>
            </ol>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Shipping Costs</h3>
            <p>Return shipping costs are the responsibility of the customer unless the return is due to our error (wrong item shipped, defective product, etc.).</p>
          </section>

          <section>
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Contact Us</h3>
            <p>If you have any questions about our return policy, please contact us:</p>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              <li>Email: returns@barakah.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Hours: Monday-Friday, 9am-5pm EST</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
