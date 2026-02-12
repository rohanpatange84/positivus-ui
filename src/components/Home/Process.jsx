import React from 'react';
import SectionTitle from '../UI/SectionTitle';

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'Initial meeting to understand your goals and requirements.'
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description: 'In-depth market research and creation of tailored marketing strategy.'
    },
    {
      number: '03',
      title: 'Testimonials',
      description: 'Collect and showcase client feedback to build trust.'
    }
  ];

  return (
    <section id="process" className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="mb-12">
          <SectionTitle>Our Working Process</SectionTitle>
          <p className="text-lg text-gray-600 max-w-2xl mt-4">
            Step-by-Step Guide to Achieving Your Business Goals
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="bg-positivus-gray rounded-3xl p-6 md:p-8 border-b-4 border-positivus-dark 
                         hover:bg-positivus-green transition-colors duration-300 group"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl md:text-4xl font-bold text-positivus-dark">
                  {step.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-positivus-dark/80">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;