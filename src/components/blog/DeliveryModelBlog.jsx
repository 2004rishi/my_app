import React from 'react';

const DeliveryModelBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Delivery Model</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our delivery model is designed to ensure timely, efficient, and high-quality 
            project completion while maintaining clear communication and transparency 
            throughout the development process.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Flexible Engagement Models</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Fixed Price Projects</li>
            <li>Time & Material Based</li>
            <li>Dedicated Development Team</li>
            <li>Hybrid Models</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Project Management</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We use modern project management tools and methodologies to ensure efficient 
            delivery and transparent communication throughout the project lifecycle.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Communication Channels</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Regular video conferences</li>
            <li>Daily status updates</li>
            <li>Project management tools</li>
            <li>Dedicated project manager</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Milestone-based Delivery</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We break down projects into manageable milestones, ensuring regular deliveries 
            and allowing for feedback and adjustments throughout the development process.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Key Benefits</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Transparent development process
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Regular updates and communication
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Flexible engagement models
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                On-time delivery
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryModelBlog;
