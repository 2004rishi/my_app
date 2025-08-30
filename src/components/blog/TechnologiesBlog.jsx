import React from 'react';

const TechnologiesBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Technologies</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Code It, we stay at the forefront of technology, utilizing the latest and most 
            efficient tools and frameworks to deliver exceptional solutions for our clients.
          </p>
          
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Frontend Technologies</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>React.js & Next.js for modern web applications</li>
            <li>Vue.js & Nuxt.js for interactive UIs</li>
            <li>Angular for enterprise-scale applications</li>
            <li>Tailwind CSS & Material UI for stunning designs</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Backend Technologies</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>Node.js & Express for scalable servers</li>
            <li>Python & Django for robust applications</li>
            <li>Java Spring Boot for enterprise solutions</li>
            <li>Go for high-performance services</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Mobile Technologies</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>React Native for cross-platform apps</li>
            <li>Flutter for native-like experiences</li>
            <li>Swift for iOS development</li>
            <li>Kotlin for Android development</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Cloud & DevOps</h2>
          <ul className="text-gray-300 text-lg leading-relaxed ml-6 mb-6 list-disc">
            <li>AWS & Azure cloud services</li>
            <li>Docker & Kubernetes for containerization</li>
            <li>Jenkins & GitHub Actions for CI/CD</li>
            <li>Terraform for infrastructure as code</li>
          </ul>

          <div className="bg-gray-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Why Choose Our Tech Stack?</h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Modern and future-proof solutions
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Scalable architecture
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Best-in-class performance
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                Robust security measures
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologiesBlog;
