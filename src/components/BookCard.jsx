import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Hash, Sparkles } from 'lucide-react';

const BookCard = ({ book, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const gradientColors = {
    1: 'from-rose-500 via-rose-400 to-pink-300',
    2: 'from-blue-500 via-blue-400 to-cyan-300',
    3: 'from-emerald-500 via-emerald-400 to-teal-300',
    4: 'from-purple-500 via-violet-400 to-fuchsia-300',
    5: 'from-amber-500 via-orange-400 to-yellow-300'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradientColors[book.id]} rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000`}></div>
      
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 transform group-hover:scale-[1.02]">
        
        {/* BOOK IMAGE HEADER */}
        <div className="relative h-64 overflow-hidden">
          {/* Actual Book Image */}
          <img 
            src={`/assets/book${book.id}.jpg`}
            alt={book.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
          
          {/* Year Badge */}
          <div className="absolute top-4 right-4">
            <span className="bg-black/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
              <Calendar size={12} /> {book.year}
            </span>
          </div>
          
          {/* Book Number */}
          <div className="absolute bottom-4 left-4">
            <span className="text-white text-3xl font-bold drop-shadow-lg bg-black/30 px-3 py-1 rounded-lg">
              #{book.id}
            </span>
          </div>
          
          {/* Animated sparkles */}
          {isHovered && (
            <div className="absolute inset-0">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${20 + i * 20}%`,
                    top: `${30 + i * 10}%`,
                  }}
                >
                  <Sparkles size={16} className="text-yellow-300" />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className={`text-2xl font-bold ${book.textColor} leading-tight`}>{book.title}</h3>
            <span className={`${book.accentColor.replace('border-', 'bg-')} bg-opacity-20 text-xs font-bold px-3 py-1 rounded-full`}>
              {book.genre.split('/')[0].trim()}
            </span>
          </div>

          {book.subtitle && (
            <p className="text-gray-600 dark:text-gray-400 italic mb-3">{book.subtitle}</p>
          )}

          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{book.description}</p>

          {/* Book Stats */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-blue-400" />
                <span className="font-medium text-white">Pages</span>
              </div>
              <span className="font-bold text-white">{book.pages}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Hash size={16} className="text-blue-400" />
                <span className="font-medium text-white">ISBN</span>
              </div>
              <span className="font-mono text-sm font-semibold text-white">{book.isbn}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 ${book.accentColor} text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center gap-2`}
              style={{ backgroundColor: book.accentColor.replace('border-', '') + '600' }}
            >
              View Book
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 border ${book.accentColor} ${book.textColor} py-2 px-4 rounded-lg font-semibold flex items-center justify-center gap-2`}
            >
              Preview
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BookCard;