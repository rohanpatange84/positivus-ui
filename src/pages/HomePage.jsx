import React from 'react';
import Hero from '../components/Home/Hero';
import Services from '../components/Home/Services';
import Process from '../components/Home/Process';
import Testimonials from '../components/Home/Testimonials';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Testimonials />
    </>
  );
};

export default HomePage;