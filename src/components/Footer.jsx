import React from 'react';

const Footer = ({ navigate }) => {
  return (
    <footer className="footer-modern">
      <div className="footer-top">
        <div className="footer-info">
          <h2>SURENDER CHAUHAN</h2>
          <span style={{color: 'var(--royal-gold)', display:'block', marginBottom:'20px'}}>Advocate & Legal Strategist</span>
          <p style={{maxWidth:'400px', marginBottom:'30px'}}>
            Strategic representation in corporate, civil, and high-stakes litigation matters.
            Practicing at Supreme Court of India & Delhi High Court.
          </p>
          <div>
            <div className="contact-row"><span style={{color:'var(--royal-gold)'}}>📍</span><span>B-5, Bawa Block, Tis Hazari Courts, Delhi</span></div>
            <div className="contact-row"><span style={{color:'var(--royal-gold)'}}>📞</span><span>+91 9810087416</span></div>
            <div className="contact-row"><span style={{color:'var(--royal-gold)'}}>✉️</span><span>eminentlawfirm@gmail.com</span></div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <button className="btn-gold" onClick={() => navigate('contact')} style={{ marginBottom: '30px', textDecoration: 'none', color: 'white' }}>Request Consultation ›</button>
          <h4 style={{ color: 'white', marginBottom: '15px' }}>Connect With Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon">in</a>
            <a href="#" className="social-icon">𝕏</a>
            <a href="#" className="social-icon">f</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Surender Chauhan, Advocate. All Rights Reserved.</p>
        <div style={{ marginTop: '10px' }}>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('privacy'); }} style={{ margin: '0 10px', cursor: 'pointer', color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</a> | 
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('terms'); }} style={{ margin: '0 10px', cursor: 'pointer', color: '#94a3b8', textDecoration: 'none' }}>Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;