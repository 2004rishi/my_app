import React from 'react';

const SupportBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">24/7 Support</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, we understand that technical issues don't follow a 9-to-5 schedule. 
            That's why we provide round-the-clock support to ensure your systems run smoothly 
            at all times.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Support Levels</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Basic Support Package</li>
            <li>Premium Support Package</li>
            <li>Enterprise Support Package</li>
            <li>Custom Support Solutions</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Response Time</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We guarantee rapid response times based on issue severity, ensuring critical 
            problems are addressed immediately to minimize any potential downtime.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Support Channels</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>24/7 Phone Support</li>
            <li>Live Chat</li>
            <li>Email Support</li>
            <li>Ticket System</li>
            <li>Remote Assistance</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Proactive Monitoring</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our support team uses advanced monitoring tools to identify and address potential 
            issues before they impact your business operations.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Support Features</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                24/7 availability
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Multiple support channels
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Rapid response times
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Proactive monitoring
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportBlog;
