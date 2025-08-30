import React from 'react';

const AgileMethodologyBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Agile Methodology</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, we embrace Agile methodology as our core development philosophy. 
            This approach allows us to deliver value quickly and adapt to changing requirements 
            while maintaining high quality standards.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Scrum Framework</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We primarily use Scrum, organizing work into 2-week sprints with daily stand-ups, 
            sprint planning, and retrospectives to ensure continuous improvement.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Iterative Development</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our iterative approach means you see progress frequently and can provide feedback 
            early in the development process, ensuring the final product meets your expectations.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Client Collaboration</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We believe in close collaboration with our clients, making them an integral part 
            of the development process through regular demos and feedback sessions.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Continuous Integration</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our CI/CD pipeline ensures that code is regularly integrated, tested, and deployed, 
            maintaining high quality throughout the development cycle.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Benefits of Our Agile Approach</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Faster time to market
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Flexible adaptation to changes
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Regular delivery of working software
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Transparent development process
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgileMethodologyBlog;
