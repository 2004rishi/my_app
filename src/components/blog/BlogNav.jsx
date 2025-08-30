import React from 'react';
import { NavLink } from 'react-router-dom';

const BlogNav = () => {
  const navLinks = [
    { path: '/blog/our-company', label: 'Our Company' },
    { path: '/blog/our-team', label: 'Our Team' },
    { path: '/blog/careers', label: 'Careers' },
    { path: '/blog/tech-blog', label: 'Tech Blog' },
    { path: '/blog/client-stories', label: 'Client Stories' },
    { path: '/blog/awards', label: 'Awards' },
  ];

  return (
    <nav className="bg-gray-800 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <NavLink to="/blog" className="text-white font-bold text-xl">
            Code It Blog
          </NavLink>
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm ${
                    isActive
                      ? 'text-cyan-400 font-semibold'
                      : 'text-gray-300 hover:text-white'
                  } transition-colors`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-300 hover:text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
        {/* Mobile Menu (hidden by default) */}
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'text-cyan-400 bg-gray-900'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  } transition-colors`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default BlogNav;
