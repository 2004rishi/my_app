import React from 'react';

const AwardsBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Awards & Recognition</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Code It's commitment to excellence has been recognized by industry leaders and organizations. 
            Here are some of our notable achievements and accolades.
          </p>

          {/* Recent Awards */}
          <div className="space-y-8 mb-12">
            <div className="bg-gray-800 rounded-lg p-8 border-l-4 border-cyan-400">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">
                  Best Tech Innovation Award
                </h2>
                <span className="text-cyan-400">2025</span>
              </div>
              <p className="text-gray-300 mb-4">
                Awarded for our groundbreaking AI-powered development platform that revolutionized 
                the way companies approach software development.
              </p>
              <div className="flex items-center text-sm text-gray-400">
                <span>Presented by Tech Innovation Summit</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-8 border-l-4 border-cyan-400">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">
                  Excellence in Digital Transformation
                </h2>
                <span className="text-cyan-400">2024</span>
              </div>
              <p className="text-gray-300 mb-4">
                Recognized for successfully transforming over 100 businesses through innovative 
                digital solutions and strategies.
              </p>
              <div className="flex items-center text-sm text-gray-400">
                <span>Presented by Digital Business Awards</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-8 border-l-4 border-cyan-400">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">
                  Top Cloud Solutions Provider
                </h2>
                <span className="text-cyan-400">2024</span>
              </div>
              <p className="text-gray-300 mb-4">
                Ranked #1 in cloud solution implementation and innovation among tech companies.
              </p>
              <div className="flex items-center text-sm text-gray-400">
                <span>Presented by Cloud Computing Magazine</span>
              </div>
            </div>
          </div>

          {/* Industry Recognition */}
          <h2 className="text-2xl font-bold text-white mt-12 mb-6">Industry Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Certifications</h3>
              <ul className="text-gray-300 space-y-2">
                <li>ISO 27001 Certified</li>
                <li>AWS Advanced Consulting Partner</li>
                <li>Microsoft Gold Partner</li>
                <li>Google Cloud Premier Partner</li>
              </ul>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Rankings</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Top 10 Tech Innovators 2025</li>
                <li>Leading Digital Transformation Company</li>
                <li>Best Workplace in Tech 2024</li>
                <li>Fastest Growing Tech Company</li>
              </ul>
            </div>
          </div>

          {/* Media Coverage */}
          <h2 className="text-2xl font-bold text-white mt-12 mb-6">Media Coverage</h2>
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-cyan-400 font-semibold">TechCrunch</span>
                <span className="text-gray-400 text-sm">June 2025</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                "Code It Revolutionizes Software Development with AI"
              </h3>
              <p className="text-gray-300">
                Featured article discussing our innovative approach to AI-powered development.
              </p>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-cyan-400 font-semibold">Forbes</span>
                <span className="text-gray-400 text-sm">May 2025</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                "The Future of Tech: Code It's Vision"
              </h3>
              <p className="text-gray-300">
                In-depth coverage of our company's impact on the tech industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardsBlog;
