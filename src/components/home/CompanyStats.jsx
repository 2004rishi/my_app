import React from 'react';

const CompanyStats = () => {
  return (
    <div className="bg-[#111827] py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Stats Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Code It Can Help<br />You Grow Faster
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            <div className="p-6">
              <div className="text-4xl font-bold text-cyan-400 mb-2">70%</div>
              <p className="text-gray-300">of our clients are Fortune 2000s</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-cyan-400 mb-2">17/20</div>
              <p className="text-gray-300">consulting firms engage with us</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-cyan-400 mb-2">#8</div>
              <p className="text-gray-300">leading government associations served</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-cyan-400 mb-2">70</div>
              <p className="text-gray-300">Client NPS</p>
            </div>
          </div>
        </div>

        {/* Company Logos Marquee */}
        <div className="mt-16">
          <div className="relative overflow-hidden py-12 bg-white rounded-3xl mx-4">
            <div className="flex space-x-24 animate-marquee">
              <img src="/logos/pwc.png" alt="PWC" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/coca-cola.png" alt="Coca Cola" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/cisco.png" alt="Cisco" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/deloitte.png" alt="Deloitte" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/kpmg.png" alt="KPMG" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/roche.png" alt="Roche" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/bcg.png" alt="BCG" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/pwc.png" alt="PWC" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/coca-cola.png" alt="Coca Cola" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/cisco.png" alt="Cisco" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/deloitte.png" alt="Deloitte" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/kpmg.png" alt="KPMG" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/roche.png" alt="Roche" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
              <img src="/logos/bcg.png" alt="BCG" className="h-12 opacity-50 hover:opacity-100 transform hover:scale-110 transition-all duration-500 ease-out" />
            </div>
            
          </div>
          <p className="text-center mt-8 text-gray-300">
            Trusted By 2,000+ Brands & Startups In Over 100 Countries
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyStats;
