import React from 'react';

const OurTeamBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Meet Our Expert Team</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Behind every successful project at Code It is a team of passionate, skilled, and dedicated 
            professionals. Our diverse team brings together expertise from various domains of technology 
            and business.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-2">Technical Leadership</h3>
              <p className="text-gray-300">
                Our technical leaders have over 15 years of experience in software development and 
                architecture, having worked with Fortune 500 companies and innovative startups alike.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-2">Project Management</h3>
              <p className="text-gray-300">
                Certified project managers who ensure smooth delivery, clear communication, and 
                optimal resource utilization for every project.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Departments</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3">Development Team</h3>
              <p className="text-gray-300">
                Expert developers specializing in various technologies including React, Node.js, 
                Python, Java, and mobile development frameworks.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3">UI/UX Design Team</h3>
              <p className="text-gray-300">
                Creative designers who craft beautiful, intuitive, and user-friendly interfaces 
                that enhance user experience and engagement.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3">Quality Assurance</h3>
              <p className="text-gray-300">
                Dedicated QA engineers who ensure every piece of code meets our high standards 
                for quality and reliability.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3">DevOps Team</h3>
              <p className="text-gray-300">
                Infrastructure specialists who maintain our cloud platforms and ensure smooth 
                deployment and scaling of applications.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Our Culture</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, we foster a culture of innovation, continuous learning, and collaboration. 
            Our team members are encouraged to experiment with new technologies, share knowledge, 
            and contribute to open-source projects.
          </p>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Team Values</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">→</span>
                Continuous learning and growth
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">→</span>
                Collaborative problem-solving
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">→</span>
                Innovation-driven mindset
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">→</span>
                Quality-first approach
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeamBlog;
