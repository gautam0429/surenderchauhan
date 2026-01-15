import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';

function App() {
  // 'home' is the default page
  const [currentPage, setCurrentPage] = useState('home');

  // Function to change page and scroll to top
  const navigate = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {/* Navbar ko navigate function pass kiya taaki wo page change kar sake */}
      <Navbar navigate={navigate} />

      {/* Conditional Rendering: Jo state hogi wahi page dikhega */}
      {currentPage === 'home' && <Home navigate={navigate} />}
      {currentPage === 'contact' && <Contact navigate={navigate} />}
      {currentPage === 'privacy' && <Privacy navigate={navigate} />}
      {currentPage === 'terms' && <Terms navigate={navigate} />}

      {/* Footer is visible on all pages, passing navigate to it too */}
      <Footer navigate={navigate} />
    </>
  );
}

// Footer component ko yahi import kar rahe hain ya alag file se (niche updated file hai)
import Footer from './components/Footer';

export default App;