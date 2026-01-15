import React from 'react';

const Contact = () => {
  return (
    <>
      <section style={{ padding: '60px 8%', background: 'var(--sky-blue-light)', textAlign: 'center' }}>
        <h4 style={{ color: 'var(--royal-gold)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Get in Touch</h4>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-blue)', marginBottom: '40px' }}>CONTACT US</h1>
        <div className="contact-form-card">
          <form>
            <div className="form-group"><label className="form-label" style={{fontWeight:'bold'}}>Name</label><input type="text" className="form-input" placeholder="Enter your full name" /></div>
            <div className="form-group"><label className="form-label" style={{fontWeight:'bold'}}>Mobile Number</label><input type="tel" className="form-input" placeholder="Enter your mobile number" /></div>
            <div className="form-group"><label className="form-label" style={{fontWeight:'bold'}}>Email Id</label><input type="email" className="form-input" placeholder="Enter your email address" /></div>
            <div className="form-group"><label className="form-label" style={{fontWeight:'bold'}}>Message</label><textarea className="form-input" rows="4" placeholder="Briefly describe your issue"></textarea></div>
            <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '10px' }}>Send Message</button>
          </form>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="info-card-row">
          <div className="info-box"><div className="info-icon-circle">📞</div><div><h3 style={{color:'white'}}>Call Us</h3><p style={{color:'#e0e0e0'}}>+91 9810087416</p></div></div>
          <div className="info-box"><div className="info-icon-circle">✉️</div><div><h3 style={{color:'white'}}>Email Us</h3><p style={{color:'#e0e0e0'}}>eminentlawfirm@gmail.com</p></div></div>
          <div className="info-box"><div className="info-icon-circle">📍</div><div><h3 style={{color:'white'}}>Address</h3><p style={{color:'#e0e0e0'}}>B-5, Bawa Block, District Courts,<br/>Tis Hazari, Delhi - 110 054</p></div></div>
        </div>
      </section>

      <section style={{ height: '400px', width: '100%' }}>
        <iframe title="Map" src="https://maps.google.com/maps?q=Tis%20Hazari%20Court%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
      </section>
    </>
  );
};

export default Contact;