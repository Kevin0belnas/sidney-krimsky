import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Bookmark, Moon, Sun, Menu, X } from 'lucide-react';

const Navigation = ({ 
  darkMode, 
  setDarkMode, 
  mobileMenuOpen, 
  setMobileMenuOpen, 
  smoothScrollTo 
}) => {
  const navItems = ['Books', 'Achievements', 'Testimonials', 'Contact'];
  
  const handleLogoClick = () => {
    // Scroll to top of page for home
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setMobileMenuOpen(false);
  };

  const handleNavClick = (sectionId) => {
    smoothScrollTo(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-md ${darkMode ? 'bg-gray-900/90' : 'bg-white/90'} border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer group"
            onClick={handleLogoClick}
            aria-label="Scroll to home"
          >
            <div className={`p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${darkMode ? 'bg-blue-900 group-hover:bg-blue-800' : 'bg-blue-100 group-hover:bg-blue-200'}`}>
              <BookOpen className={`transition-all duration-300 ${darkMode ? 'text-blue-300 group-hover:text-blue-200' : 'text-blue-600 group-hover:text-blue-700'}`} />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-purple-700 transition-all duration-300">
                Sidney Krimsky
              </h1>
              <p className={`text-sm transition-colors duration-300 ${darkMode ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-700'}`}>
                Author & Visionary
              </p>
            </div>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <motion.button
              onClick={handleLogoClick}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              className={`font-medium transition-all hover:text-blue-600 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700'}`}
            >
              Home
            </motion.button>
            
            {navItems.map((item, index) => (
              <motion.button
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (index + 1) * 0.1 }}
                className={`font-medium transition-all hover:text-blue-600 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700'}`}
              >
                {item}
              </motion.button>
            ))}
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 text-yellow-300 hover:bg-gray-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => smoothScrollTo('newsletter')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold flex items-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              <Bookmark size={16} />
              Newsletter
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4"
            >
              <div className="space-y-4">
                <button
                  onClick={handleLogoClick}
                  className="block py-2 font-medium hover:text-blue-600 w-full text-left"
                >
                  Home
                </button>
                
                {navItems.map(item => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item.toLowerCase())}
                    className="block py-2 font-medium hover:text-blue-600 w-full text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;