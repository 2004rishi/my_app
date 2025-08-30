import React from 'react';

const ProcessBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Development Process</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, we follow a systematic and efficient development process that ensures 
            high-quality deliverables and client satisfaction. Our process is designed to be 
            transparent, collaborative, and results-driven.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">1. Discovery & Planning</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We begin with a thorough understanding of your requirements, objectives, and challenges. 
            Our team conducts detailed analysis sessions to create a comprehensive project roadmap.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">2. Design & Architecture</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our architects and designers work together to create detailed technical specifications 
            and user experience designs that align with your business goals.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">3. Development</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Using modern development practices and tools, our team brings the designs to life 
            through clean, efficient, and maintainable code.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">4. Testing & QA</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Rigorous testing procedures ensure that every feature works flawlessly and meets 
            our high-quality standards.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">5. Deployment & Support</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We handle the deployment process with care and provide ongoing support to ensure 
            your solution continues to perform optimally.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Key Benefits of Our Process</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Transparent communication throughout the project
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Regular updates and progress tracking
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Agile adaptation to changing requirements
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Quality assurance at every stage
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessBlog;
