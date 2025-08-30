import React from 'react';

const CareersBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Careers at Code It</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Join our dynamic team and be part of a company that's shaping the future of technology. 
            At Code It, we offer exciting opportunities for growth, learning, and innovation.
          </p>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-2">Growth Opportunities</h3>
              <p className="text-gray-300">
                Career advancement paths, mentorship programs, and continuous learning opportunities 
                through workshops and certifications.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-2">Work-Life Balance</h3>
              <p className="text-gray-300">
                Flexible working hours, remote work options, and a culture that respects personal time 
                and well-being.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Current Openings</h2>
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-2">Senior Full Stack Developer</h3>
              <p className="text-gray-300 mb-4">
                We're looking for experienced developers who can lead projects and mentor junior team members.
              </p>
              <ul className="text-gray-300 list-disc ml-6">
                <li>5+ years of experience with modern web technologies</li>
                <li>Expertise in React, Node.js, and cloud platforms</li>
                <li>Strong problem-solving and leadership skills</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-2">UI/UX Designer</h3>
              <p className="text-gray-300 mb-4">
                Creative designers who can transform complex requirements into intuitive user experiences.
              </p>
              <ul className="text-gray-300 list-disc ml-6">
                <li>3+ years of experience in digital product design</li>
                <li>Proficiency in Figma, Adobe Creative Suite</li>
                <li>Strong portfolio showcasing web and mobile designs</li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-2">DevOps Engineer</h3>
              <p className="text-gray-300 mb-4">
                Infrastructure specialists to help us scale and maintain our cloud platforms.
              </p>
              <ul className="text-gray-300 list-disc ml-6">
                <li>Experience with AWS/Azure/GCP</li>
                <li>Knowledge of containerization and orchestration</li>
                <li>Automation and CI/CD expertise</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Benefits</h2>
          <div className="bg-gray-800 rounded-lg p-6 mt-4">
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Competitive salary and equity options
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Health, dental, and vision insurance
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Professional development budget
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Remote work flexibility
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Regular team events and activities
              </li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-300 mb-4">
              Ready to join our team? We'd love to hear from you!
            </p>
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareersBlog;
