import React from 'react';

const Terms = ({ navigate }) => {
  return (
    <div className="container" style={{ padding: '80px 8%', minHeight: '80vh', background: '#fff' }}>
      <h1 className="section-title">Terms of Service</h1>
      <div style={{ lineHeight: '1.8', color: '#333', marginTop: '30px' }}>
        <p style={{ marginBottom: '20px' }}>These Terms of Service ("Terms") govern your use of the website and legal services provided by Surender Chauhan, Advocate-on-Record.</p>
        
        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>1. Use of Website</h3>
        <p>You agree to use this website only for lawful purposes.</p>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>2. No Legal Advice</h3>
        <p>The information provided on this website is for general informational purposes only and does not constitute legal advice.</p>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>3. Limitation of Liability</h3>
        <p>Surender Chauhan shall not be liable for any direct, indirect, incidental, or consequential damages.</p>
        
        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>4. Governing Law</h3>
        <p>These Terms shall be governed by and construed in accordance with the laws of India.</p>

        <h3 style={{ color: 'var(--primary-blue)', marginTop: '25px', marginBottom: '10px' }}>5. Contact</h3>
        <p>Email: <a href="mailto:eminentlawfirm@gmail.com" style={{ color: 'var(--royal-gold)', fontWeight: 'bold' }}>eminentlawfirm@gmail.com</a></p>
      </div>
      <button className="btn-gold" onClick={() => navigate('home')} style={{ marginTop: '30px' }}>← Back to Home</button>
    </div>
  );
};

export default Terms;