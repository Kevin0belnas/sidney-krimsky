import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookCard from './BookCard';
import Timeline from './Timeline';
import { BookOpen, LayoutGrid, Image } from 'lucide-react';

const Books = ({ books, darkMode }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('gallery');

  const filteredBooks = activeFilter === 'all' 
    ? books 
    : books.filter(book => book.genre.toLowerCase().includes(activeFilter.toLowerCase()));

  const allGenres = books.map(book => book.genre.split('/')[0].trim().toLowerCase());
  const uniqueGenres = [...new Set(allGenres)];

  const authorBio = `Sidney Krimsky is a versatile author whose work spans multiple genres including family history, personal memoir, health education, and mathematics. Each book represents a unique aspect of storytelling and knowledge sharing.`;

  return (
    <section id="books" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Featured Book Collection
            </span>
          </h1>
          <p className={`text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Five books showcasing Sidney Krimsky's diverse writing across family history, memoir, health, and education
          </p>
        </motion.div>

        {/* View Mode Toggle */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className={`inline-flex rounded-lg p-1 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <button
              onClick={() => setViewMode('gallery')}
              className={`px-6 py-2 rounded-md flex items-center gap-2 transition-all ${viewMode === 'gallery'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : darkMode
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <Image size={18} />
              Book Gallery
            </button>
            <button
              onClick={() => setViewMode('detailed')}
              className={`px-6 py-2 rounded-md flex items-center gap-2 transition-all ${viewMode === 'detailed'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : darkMode
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <BookOpen size={18} />
              Detailed View
            </button>
          </div>
        </div>

        {/* GALLERY VIEW */}
        {viewMode === 'gallery' && (
          <>
            {/* Large Book Images Grid */}
            <div className="mb-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {books.map((book, index) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-2xl transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl bg-white dark:bg-gray-800">
                      
                      {/* Book Image Container - SIMPLIFIED */}
                      <div className="relative h-80 overflow-hidden">
                        {/* Actual Book Image */}
                        <img 
                          src={`/assets/book${book.id}.jpg`}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Overlay for text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        
                        {/* Book Number */}
                        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                          {book.id}
                        </div>
                        
                        {/* Year Badge */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                          <span className="font-bold text-gray-800 text-sm">{book.year}</span>
                        </div>
                      </div>
                      
                      {/* Book Info Below Image */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 text-center">
                          {book.title}
                        </h3>
                        {book.subtitle && (
                          <p className="text-gray-600 dark:text-gray-400 text-sm text-center italic mb-3">
                            {book.subtitle}
                          </p>
                        )}
                        <div className="flex justify-center gap-2 mb-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-small ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}>
                            {book.genre.split('/')[0].trim()}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm text-center">
                          {book.description.substring(0, 80)}...
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Author & Collection Info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`rounded-2xl shadow-2xl overflow-hidden mb-12 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'}`}
            >
              <div className="p-8 md:p-12">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  {/* Author Photo */}
                  <div className="flex flex-col items-center">
                    <div className="relative mb-6">
                      <div className="w-48 h-48 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                        <span className="text-white text-5xl font-bold">SK</span>
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-4 rounded-full shadow-xl border-4 border-white dark:border-gray-900">
                        <span className="text-2xl">📚</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-blue-700 mb-1">Sidney Krimsky</h3>
                      <p className="text-gray-600 dark:text-gray-400">Author</p>
                    </div>
                  </div>
                  
                  {/* Collection Description */}
                  <div className="md:col-span-2">
                    <h3 className="text-3xl font-bold text-gray-800 dark:text-blue-700 mb-6">
                      About This Collection
                    </h3>
                    
                    <div className={`prose prose-lg max-w-none ${darkMode ? 'prose-invert' : ''}`}>
                      <p className="mb-4 text-gray-700 dark:text-blue-400 leading-relaxed">
                        This collection features five distinct works by Sidney Krimsky, each representing a different 
                        facet of storytelling and knowledge sharing. From personal family history to educational 
                        resources, each book offers unique insights and valuable information.
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                        <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                          <div className="text-2xl mb-2">👨‍👩‍👧‍👦</div>
                          <div className="font-bold text-gray-800 dark:text-white">Family History</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Preserving legacies</div>
                        </div>
                        <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                          <div className="text-2xl mb-2">🌍</div>
                          <div className="font-bold text-gray-800 dark:text-white">Immigrant Stories</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Personal journeys</div>
                        </div>
                        <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                          <div className="text-2xl mb-2">❤️</div>
                          <div className="font-bold text-gray-800 dark:text-white">Health Education</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Medical guidance</div>
                        </div>
                        <div className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                          <div className="text-2xl mb-2">🧮</div>
                          <div className="font-bold text-gray-800 dark:text-white">Mathematics</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Educational gaps</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* For Organizations */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-900' : 'bg-gradient-to-r from-blue-50 to-purple-50'} border-2 ${darkMode ? 'border-blue-800' : 'border-blue-300'}`}
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-blue-700 mb-6 text-center">
                📚 Display This Collection in Your Organization
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                  <h4 className="font-bold text-lg mb-3 text-gray-800 dark:text-blue-700">For Libraries</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Complete collection ideal for local history, education, health, and biography sections.
                  </p>
                </div>
                
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                  <h4 className="font-bold text-lg mb-3 text-gray-800 dark:text-blue-700">For Schools</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Educational resources for mathematics, health education, and social studies departments.
                  </p>
                </div>
                
                <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                  <h4 className="font-bold text-lg mb-3 text-gray-800 dark:text-blue-700">For Bookstores</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Feature as local author collection in memoir, education, and specialty book sections.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {/* DETAILED VIEW */}
        {viewMode === 'detailed' && (
          <>
            {/* Filter Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter('all')}
                className={`px-6 py-2 rounded-full font-medium transition-all ${activeFilter === 'all'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : darkMode
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                All Books
              </motion.button>
              {uniqueGenres.map((genre) => (
                <motion.button
                  key={genre}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(genre)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${activeFilter === genre
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : darkMode
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {genre.charAt(0).toUpperCase() + genre.slice(1)}
                </motion.button>
              ))}
            </motion.div>

            {/* Book Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {filteredBooks.map((book, index) => (
                <BookCard key={book.id} book={book} index={index} />
              ))}
            </div>

            {/* Timeline */}
            <div className="max-w-6xl mx-auto">
              <h3 className="text-3xl font-bold text-center mb-12">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Publication Timeline
                </span>
              </h3>
              <Timeline books={books} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Books;