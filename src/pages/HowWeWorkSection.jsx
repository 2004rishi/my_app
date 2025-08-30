import React from 'react';
import { Link } from 'react-router-dom';

const HowWeWorkSection = () => {
  const workProcessSteps = [
    {
      icon: "🔍",
      title: "Discovery & Planning",
      description: "Align on goals, audience, timelines, and scope. We prioritize what's most critical to build a roadmap for success.",
      link: "/blog/process"
    },
    {
      icon: "🔨",
      title: "Build & Execute",
      description: "Execute on core product and GTM modules. We work in transparent, agile sprints with tight feedback loops.",
      link: "/blog/methodology"
    },
    {
      icon: "🚀",
      title: "Go-to-Market",
      description: "Activate your outreach, content funnel, and onboarding to start critical customer conversations from day one.",
      link: "/blog/delivery"
    },
    {
      icon: "🔄",
      title: "Iterate & Optimize",
      description: "Post-launch refinement based on user behavior, market feedback, and performance signals to ensure product-market fit.",
      link: "/blog/quality-assurance"
    }
  ];

  const workMethods = [
    {
      title: "Our Process",
      link: "/blog/process",
      description: "Discover our systematic approach to project execution"
    },
    {
      title: "Agile Methodology",
      link: "/blog/methodology",
      description: "Learn about our flexible and iterative development process"
    },
    {
      title: "Technologies",
      link: "/blog/technologies",
      description: "Explore our cutting-edge tech stack"
    },
    {
      title: "Quality Assurance",
      link: "/blog/quality-assurance",
      description: "Understanding our commitment to excellence"
    },
    {
      title: "Delivery Model",
      link: "/blog/delivery",
      description: "How we ensure timely and efficient project delivery"
    },
    {
      title: "24/7 Support",
      link: "/blog/support",
      description: "Round-the-clock assistance for your needs"
    }
  ];

  return (
    <div className="py-16 bg-[rgb(var(--color-surface))]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-[rgb(var(--color-text-main))] mb-12">
          How We Work
        </h2>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {workProcessSteps.map((step, index) => (
            <Link 
              to={step.link}
              key={index}
              className="bg-[rgb(var(--color-background))] p-6 rounded-xl hover:transform hover:scale-105 transition-all duration-300 group"
            >
              <div className="flex flex-col h-full">
                <span className="text-4xl mb-4">{step.icon}</span>
                <h3 className="text-xl font-semibold mb-3 text-[rgb(var(--color-text-main))] group-hover:text-cyan-400">
                  {step.title}
                </h3>
                <p className="text-[rgb(var(--color-text-secondary))]">
                  {step.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Detailed Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workMethods.map((method, index) => (
            <Link 
              to={method.link}
              key={index}
              className="bg-[rgb(var(--color-background))] p-6 rounded-xl hover:transform hover:scale-105 transition-all duration-300 group"
            >
              <h3 className="text-xl font-semibold mb-3 text-[rgb(var(--color-text-main))] group-hover:text-cyan-400">
                {method.title}
              </h3>
              <p className="text-[rgb(var(--color-text-secondary))]">
                {method.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowWeWorkSection;
