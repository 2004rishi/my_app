import React from 'react';
import { useLocation } from 'react-router-dom';
import BlogNav from './BlogNav';

const BlogLayout = ({ children }) => {
  const location = useLocation();
  const isBlogPage = location.pathname.startsWith('/blog');

  return (
    <>
      {isBlogPage && <BlogNav />}
      {children}
    </>
  );
};

export default BlogLayout;
