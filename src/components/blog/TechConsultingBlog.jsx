import React from 'react';

const TechConsultingBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Tech Consulting</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our technology consulting services help businesses leverage the latest technologies
            to drive innovation, efficiency, and growth.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Consulting Services</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Digital Transformation</li>
            <li>Cloud Strategy and Migration</li>
            <li>Technology Stack Optimization</li>
            <li>Custom Software Development</li>
            <li>IT Infrastructure Planning</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Process</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We follow a systematic approach to understand your business needs and deliver
            tailored technology solutions that drive results.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Industry Expertise</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our consultants bring deep industry knowledge and technical expertise to help
            you navigate the complex technology landscape.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Benefits</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Improved operational efficiency
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Reduced technology costs
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Enhanced digital capabilities
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Future-ready infrastructure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechConsultingBlog;
