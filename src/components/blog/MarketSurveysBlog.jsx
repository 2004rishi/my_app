import React from 'react';

const MarketSurveysBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Market Surveys</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our market survey services provide deep insights into customer preferences,
            market trends, and competitive landscapes through comprehensive research methods.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Survey Types</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Customer Satisfaction Surveys</li>
            <li>Product Development Research</li>
            <li>Brand Perception Studies</li>
            <li>Market Opportunity Analysis</li>
            <li>Competitive Intelligence Surveys</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Methodology</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We employ both qualitative and quantitative research methods to gather
            comprehensive insights that inform strategic decision-making.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Analysis & Reporting</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our team of experts analyzes survey data using advanced statistical methods
            to provide actionable insights and recommendations.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Custom survey design
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Advanced data analytics
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Real-time reporting
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Actionable insights
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketSurveysBlog;
