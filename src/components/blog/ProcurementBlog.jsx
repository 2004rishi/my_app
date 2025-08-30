import React from 'react';

const ProcurementBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Procurement Research</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our procurement research services help organizations optimize their supply chain
            and maximize cost savings through data-driven procurement strategies.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Procurement Solutions</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Supplier Analysis and Selection</li>
            <li>Cost Optimization Strategies</li>
            <li>Supply Chain Risk Management</li>
            <li>Market Price Intelligence</li>
            <li>Category Management</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Approach</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We combine market intelligence, supplier assessment, and cost analysis to develop
            effective procurement strategies that drive business value.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Cost reduction and savings
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Supply chain optimization
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Risk mitigation
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Improved supplier relationships
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcurementBlog;
