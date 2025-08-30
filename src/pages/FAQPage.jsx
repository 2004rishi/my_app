// src/pages/FAQPage.jsx
import React from 'react';
import FAQSection from './FAQSection';

const FAQPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-[rgb(var(--color-text-secondary))] max-w-3xl mx-auto">
            Find answers to common questions about our services and processes.
          </p>
        </div>
      </div>
      <FAQSection />
    </div>
  );
};

export default FAQPage;
