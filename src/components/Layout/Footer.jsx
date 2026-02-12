import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-positivus-dark text-white mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-positivus-green rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-positivus-dark">P</span>
              </div>
              <span className="text-2xl font-bold text-white">Positivus</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Positivus is a leading provider of digital marketing solutions, 
              helping businesses grow and succeed online.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-positivus-green">Contact Us</h3>
            <div className="space-y-2 text-gray-300">
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>Address: 1234 Main St</p>
              <p>Moontone City, Stardust State 12345</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-positivus-green">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-300 hover:text-positivus-green transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="text-gray-300 hover:text-positivus-green transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-300 hover:text-positivus-green transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-positivus-green transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a href="#privacy" className="hover:text-positivus-green transition-colors mt-4 md:mt-0">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;