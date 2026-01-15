import React from 'react';

const Home = ({ navigate }) => {
  const practiceAreas = [
    { title: "Criminal Defense", icon: "⚖️" },
    { title: "Bail & Anticipatory Bail", icon: "🔓" },
    { title: "NDPS & Economic Offences", icon: "💰" },
    { title: "Matrimonial & Family Law", icon: "👨‍👩‍👧" },
    { title: "Civil & Property Disputes", icon: "🏠" },
    { title: "Writs & Constitutional Law", icon: "📜" },
    { title: "Corporate Litigation", icon: "🏢" },
    { title: "Cheque Bounce & Fraud", icon: "📝" }
  ];

  const insights = [
    { type: "Video", title: "Restoring the Glory of DBA", date: "Interview | YMO News", image: "https://img.youtube.com/vi/vbu0K18sS-Q/hqdefault.jpg", link: "https://youtu.be/vbu0K18sS-Q?si=lmUZ5F7ov6xg7yFO" },
    { type: "Debate", title: "Times Now Debate: SSR Probe", date: "Panelist | India Upfront", image: "https://img.youtube.com/vi/gjrIQZDXXCs/hqdefault.jpg", link: "https://youtu.be/gjrIQZDXXCs?si=jrOUJ2ZbrwzpkqKF" },
    { type: "Debate", title: "Analysis: Drug Messages Probe", date: "Panelist | Newshour", image: "https://img.youtube.com/vi/iavAaQVNFEU/hqdefault.jpg", link: "https://youtu.be/iavAaQVNFEU?si=A1aYYua_sXZ6KsQy" },
    { type: "Debate", title: "Interrogation Analysis", date: "Panelist | Times Now", image: "https://img.youtube.com/vi/3M4l0DbiJkE/hqdefault.jpg", link: "https://youtu.be/3M4l0DbiJkE?si=0CO17rhuBi4ZAYsP" },
    { type: "Social", title: "Legal Insights on Twitter", date: "Twitter @SurenderChauhan", image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg", link: "https://x.com/i/status/1263143488121495553" },
    { type: "Social", title: "Recent Judgments", date: "Twitter @SurenderChauhan", image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg", link: "https://x.com/i/status/1247210741725200384" }
  ];

  return (
    <>
      <section className="hero-section" style={{ background: 'linear-gradient(to right, #ffffff 50%, #f0f8ff 50%)', minHeight: '90vh', display: 'flex', alignItems: 'center', padding: '50px 8%', position: 'relative' }}>
        <div style={{ flex: 1, paddingRight: '50px' }}>
          <h4 style={{ color: 'var(--royal-gold)', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700 }}>Supreme Court of India & Delhi High Court</h4>
          <h1 style={{ fontSize: '3.8rem', margin: '15px 0', lineHeight: '1.1', color: 'var(--primary-blue)' }}>Surender Chauhan, <br/> Advocate</h1>
          <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px', fontStyle: 'italic', borderLeft: '4px solid var(--royal-gold)', paddingLeft: '15px' }}>"Strategic Legal Solutions. Relentless Courtroom Representation."</p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button className="btn-gold" onClick={() => navigate('contact')}>Book Consultation</button>
            <button className="btn-whatsapp" onClick={() => navigate('contact')}>WhatsApp Now</button>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', width: '380px', height: '380px', background: 'rgba(197, 160, 89, 0.15)', borderRadius: '50%', top: '40px', zIndex: '0' }}></div>
          <img src="/user-photo.png" alt="Advocate" style={{ width: '85%', borderRadius: '10px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', zIndex: '1', position: 'relative' }} onError={(e) => {e.target.src = 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop'}} />
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item text-center"><h3>15+</h3><p>Years of Experience</p></div>
        <div className="stat-item text-center"><h3>1,000+</h3><p>Matters Handled</p></div>
        <div className="stat-item text-center"><h3>Criminal, Civil</h3><p>& Constitutional Practice</p></div>
        <div className="stat-item text-center"><h3>Supreme Court</h3><p>& High Court Litigator</p></div>
      </div>

      <section style={{ padding: '80px 8%', textAlign: 'center', background: '#fff' }}>
        <p style={{ fontSize: '1.25rem', lineHeight: '1.8', maxWidth: '900px', margin: '0 auto', color: '#333' }}>Advocate <strong>Surender Chauhan</strong> is a seasoned legal professional practicing before the <strong>Supreme Court of India</strong> and <strong>Delhi High Court</strong>.</p>
      </section>

      <section style={{ padding: '80px 8%', background: 'var(--sky-blue-light)' }}>
        <div className="text-center"><h2 className="section-title">Key Practice Areas</h2><p>Dedicated to providing skilled legal counsel across diverse fields.</p></div>
        <div className="practice-grid">
          {practiceAreas.map((area, index) => (
            <div key={index} className="insight-card" style={{ padding: '30px', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{area.icon}</div>
              <h4 style={{ marginBottom: '15px' }}>{area.title}</h4>
              <button onClick={() => navigate('contact')} style={{ background:'transparent', border:'none', color: 'var(--royal-gold)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', cursor:'pointer' }}>View Details</button>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 8%', background: '#fff' }}>
        <div className="text-center"><h2 className="section-title">Insights & Media</h2><p>Latest interviews, debates, and legal publications.</p></div>
        <div className="insights-grid">
          {insights.map((item, index) => (
            <div key={index} className="insight-card">
              <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
                <div className="insight-thumb"><img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{item.type === "Video" || item.type === "Debate" ? <span className="play-icon">▶</span> : null}</div>
              </a>
              <div className="insight-content"><span style={{fontSize:'0.8rem', color:'#888'}}>{item.date}</span><h3 style={{fontSize:'1.1rem', margin:'10px 0'}}>{item.title}</h3><a href={item.link} target="_blank" rel="noopener noreferrer" style={{color:'var(--royal-gold)', textDecoration:'none', fontWeight:'bold'}}>Watch Video →</a></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;