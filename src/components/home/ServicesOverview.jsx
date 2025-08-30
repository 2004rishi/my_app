import React from 'react';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
  const services = [
    {
      icon: "💡",
      title: "Market Research",
      description: "Gain a competitive edge with our Market Research to drive smarter business strategies.",
      link: "/blog/market-research"
    },
    {
      icon: "📊",
      title: "Procurement Research",
      description: "Maximize cost savings and efficiency with our Procurement solutions, ensuring your supply chain success.",
      link: "/blog/procurement"
    },
    {
      icon: "🎯",
      title: "Tech Consulting",
      description: "Tech Consulting delivers solutions that optimize efficiency and accelerate your business growth.",
      link: "/blog/tech-consulting"
    },
    {
      icon: "📝",
      title: "Market Surveys",
      description: "Transform your business with detailed Survey insights, empowering decisions based on real customer feedback.",
      link: "/blog/market-surveys"
    },
    {
      icon: "👥",
      title: "Expert Panel",
      description: "Access invaluable industry insights from our Expert Panel, guiding you to smarter, data-driven decisions.",
      link: "/blog/expert-panel"
    }
  ];

  return (
    <div className="py-20 bg-[rgb(var(--color-background))]">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            Rev Up Your Growth with our
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[rgb(var(--color-text-main))] mb-4">
            Research Platform:
          </h3>
          <p className="text-xl text-[rgb(var(--color-text-secondary)] max-w-2xl mx-auto">
            Accelerate Growth with Data-driven Insights!
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            index < 3 && (
              <div key={service.title} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-col h-full">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                  <Link
                    to={service.link}
                    className="text-cyan-500 hover:text-cyan-600 font-semibold inline-flex items-center group"
                  >
                    Explore 
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Bottom Row with Survey and Expert Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            index >= 3 && (
              <div key={service.title} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-col h-full">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                  <Link
                    to={service.link}
                    className="text-cyan-500 hover:text-cyan-600 font-semibold inline-flex items-center group"
                  >
                    Explore 
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            )
          ))}

          {/* Custom Solution Card */}
          <div className="bg-cyan-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-4">Get Your Custom Solution</h3>
              <p className="mb-6">Let us help you create a tailored solution for your specific needs.</p>
              <Link
                to="/contact"
                className="bg-white text-cyan-600 px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center group hover:bg-gray-100 transition-colors"
              >
                Talk To Expert
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesOverview;
