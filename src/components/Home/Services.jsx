import React from 'react';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '../UI/SectionTitle';
import Card from '../UI/Card';

const Services = () => {
  const services = [
    {
      title: 'Search engine optimization',
      bgColor: 'bg-positivus-gray',
      link: '#',
    },
    {
      title: 'Pay-per-click advertising',
      bgColor: 'bg-positivus-green',
      link: '#',
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container-custom">
        <div className="mb-12">
          <SectionTitle>Services</SectionTitle>
          <p className="text-lg text-gray-600 max-w-2xl mt-4">
            At our digital marketing agency, we offer a range of services to help 
            businesses grow and succeed online. These services include:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className={service.bgColor}>
              <div className="flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>
                <a 
                  href={service.link}
                  className="flex items-center gap-2 text-positivus-dark group mt-auto"
                >
                  Learn more
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;