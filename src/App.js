// src/App.jsx
import React, { useState, useEffect } from "react";
<<<<<<< HEAD

import Navbar from "./components/layout/Navbar"; // <--- RE-ADD THIS IMPORT
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import Loader from "./components/common/Loader";

// Assuming corrected import paths for your pages
=======
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import Loader from "./components/common/Loader";
import BlogPage from "./components/blog/BlogPage";
import BlogNav from "./components/blog/BlogNav";
import OurCompanyBlog from "./components/blog/OurCompanyBlog";
import OurTeamBlog from "./components/blog/OurTeamBlog";
import CareersBlog from "./components/blog/CareersBlog";
import TechBlog from "./components/blog/TechBlog";
import ClientStoriesBlog from "./components/blog/ClientStoriesBlog";
import AwardsBlog from "./components/blog/AwardsBlog";
import BlogLayout from "./components/blog/BlogLayout";
import ProcessBlog from "./components/blog/ProcessBlog";
import AgileMethodologyBlog from "./components/blog/AgileMethodologyBlog";
import TechnologiesBlog from "./components/blog/TechnologiesBlog";
import QualityAssuranceBlog from "./components/blog/QualityAssuranceBlog";
import DeliveryModelBlog from "./components/blog/DeliveryModelBlog";
import SupportBlog from "./components/blog/SupportBlog";
import MarketResearchBlog from "./components/blog/MarketResearchBlog";
import ProcurementBlog from "./components/blog/ProcurementBlog";
import TechConsultingBlog from "./components/blog/TechConsultingBlog";
import MarketSurveysBlog from "./components/blog/MarketSurveysBlog";
import ExpertPanelBlog from "./components/blog/ExpertPanelBlog";

>>>>>>> a9c310c (added new file)
function App() {
  const [isAppLoading, setIsAppLoading] = useState(true);

  const handleHeroVideoReady = () => {
    setIsAppLoading(false);
  };

  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      if (isAppLoading) {
        setIsAppLoading(false);
      }
    }, 7000);

    return () => clearTimeout(fallbackTimer);
  }, [isAppLoading]);

  return (
<<<<<<< HEAD
    
      <div className="bg-[rgb(var(--color-background))] min-h-screen">
        <Loader isLoading={isAppLoading} />

        {!isAppLoading && <Navbar />}

        <div
          className={`transition-opacity duration-700 ease-in-out ${
            isAppLoading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
          // Optional: Add a min-height for the content area to prevent sudden collapse if content is very short
          style={isAppLoading ? { minHeight: "100vh" } : {}}
        >
          <HomePage onHeroVideoReady={handleHeroVideoReady} />
        </div>

        {!isAppLoading && <Footer />}
      </div>
=======
    <div className="bg-[rgb(var(--color-background))] min-h-screen">
      <Loader isLoading={isAppLoading} />

      {!isAppLoading && <Navbar />}

      <div
        className={`transition-opacity duration-700 ease-in-out ${
          isAppLoading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={isAppLoading ? { minHeight: "100vh" } : {}}
      >
        <Routes>
          <Route path="/" element={<HomePage onHeroVideoReady={handleHeroVideoReady} />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/blog/*"
            element={
              <BlogLayout>
                <Routes>
                  <Route index element={<BlogPage />} />
                  <Route path="our-company" element={<OurCompanyBlog />} />
                  <Route path="our-team" element={<OurTeamBlog />} />
                  <Route path="careers" element={<CareersBlog />} />
                  <Route path="tech-blog" element={<TechBlog />} />
                  <Route path="client-stories" element={<ClientStoriesBlog />} />
                  <Route path="awards" element={<AwardsBlog />} />
                  {/* How We Work Blog Routes */}
                  <Route path="process" element={<ProcessBlog />} />
                  <Route path="methodology" element={<AgileMethodologyBlog />} />
                  <Route path="technologies" element={<TechnologiesBlog />} />
                  <Route path="quality-assurance" element={<QualityAssuranceBlog />} />
                  <Route path="delivery" element={<DeliveryModelBlog />} />
                  <Route path="support" element={<SupportBlog />} />
                  {/* Service Blog Routes */}
                  <Route path="market-research" element={<MarketResearchBlog />} />
                  <Route path="procurement" element={<ProcurementBlog />} />
                  <Route path="tech-consulting" element={<TechConsultingBlog />} />
                  <Route path="market-surveys" element={<MarketSurveysBlog />} />
                  <Route path="expert-panel" element={<ExpertPanelBlog />} />
                </Routes>
              </BlogLayout>
            }
          />
        </Routes>
      </div>

      <Footer />
    </div>
>>>>>>> a9c310c (added new file)
  );
}

export default App;
