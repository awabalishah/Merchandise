import React from 'react';

const TermsConditions = () => {
  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container">
        <h1 style={{
          fontSize: '2.5rem',
          color: '#2c5530',
          marginBottom: '2rem'
        }}>
          Terms and Conditions
        </h1>

        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <section className="mb-4">
            <h2 style={{ color: '#2c5530', marginBottom: '1rem' }}>Welcome to Barakah</h2>
            <p>These terms and conditions outline the rules and regulations for the use of Barakah's Website and services.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>1. Agreement to Terms</h3>
            <p>By accessing our website and making purchases, you agree to be bound by these Terms and Conditions and agree that you are responsible for compliance with any applicable local laws.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>2. Product Information</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                • We strive to display accurate product information
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • Colors may vary slightly due to display settings
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • We reserve the right to modify product specifications
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>3. Pricing and Payment</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                • All prices are in USD unless otherwise stated
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • Prices are subject to change without notice
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • We accept major credit cards and secure payment methods
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>4. Shipping and Delivery</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                • Delivery times are estimates only
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • Shipping costs are calculated at checkout
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                • International orders may be subject to customs duties
              </li>
            </ul>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>5. Account Responsibilities</h3>
            <p>You are responsible for maintaining the confidentiality of your account and password. Please notify us immediately of any unauthorized use.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>6. Intellectual Property</h3>
            <p>All content on this website is the property of Barakah and is protected by copyright laws.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>7. Product Usage</h3>
            <p>Our products are intended to be used with respect to Islamic principles and traditions. Users are responsible for proper usage.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>8. Limitation of Liability</h3>
            <p>Barakah shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our products or services.</p>
          </section>

          <section className="mb-4">
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>9. Changes to Terms</h3>
            <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website.</p>
          </section>

          <section>
            <h3 style={{ color: '#2c5530', marginBottom: '1rem' }}>Contact Information</h3>
            <p>For any questions regarding these terms, please contact us:</p>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
              <li>Email: legal@barakah.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Islamic Street, Muslim City, MC 12345</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
