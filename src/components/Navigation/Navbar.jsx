import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ['Home', 'Services', 'Process', 'Testimonials', 'Contact'];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-positivus-dark hover:text-positivus-green transition-colors font-medium"
          >
            {item}
          </a>
        ))}
        <button className="btn-outline text-sm">Book a consultation</button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-positivus-dark"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg p-6 md:hidden border-t">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-positivus-dark hover:text-positivus-green transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="btn-outline w-full">Book a consultation</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;