import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

const Footer = ({ darkMode, smoothScrollTo }) => {
  const navItems = ['Books', 'About', 'Achievements', 'Testimonials', 'Contact'];

  return (
    <footer className={`py-12 px-4 ${darkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'}`}>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Sidney Krimsky
            </h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Shaping the conversation around technology and humanity through literature.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      smoothScrollTo(item.toLowerCase());
                    }}
                    className={`hover:text-blue-600 transition-colors ${darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600'}`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Connect</h4>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram, Mail].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  href="#"
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-100'} shadow-lg`}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Stay Updated</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className={`flex-1 px-4 py-2 rounded-l-lg ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'}`}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-r-lg font-semibold"
              >
                Join
              </motion.button>
            </div>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} text-center`}>
          <p className={`${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
            © {new Date().getFullYear()} Sidney Krimsky Literary Works. All rights reserved.
          </p>
          <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600' : 'text-gray-500'}`}>
            Crafted with precision for the discerning reader
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;