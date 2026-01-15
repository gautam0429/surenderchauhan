import React from 'react';

const Privacy = ({ navigate }) => {
  return (
    <div className="container" style={{ padding: '80px 8%', minHeight: '80vh', background: '#fff' }}>
      <h1 className="section-title">Privacy Policy</h1>
      <div style={{ lineHeight: '1.8', color: '#333', marginTop: '30px' }}>
        <p style={{ marginBottom: '20px' }}>This Privacy Policy outlines how Surender Chauhan, Advocate-on-Record and Accredited Mediator at the Supreme Court of India ("we", "us", or "our"), collects, uses, protects, and discloses your personal information.</p>
        
        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>1. Information We Collect</h3>
        <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '15px' }}>
          <li><strong>Personal Information:</strong> Name, contact details, and any information you provide.</li>
          <li><strong>Usage Data:</strong> Information about how you use our website.</li>
        </ul>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>2. How We Use Your Information</h3>
        <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '15px' }}>
          <li>To respond to your inquiries and provide legal services.</li>
          <li>To improve our website and services.</li>
        </ul>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>3. Data Security</h3>
        <p>We implement appropriate technical and organizational measures to protect your personal information.</p>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>4. Contact</h3>
        <p>Email: <a href="mailto:eminentlawfirm@gmail.com" style={{ color: 'var(--royal-gold)', fontWeight: 'bold' }}>eminentlawfirm@gmail.com</a></p>
      </div>
      <button className="btn-gold" onClick={() => navigate('home')} style={{ marginTop: '30px' }}>← Back to Home</button>
    </div>
  );
};

export default Privacy;