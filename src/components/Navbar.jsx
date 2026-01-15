import React from 'react';

// Props mein 'navigate' function receive kiya
const Navbar = ({ navigate }) => {
  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      padding: '15px 8%', background: 'white', borderBottom: '3px solid var(--royal-gold)',
      position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('home')}>
        <img src="https://cdn-icons-png.flaticon.com/512/924/924953.png" alt="Scale" style={{ height: '40px' }} />
        <div>
          <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary-blue)', lineHeight: 1 }}>SURENDER CHAUHAN</h2>
          <span style={{ fontSize: '0.8rem', color: '#666', letterSpacing: '1px' }}>ADVOCATE</span>
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        {/* preventDefault page reload rokta hai */}
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('home'); }} style={{ textDecoration: 'none', color: '#333', fontWeight: '600' }}>Home</a>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('contact'); }} style={{ textDecoration: 'none', color: '#333', fontWeight: '600' }}>Contact</a>
        <button className="btn-gold" onClick={() => navigate('contact')} style={{ padding: '8px 20px', fontSize: '0.8rem' }}>Book Consultation</button>
      </div>
    </nav>
  );
};

export default Navbar;