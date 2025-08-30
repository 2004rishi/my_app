import React from 'react';

const MarketResearchBlog = () => {
  const marketGrowthData = {
    labels: ['2021', '2022', '2023', '2024', '2025'],
    datasets: [
      {
        label: 'Market Size (USD Billions)',
        data: [76.4, 82.9, 89.8, 97.2, 105.1],
        borderColor: 'rgb(6, 182, 212)',
        tension: 0.1
      }
    ]
  };

  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Market Research: Your Compass in the Business Landscape</h1>
        
        <div className="prose prose-lg prose-invert">
          {/* Hero Section */}
          <div className="mb-12">
            <img 
              src="/images/market-research-hero.jpg" 
              alt="Market Research Analytics Dashboard" 
              className="w-full rounded-xl mb-6"
            />
            <p className="text-gray-300 text-lg leading-relaxed italic">
              In today's rapidly evolving business landscape, data-driven market research isn't just an advantage—it's a necessity.
            </p>
          </div>

          {/* Introduction */}
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The global market research industry has witnessed unprecedented growth, reaching $76.4 billion in 2021 and projected to hit $105.1 billion by 2025. This surge reflects the increasing recognition of market research as a crucial tool for business success in an increasingly competitive landscape.
          </p>

          {/* Market Growth Chart */}
          <div className="bg-gray-800 rounded-xl p-6 mb-12">
            <h3 className="text-xl font-bold text-white mb-4">Global Market Research Industry Growth</h3>
            <div className="h-80 w-full">
              {/* Chart component would go here */}
              <img 
                src="/images/market-growth-chart.png" 
                alt="Market Research Industry Growth Chart" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Core Services */}
          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Our Comprehensive Research Solutions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Quantitative Research</h3>
              <ul className="space-y-3 text-gray-300">
                <li>• Large-scale surveys</li>
                <li>• Statistical analysis</li>
                <li>• Market sizing</li>
                <li>• Trend forecasting</li>
              </ul>
            </div>
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Qualitative Research</h3>
              <ul className="space-y-3 text-gray-300">
                <li>• Focus groups</li>
                <li>• In-depth interviews</li>
                <li>• Observational studies</li>
                <li>• Consumer behavior analysis</li>
              </ul>
            </div>
          </div>

          {/* Methodology Section */}
          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Our Research Methodology</h2>
          
          <div className="relative mb-12">
            <img 
              src="/images/research-methodology.png" 
              alt="Research Methodology Flow" 
              className="w-full rounded-xl mb-6"
            />
            <p className="text-gray-300 mb-6">
              Our proven 5-step methodology ensures comprehensive insights and actionable recommendations:
            </p>
            <ol className="space-y-4 text-gray-300">
              <li><strong className="text-cyan-400">1. Discovery:</strong> Understanding your business objectives and research needs</li>
              <li><strong className="text-cyan-400">2. Research Design:</strong> Crafting the perfect methodology mix</li>
              <li><strong className="text-cyan-400">3. Data Collection:</strong> Gathering insights through multiple channels</li>
              <li><strong className="text-cyan-400">4. Analysis:</strong> Advanced statistical analysis and pattern recognition</li>
              <li><strong className="text-cyan-400">5. Recommendations:</strong> Actionable insights and strategic guidance</li>
            </ol>
          </div>

          {/* Industry Stats */}
          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Industry Impact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">73%</div>
              <p className="text-gray-300">Higher success rate for data-driven decisions</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">2.7x</div>
              <p className="text-gray-300">More likely to be market leaders</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">85%</div>
              <p className="text-gray-300">ROI on research investment</p>
            </div>
          </div>

          {/* Case Studies */}
          <h2 className="text-3xl font-bold text-white mt-12 mb-6">Success Stories</h2>
          
          <div className="bg-gray-800 rounded-lg p-6 mb-12">
            <h3 className="text-xl font-bold text-white mb-4">Global Tech Giant Market Entry</h3>
            <p className="text-gray-300 mb-4">
              Helped a leading tech company enter emerging markets with our comprehensive market research, 
              resulting in a 45% market share within 18 months.
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Identified optimal market entry points
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Analyzed competitor landscape
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Developed pricing strategy
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="bg-cyan-600 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Make Data-Driven Decisions?</h3>
            <p className="text-white mb-6">
              Let us help you uncover market insights that drive growth and success.
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketResearchBlog;
