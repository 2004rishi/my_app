// src/pages/AboutPage.jsx
import React from 'react';
import AboutUsSection from './AboutUs';
import WhyUsSection from './WhyUsSection';
import HowWeWorkSection from './HowWeWorkSection';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            About Us
          </h1>
          <p className="text-xl text-[rgb(var(--color-text-secondary))] max-w-3xl mx-auto">
            Learn about our mission to help budding entrepreneurs transform ideas into large-scale businesses.
          </p>
        </div>
      </div>
      <AboutUsSection />
      <HowWeWorkSection />
      <WhyUsSection />
    </div>
  );
};

export default AboutPage;

