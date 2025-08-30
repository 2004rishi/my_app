import React from 'react';

const ExpertPanelBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Expert Panel</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Access invaluable insights from our network of industry experts and thought
            leaders to make informed business decisions.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Expert Network</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Industry Veterans</li>
            <li>Technology Specialists</li>
            <li>Market Analysts</li>
            <li>Business Strategists</li>
            <li>Domain Experts</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Consultation Services</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our expert panel provides consultations on strategic decisions, market entry,
            technology adoption, and business optimization.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Industry Coverage</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Technology and Software</li>
            <li>Financial Services</li>
            <li>Healthcare and Life Sciences</li>
            <li>Manufacturing and Industry</li>
            <li>Retail and Consumer Goods</li>
          </ul>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Benefits</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Expert industry insights
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Strategic guidance
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Reduced decision risks
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Competitive advantage
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertPanelBlog;
