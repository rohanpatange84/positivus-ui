import React, { useState, useEffect } from 'react';
import Navbar from '../Navigation/Navbar';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-white py-6'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-positivus-green rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-positivus-dark">P</span>
            </div>
            <span className="text-2xl font-bold text-positivus-dark">Positivus</span>
          </div>
          <Navbar />
        </div>
      </div>
    </header>
  );
};

export default Header;