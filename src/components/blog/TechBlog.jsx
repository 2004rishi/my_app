import React from 'react';

const TechBlog = () => {
  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Tech Insights & Innovation</h1>
        <div className="prose prose-lg prose-invert">
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Stay updated with the latest trends, technologies, and innovations in the software development 
            world. Our tech blog brings you insights from our expert team.
          </p>

          {/* Featured Article */}
          <div className="bg-gray-800 rounded-lg p-8 mb-12">
            <span className="text-cyan-400 text-sm font-semibold">Featured Article</span>
            <h2 className="text-2xl font-bold text-white mt-2 mb-4">
              The Future of Web Development: AI-Driven Solutions
            </h2>
            <p className="text-gray-300 mb-6">
              Explore how artificial intelligence is revolutionizing web development and how Code It 
              is leveraging these technologies to build smarter, more efficient solutions.
            </p>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Published: August 10, 2025</span>
              <span className="mx-2">•</span>
              <span>10 min read</span>
            </div>
          </div>

          {/* Latest Articles */}
          <h2 className="text-2xl font-bold text-white mt-8 mb-6">Latest Tech Articles</h2>
          <div className="grid grid-cols-1 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                Microservices Architecture: Best Practices
              </h3>
              <p className="text-gray-300 mb-4">
                A comprehensive guide to building scalable applications using microservices architecture.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-cyan-400">Read More →</span>
                <span className="text-gray-400 text-sm">August 5, 2025</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                React 19: What's New and Exciting
              </h3>
              <p className="text-gray-300 mb-4">
                Exploring the latest features and improvements in React 19 and how they enhance development.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-cyan-400">Read More →</span>
                <span className="text-gray-400 text-sm">July 28, 2025</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">
                Cloud-Native Development Strategies
              </h3>
              <p className="text-gray-300 mb-4">
                Key strategies for building and deploying cloud-native applications effectively.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-cyan-400">Read More →</span>
                <span className="text-gray-400 text-sm">July 20, 2025</span>
              </div>
            </div>
          </div>

          {/* Technology Stack Section */}
          <h2 className="text-2xl font-bold text-white mt-12 mb-6">Our Tech Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Frontend</h3>
              <ul className="text-gray-300 space-y-2">
                <li>React & Next.js</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Redux / Context API</li>
              </ul>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-cyan-400 mb-4">Backend</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Node.js / Express</li>
                <li>Python / Django</li>
                <li>GraphQL</li>
                <li>MongoDB / PostgreSQL</li>
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gray-800 rounded-lg p-8 mt-12">
            <h3 className="text-xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our tech newsletter for the latest insights and updates.
            </p>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-700 text-white px-4 py-2 rounded-lg flex-grow focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechBlog;
