import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const BackToTop = ({ darkMode }) => {
  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-40 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
    >
      <ChevronDown className="rotate-180" />
    </motion.button>
  );
};

export default BackToTop;