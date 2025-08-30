import React from 'react';

const ClientStoriesBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Client Success Stories</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Discover how Code It has helped businesses transform their digital presence and achieve 
            remarkable results through innovative solutions and expert development.
          </p>

          <div className="space-y-12">
            {/* Success Story 1 */}
            <div className="bg-gray-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                E-commerce Platform Transformation
              </h2>
              <div className="flex items-center text-cyan-400 text-sm mb-4">
                <span className="mr-2">Industry:</span>
                <span className="text-gray-300">Retail</span>
              </div>
              <p className="text-gray-300 mb-6">
                Helped a traditional retailer transition to e-commerce, resulting in a 200% increase 
                in online sales within the first six months.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Challenge</h3>
                  <p className="text-gray-300">
                    Legacy systems, complex inventory management, and need for seamless 
                    omnichannel experience.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Solution</h3>
                  <p className="text-gray-300">
                    Custom e-commerce platform with real-time inventory sync, AI-powered 
                    recommendations, and mobile-first design.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Results</h3>
                  <ul className="text-gray-300 list-disc ml-6">
                    <li>200% increase in online sales</li>
                    <li>50% reduction in inventory management time</li>
                    <li>35% increase in customer satisfaction</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Success Story 2 */}
            <div className="bg-gray-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                FinTech App Development
              </h2>
              <div className="flex items-center text-cyan-400 text-sm mb-4">
                <span className="mr-2">Industry:</span>
                <span className="text-gray-300">Financial Services</span>
              </div>
              <p className="text-gray-300 mb-6">
                Developed a secure and scalable mobile banking solution that processes over 
                1 million transactions daily.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Challenge</h3>
                  <p className="text-gray-300">
                    High security requirements, real-time processing needs, and complex 
                    regulatory compliance.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Solution</h3>
                  <p className="text-gray-300">
                    Blockchain-based transaction system, biometric authentication, and 
                    automated compliance checks.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Results</h3>
                  <ul className="text-gray-300 list-disc ml-6">
                    <li>99.99% uptime</li>
                    <li>300% increase in user base</li>
                    <li>Zero security breaches</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Success Story 3 */}
            <div className="bg-gray-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Healthcare Management System
              </h2>
              <div className="flex items-center text-cyan-400 text-sm mb-4">
                <span className="mr-2">Industry:</span>
                <span className="text-gray-300">Healthcare</span>
              </div>
              <p className="text-gray-300 mb-6">
                Built an integrated healthcare management system that improved patient care 
                and operational efficiency.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Challenge</h3>
                  <p className="text-gray-300">
                    Data privacy compliance, integration with existing systems, and need for 
                    real-time patient monitoring.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Solution</h3>
                  <p className="text-gray-300">
                    HIPAA-compliant cloud platform, IoT integration for patient monitoring, 
                    and AI-powered diagnostics support.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Results</h3>
                  <ul className="text-gray-300 list-disc ml-6">
                    <li>40% reduction in administrative tasks</li>
                    <li>60% faster patient data retrieval</li>
                    <li>25% improvement in patient satisfaction</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientStoriesBlog;
