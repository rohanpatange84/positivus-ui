import React from 'react';
import SectionTitle from '../UI/SectionTitle';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="mb-12">
          <SectionTitle>Testimonials</SectionTitle>
          <p className="text-lg text-gray-600 max-w-2xl mt-4">
            Hear from our satisfied clients: Read our testimonials on our 
            Digital Marketing Services page.
          </p>
        </div>

        <div className="bg-positivus-dark text-white rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-6">⭐⭐⭐⭐⭐</div>
            <blockquote className="text-xl md:text-2xl font-medium italic mb-6">
              "Positivus transformed our online presence. Their strategic approach 
              to digital marketing helped us double our leads in just 3 months."
            </blockquote>
            <div>
              <p className="text-positivus-green font-semibold">Sarah Johnson</p>
              <p className="text-gray-400">CEO, TechStart</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;