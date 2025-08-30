// src/pages/ServicesPage.jsx
import React from 'react';
import ServicesSection from './ServicesSection';

const ServicesPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            Our Services
          </h1>
          <p className="text-xl text-[rgb(var(--color-text-secondary))] max-w-3xl mx-auto">
            Transform your ideas into large-scale businesses with our comprehensive tech infrastructure and growth strategy services.
          </p>
        </div>
      </div>
      <ServicesSection />
    </div>
  );
};

export default ServicesPage;


