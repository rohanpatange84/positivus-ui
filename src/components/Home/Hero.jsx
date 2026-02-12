import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Navigating the digital landscape for success
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our digital marketing agency helps businesses grow and succeed online 
              through a range of services including SEO, PPC, social media marketing, 
              and content creation.
            </p>
            <button className="btn-primary flex items-center gap-2 group">
              Book a consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-positivus-green/20 to-positivus-dark/5 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">📈</div>
                  <p className="text-positivus-dark font-medium">Digital Growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;