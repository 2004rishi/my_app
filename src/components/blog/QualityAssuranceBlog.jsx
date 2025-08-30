import React from 'react';

const QualityAssuranceBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Quality Assurance</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Quality Assurance is at the heart of everything we do at Code It. Our comprehensive 
            QA process ensures that every product we deliver meets the highest standards of 
            quality and reliability.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Testing Methodologies</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We employ a combination of manual and automated testing strategies to ensure 
            comprehensive coverage and catch potential issues early in development.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Types of Testing</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Unit Testing for individual components</li>
            <li>Integration Testing for system interactions</li>
            <li>End-to-End Testing for complete workflows</li>
            <li>Performance Testing for optimization</li>
            <li>Security Testing for vulnerabilities</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Automated QA</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our automated testing suite runs continuously, ensuring that new changes don't 
            introduce regressions and maintaining consistent quality throughout development.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Manual Testing</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our experienced QA engineers perform thorough manual testing to catch issues that 
            automated tests might miss, especially in user experience and interface design.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Our Quality Standards</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Comprehensive test coverage
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Regular security audits
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Performance optimization
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Accessibility compliance
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityAssuranceBlog;
