import React from 'react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Our Company Story',
      slug: 'our-company',
      excerpt: 'Learn about Code It\'s journey from startup to industry leader in software development.',
      category: 'Company'
    },
    {
      id: 2,
      title: 'Meet Our Expert Team',
      slug: 'our-team',
      excerpt: 'Discover the talented professionals behind Code It\'s success and innovation.',
      category: 'Team'
    },
    {
      id: 3,
      title: 'Career Opportunities at Code It',
      slug: 'careers',
      excerpt: 'Join our dynamic team and shape the future of technology.',
      category: 'Careers'
    },
    {
      id: 4,
      title: 'Latest Tech Insights',
      slug: 'tech-blog',
      excerpt: 'Stay updated with the latest trends and innovations in technology.',
      category: 'Blog'
    },
    {
      id: 5,
      title: 'Client Success Stories',
      slug: 'client-stories',
      excerpt: 'Read how we\'ve helped businesses transform and succeed.',
      category: 'Client Stories'
    },
    {
      id: 6,
      title: 'Awards & Recognition',
      slug: 'awards',
      excerpt: 'Celebrating our achievements and industry recognition.',
      category: 'Awards'
    }
  ];

  return (
    <div className="bg-[#111827] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Our Blog
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link 
              to={`/blog/${post.slug}`} 
              key={post.id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="p-6">
                <span className="text-cyan-400 text-sm font-semibold">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-white mt-2 mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-300 text-sm">
                  {post.excerpt}
                </p>
                <div className="mt-4 text-cyan-400 text-sm font-semibold flex items-center">
                  Read More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
