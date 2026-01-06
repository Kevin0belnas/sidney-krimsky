import React from 'react';
import Navigation from './Navigation';
import Home from './Home';
import Books from './Books';
import About from './About';
import Achievements from './Achievements';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';
import CTA from './CTA';
import BackToTop from './BackToTop';
import { motion } from 'framer-motion';


const Layout = ({
  darkMode,
  setDarkMode,
  mobileMenuOpen,
  setMobileMenuOpen,
  smoothScrollTo,
  books,
  authorInfo,
  testimonials,
  stats,
  achievements,
  contactInfo,
  activeFilter,
  setActiveFilter,
  contactForm,
  setContactForm,
  handleContactSubmit,
  handleInputChange
}) => {
  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-gray-50 to-blue-50'}`}>
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20"
            animate={{
              y: [0, -100],
              x: [0, Math.sin(i) * 50],
              opacity: [0.2, 0, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.1
            }}
            style={{
              left: `${10 + (i * 5)}%`,
              top: '100%',
            }}
          />
        ))}
      </div>

      <Navigation 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        smoothScrollTo={smoothScrollTo}
      />

      <Home 
        stats={stats}
        darkMode={darkMode}
        smoothScrollTo={smoothScrollTo}
      />

      <Books 
        books={books}
        darkMode={darkMode}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {/* <About 
        authorInfo={authorInfo}
        darkMode={darkMode}
      /> */}

      <Achievements 
        achievements={achievements}
        darkMode={darkMode}
      />

      <Testimonials 
        testimonials={testimonials}
        darkMode={darkMode}
      />

      <Contact 
        contactInfo={contactInfo}
        darkMode={darkMode}
        contactForm={contactForm}
        setContactForm={setContactForm}
        handleContactSubmit={handleContactSubmit}
        handleInputChange={handleInputChange}
      />

      <CTA darkMode={darkMode} smoothScrollTo={smoothScrollTo} />

      <Footer darkMode={darkMode} smoothScrollTo={smoothScrollTo} />

      <BackToTop darkMode={darkMode} />
    </div>
  );
};

export default Layout;