// src/pages/HomePage.jsx
<<<<<<< HEAD

import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import WhyUsSection from './WhyUsSection';
import ImpactSection from './ImpactSection';
import FAQSection from './FAQSection'; 
import ContactSection from './ContactSection';
import AboutUsSection from './AboutUs';
// Loader is no longer managed here

const HomePage = ({ onHeroVideoReady }) => { // Accept prop from App.jsx
  
  return (
    // The opacity transition will be managed by App.jsx
    <div className="min-h-screen"> {/* bg-hero-pattern might be redundant if video covers all */}
      <HeroSection onSplineReady={onHeroVideoReady} /> {/* Pass callback down */}
      <ServicesSection />
      <WhyUsSection />
      <AboutUsSection/>
      <ImpactSection />
      <FAQSection />
      <ContactSection />
=======
import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from './HeroSection';
import CompanyStats from '../components/home/CompanyStats';
import ServicesOverview from '../components/home/ServicesOverview';

const HomePage = ({ onHeroVideoReady }) => {
  return (
    <div className="min-h-screen">
      <HeroSection onSplineReady={onHeroVideoReady} />
      <CompanyStats />
      <ServicesOverview />
      
      {/* Quick overview section */}
      <section className="py-20 bg-[rgb(var(--color-surface))/0.1]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[rgb(var(--color-text-main))] mb-8">
            Welcome to Altix Codeit
          </h2>
          <p className="text-xl text-[rgb(var(--color-text-secondary))] mb-12 max-w-4xl mx-auto">
            We help budding entrepreneurs transform ideas into large-scale businesses. From tech infrastructure to growth strategy, 
            we provide comprehensive solutions to bring your vision to life.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-[rgb(var(--color-surface))/0.5] p-6 rounded-xl border border-[rgb(var(--color-text-main))/0.1]">
              <h3 className="text-xl font-semibold text-[rgb(var(--color-text-main))] mb-3">Our Services</h3>
              <p className="text-[rgb(var(--color-text-secondary))] mb-4">
                Comprehensive tech infrastructure and development services
              </p>
              <Link 
                to="/services" 
                className="inline-block bg-[rgb(var(--color-primary))] text-white px-6 py-2 rounded-lg hover:bg-[rgb(var(--color-primary))/0.8] transition-colors"
              >
                Learn More
              </Link>
            </div>
            
            <div className="bg-[rgb(var(--color-surface))/0.5] p-6 rounded-xl border border-[rgb(var(--color-text-main))/0.1]">
              <h3 className="text-xl font-semibold text-[rgb(var(--color-text-main))] mb-3">About Us</h3>
              <p className="text-[rgb(var(--color-text-secondary))] mb-4">
                Learn about our mission and how we work
              </p>
              <Link 
                to="/about" 
                className="inline-block bg-[rgb(var(--color-primary))] text-white px-6 py-2 rounded-lg hover:bg-[rgb(var(--color-primary))/0.8] transition-colors"
              >
                Learn More
              </Link>
            </div>
            
            <div className="bg-[rgb(var(--color-surface))/0.5] p-6 rounded-xl border border-[rgb(var(--color-text-main))/0.1]">
              <h3 className="text-xl font-semibold text-[rgb(var(--color-text-main))] mb-3">Get Started</h3>
              <p className="text-[rgb(var(--color-text-secondary))] mb-4">
                Ready to discuss your project? Let's talk!
              </p>
              <Link 
                to="/contact" 
                className="inline-block bg-[rgb(var(--color-primary))] text-white px-6 py-2 rounded-lg hover:bg-[rgb(var(--color-primary))/0.8] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
>>>>>>> a9c310c (added new file)
    </div>
  );
};

export default HomePage;