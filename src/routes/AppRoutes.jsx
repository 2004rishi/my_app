import React from 'react';
import { Routes, Route } from 'react-router-dom';
import BlogPage from '../components/blog/BlogPage';
import OurCompanyBlog from '../components/blog/OurCompanyBlog';
import OurTeamBlog from '../components/blog/OurTeamBlog';
import CareersBlog from '../components/blog/CareersBlog';
import TechBlog from '../components/blog/TechBlog';
import ClientStoriesBlog from '../components/blog/ClientStoriesBlog';
import AwardsBlog from '../components/blog/AwardsBlog';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/our-company" element={<OurCompanyBlog />} />
      <Route path="/blog/our-team" element={<OurTeamBlog />} />
      <Route path="/blog/careers" element={<CareersBlog />} />
      <Route path="/blog/tech-blog" element={<TechBlog />} />
      <Route path="/blog/client-stories" element={<ClientStoriesBlog />} />
      <Route path="/blog/awards" element={<AwardsBlog />} />
    </Routes>
  );
};

export default AppRoutes;
