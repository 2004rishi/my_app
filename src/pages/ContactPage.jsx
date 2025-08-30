// src/pages/ContactPage.jsx
import React from 'react';
import ContactSection from './ContactSection';

const ContactPage = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-[rgb(var(--color-text-secondary))] max-w-3xl mx-auto">
            Get in touch with us to discuss your project and how we can help bring your ideas to life.
          </p>
        </div>
      </div>
      <ContactSection />
    </div>
  );
};

export default ContactPage;
