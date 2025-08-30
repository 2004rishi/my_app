// src/components/Footer.jsx
import React, { useState } from "react";
// Import your modal content components
import PrivacyPolicy from "../common/PrivacyPolicy";
import TermsAndConditions from "../common/TermsAndConditions";
import RefundPolicy from "../common/RefundPolicies";

const Footer = () => {
  const [openModal, setOpenModal] = useState(null);

  const modalComponents = {
    privacy: PrivacyPolicy,
    terms: TermsAndConditions,
    refund: RefundPolicy,
  };

  const Modal = ({ type, onClose }) => {
    const Component = modalComponents[type];
    if (!Component) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
        <div className="relative w-full h-full flex items-center justify-center">
          <button
            className="absolute top-4 right-4 text-white text-2xl"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
          <div className="bg-surface w-full h-full mx-auto p-8 rounded-lg overflow-auto hide-scrollbar">
            <Component />
          </div>
        </div>
      </div>
    );
  };

  return (
<<<<<<< HEAD
    <footer className="bg-[rgb(var(--color-surface))] py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-[rgb(var(--color-text-secondary))] text-sm order-3 md:order-1 mt-4 md:mt-0">
          © {new Date().getFullYear()} Altix Codeit. All rights reserved.
        </p>

        {/* Navigation Links */}
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 order-1 md:order-2">
          <button
            className="text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-primary))] text-sm transition-colors duration-200"
            onClick={() => setOpenModal("privacy")}
          >
            Privacy Policy
          </button>
          <button
            className="text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-primary))] text-sm transition-colors duration-200"
            onClick={() => setOpenModal("terms")}
          >
            Terms & Conditions
          </button>
          <button
            className="text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-primary))] text-sm transition-colors duration-200"
            onClick={() => setOpenModal("refund")}
          >
            Refund Policy
          </button>
        </div>

        <p className="text-[rgb(var(--color-primary))] text-xs mt-4 md:mt-0 order-2 md:order-3">
          {" "}
          {/* Changed to --color-primary */}
          Empowering Entrepreneurs to Build and Scale.
        </p>
=======
    <footer className="bg-[#111827] text-gray-300 pt-12 pb-6 px-4 md:px-16 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          {/* About Ken Research */}
          <div>
            <h4 className="font-semibold mb-3 text-xs tracking-widest text-gray-200">ABOUT CODE IT</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="/services" className="hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-cyan-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
          {/* How We Work */}
          <div>
            <h4 className="font-semibold mb-3 text-xs tracking-widest text-gray-200">HOW WE WORK</h4>
            <ul className="space-y-2">
              <li><a href="/blog/process" className="hover:text-cyan-400 transition-colors">Our Process</a></li>
              <li><a href="/blog/methodology" className="hover:text-cyan-400 transition-colors">Agile Methodology</a></li>
              <li><a href="/blog/technologies" className="hover:text-cyan-400 transition-colors">Technologies</a></li>
              <li><a href="/blog/quality-assurance" className="hover:text-cyan-400 transition-colors">Quality Assurance</a></li>
              <li><a href="/blog/delivery" className="hover:text-cyan-400 transition-colors">Delivery Model</a></li>
              <li><a href="/blog/support" className="hover:text-cyan-400 transition-colors">24/7 Support</a></li>
            </ul>
          </div>
          {/* About Us */}
          <div>
            <h4 className="font-semibold mb-3 text-xs tracking-widest text-gray-200">ABOUT US</h4>
            <ul className="space-y-2">
              <li><a href="/blog/our-company" className="hover:text-cyan-400 transition-colors">Our Company</a></li>
              <li><a href="/blog/our-team" className="hover:text-cyan-400 transition-colors">Our Team</a></li>
              <li><a href="/blog/careers" className="hover:text-cyan-400 transition-colors">Careers</a></li>
              <li><a href="/blog" className="hover:text-cyan-400 transition-colors">Blog</a></li>
              <li><a href="/blog/client-stories" className="hover:text-cyan-400 transition-colors">Client Stories</a></li>
              <li><a href="/blog/awards" className="hover:text-cyan-400 transition-colors">Awards & Recognition</a></li>
            </ul>
          </div>
          {/* Services */}
          <div>
            <h4 className="font-semibold mb-3 text-xs tracking-widest">OUR SERVICES</h4>
            <ul className="space-y-2">
              <li><a href="/services#web-development" className="hover:text-white transition-colors">Web Development</a></li>
              <li><a href="/services#mobile-development" className="hover:text-white transition-colors">Mobile Development</a></li>
              <li><a href="/services#ui-ux-design" className="hover:text-white transition-colors">UI/UX Design</a></li>
              <li><a href="/services#cloud-solutions" className="hover:text-white transition-colors">Cloud Solutions</a></li>
              <li><a href="/services#consulting" className="hover:text-white transition-colors">IT Consulting</a></li>
            </ul>
          </div>
        </div>
        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 mb-8 text-xs">
          <div>
            <h5 className="font-semibold mb-2 text-xs">HEADQUARTERS</h5>
            <p>123 Tech Plaza, Silicon Valley, CA 94025, United States</p>
          </div>
          <div>
            <h5 className="font-semibold mb-2 text-xs">EUROPE OFFICE</h5>
            <p>456 Innovation Street, London, UK EC1A 1BB</p>
          </div>
        </div>
        {/* Large Ken and Contact */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="text-[8vw] md:text-[6vw] font-light text-cyan-400 leading-none select-none">Code it</div>
          <div className="mt-6 md:mt-0 flex flex-col items-start md:items-end space-y-2">
            <div className="flex items-center space-x-2">
              <span role="img" aria-label="phone">📞</span>
              <span>Contact Us: +1234567890</span>
            </div>
            <div className="flex items-center space-x-2">
              <span role="img" aria-label="email">📧</span>
              <span>contact@codeit.com</span>
            </div>
            <div className="mt-2 text-xs text-[#b0b0b0]">Subscribe to our Newsletter</div>
            <div className="flex mt-1">
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-gray-800 text-white px-4 py-2 rounded-l focus:outline-none focus:ring-1 focus:ring-cyan-400 w-56"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-r flex items-center transition-colors">
                Subscribe
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </button>
            </div>
            <div className="mt-2 text-xs font-semibold">Never Miss out on an update from us</div>
          </div>
        </div>
>>>>>>> a9c310c (added new file)
      </div>
      {openModal && <Modal type={openModal} onClose={() => setOpenModal(null)} />}
    </footer>
  );
};

export default Footer;
