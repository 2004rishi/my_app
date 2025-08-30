import React from 'react';

const OurCompanyBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Company Story</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Code It was founded with a vision to transform how businesses approach software development. 
            Since our inception, we've been at the forefront of technological innovation, helping companies 
            of all sizes turn their digital dreams into reality.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, our mission is to democratize technology and make cutting-edge software solutions 
            accessible to businesses of all sizes. We believe that quality code and innovative solutions 
            should be within reach for everyone.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Expertise</h2>
          <ul className="list-disc text-gray-300 text-lg leading-relaxed ml-6 mb-6">
            <li>Full-stack web development</li>
            <li>Mobile application development</li>
            <li>Cloud architecture and solutions</li>
            <li>AI and machine learning integration</li>
            <li>DevOps and continuous deployment</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Values</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Innovation, integrity, and client success are the cornerstones of our company culture. 
            We believe in building lasting relationships with our clients through transparent communication 
            and consistent delivery of high-quality solutions.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Why Choose Code It?</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Expert team of developers and designers
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Proven track record of successful projects
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Cutting-edge technology stack
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Agile development methodology
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                24/7 support and maintenance
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurCompanyBlog;
