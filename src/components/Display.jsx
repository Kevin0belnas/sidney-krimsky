import React from 'react';
import { motion } from 'framer-motion';

const Display = ({ darkMode }) => {
  const books = [
    { 
      id: 1, 
      title: "Great-Grandma Rose Krimsky", 
      year: "2018",
      subtitle: "A Family Legacy",
      description: "Exploring the family history and legacy of Rose Krimsky",
      color: "from-rose-400 to-rose-600"
    },
    { 
      id: 2, 
      title: "Leaving Mother Russia", 
      year: "2019",
      subtitle: "An Immigrant's Journey",
      description: "The story of leaving Russia and starting a new life",
      color: "from-blue-400 to-blue-600"
    },
    { 
      id: 3, 
      title: "From Brooklyn, NY to Brookline, MA", 
      year: "2020",
      subtitle: "A Geographic and Personal Transition",
      description: "Personal journey from Brooklyn to Brookline",
      color: "from-emerald-400 to-emerald-600"
    },
    { 
      id: 4, 
      title: "Blood Testing Results and Analysis", 
      year: "2021",
      subtitle: "Essential Vitamins, Minerals, and Supporting Foods",
      description: "Comprehensive guide to understanding blood test results and nutritional support",
      color: "from-purple-400 to-purple-600"
    },
    { 
      id: 5, 
      title: "Untaught Math: In Many High Schools", 
      year: "2022",
      subtitle: "Essential Mathematical Concepts",
      description: "Critical mathematical concepts often overlooked in high school education",
      color: "from-amber-400 to-amber-600"
    }
  ];

  const authorBio = `Sidney Krimsky is an accomplished author with a diverse range of literary works spanning family history, personal journeys, health education, and mathematical concepts. His unique perspective combines personal narrative with educational insights, creating works that are both informative and deeply personal.

  From exploring family roots in "Great-Grandma Rose Krimsky" to documenting the immigrant experience in "Leaving Mother Russia," Sidney's work preserves important personal and cultural histories. His transition narrative in "From Brooklyn, NY to Brookline, MA" captures the essence of geographic and personal change.

  In his more recent works, Sidney has turned to educational topics, providing essential guidance on health and nutrition in "Blood Testing Results and Analysis" and addressing educational gaps in "Untaught Math: In Many High Schools." Each book reflects his commitment to sharing knowledge and preserving stories that matter.

  Sidney's writing is characterized by clarity, depth, and a genuine desire to help readers understand complex topics while connecting with personal narratives. His work continues to educate and inspire readers across multiple disciplines.`;

  return (
    <section id="display" className={`py-20 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Complete Book Collection
            </span>
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Five distinct works spanning family history, personal journey, health education, and mathematical concepts
          </p>
        </motion.div>

        {/* Book Images Display */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-4">
                  {/* Book Cover */}
                 {/* Replace the book cover div in Display.jsx with: */}
                <div className="w-full h-80 rounded-xl shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl overflow-hidden relative">
                <img 
                    src={`/assets/book${book.id}.jpg`}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                    // Fallback to gradient if image doesn't load
                    e.target.style.display = 'none';
                    e.target.parentNode.classList.add(`bg-gradient-to-br`, ...book.color.split(' '));
                    }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                
                {/* Book Number */}
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                    {book.id}
                </div>
                </div>
                  
                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                    <span className="font-bold text-gray-800 text-sm">{book.year}</span>
                  </div>
                </div>
                
                <div className="px-2">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1 leading-tight">
                    {book.title}
                  </h3>
                  {book.subtitle && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 italic">
                      {book.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {book.description.length > 60 ? `${book.description.substring(0, 60)}...` : book.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Biography Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-2xl shadow-2xl overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'}`}
        >
          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Author Section */}
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-5xl font-bold">SK</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg">
                    <span className="text-2xl">✍️</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">Sidney Krimsky</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">Author & Educator</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">Family History</span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">Personal Narrative</span>
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full">Health Education</span>
                    <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 text-xs rounded-full">Mathematics</span>
                  </div>
                </div>
              </div>
              
              {/* Biography Text */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-xl">📚</span>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 dark:text-white">About the Author</h3>
                    <p className="text-gray-600 dark:text-gray-400">Diverse literary works spanning multiple genres</p>
                  </div>
                </div>
                
                <div className={`prose prose-lg max-w-none ${darkMode ? 'prose-invert' : ''}`}>
                  {authorBio.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                {/* Writing Focus Areas */}
                <div className="mt-8">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Writing Focus Areas</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-l-4 border-rose-500`}>
                      <div className="text-lg font-bold text-rose-600 dark:text-rose-400 mb-1">Family History</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Preserving personal and cultural legacies</p>
                    </div>
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-l-4 border-blue-500`}>
                      <div className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-1">Personal Journey</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Documenting life transitions and experiences</p>
                    </div>
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-l-4 border-purple-500`}>
                      <div className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-1">Health Education</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Making medical information accessible</p>
                    </div>
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-l-4 border-amber-500`}>
                      <div className="text-lg font-bold text-amber-600 dark:text-amber-400 mb-1">Mathematics</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Filling educational gaps in math</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Book Details Table */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-16 rounded-2xl overflow-hidden shadow-2xl ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
        >
          <div className="p-8">
            <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
              Complete Book Details
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <th className="p-4 text-left">Book #</th>
                    <th className="p-4 text-left">Title</th>
                    <th className="p-4 text-left">Year</th>
                    <th className="p-4 text-left">Genre</th>
                    <th className="p-4 text-left">Focus Area</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book, index) => (
                    <tr 
                      key={book.id} 
                      className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} ${index % 2 === 0 ? (darkMode ? 'bg-gray-900/50' : 'bg-gray-50') : ''}`}
                    >
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className={`w-10 h-14 rounded ${book.color} mr-3 flex items-center justify-center`}>
                            <span className="text-white font-bold">{book.id}</span>
                          </div>
                          <span className="font-bold text-gray-800 dark:text-white">#{book.id}</span>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-gray-800 dark:text-white">
                        <div>
                          <div className="font-bold">{book.title}</div>
                          {book.subtitle && (
                            <div className="text-sm text-gray-600 dark:text-gray-400 italic">{book.subtitle}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium">
                          {book.year}
                        </span>
                      </td>
                      <td className="p-4">
                        {book.id === 1 ? 'Family History / Biography' : 
                         book.id === 2 ? 'Memoir / Immigration Story' : 
                         book.id === 3 ? 'Personal Narrative / Geography' : 
                         book.id === 4 ? 'Health / Medical Education' : 
                         'Education / Mathematics'}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          book.id === 1 ? 'bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200' :
                          book.id === 2 ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' :
                          book.id === 3 ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200' :
                          book.id === 4 ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200' :
                          'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200'
                        }`}>
                          {book.id === 1 ? 'Family Legacy' : 
                           book.id === 2 ? 'Immigration' : 
                           book.id === 3 ? 'Personal Journey' : 
                           book.id === 4 ? 'Health Education' : 
                           'Mathematics'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* For Organizations */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-12 p-8 rounded-2xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-900' : 'bg-gradient-to-r from-blue-50 to-purple-50'} border-2 ${darkMode ? 'border-blue-800' : 'border-blue-300'}`}
        >
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            📚 Ideal for Libraries, Bookstores & Educational Institutions
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className={`text-center p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="text-4xl mb-4">🏛️</div>
              <h4 className="font-bold text-lg mb-3">Public Libraries</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 text-left">
                <li>• Local history collections</li>
                <li>• Immigration studies</li>
                <li>• Health education section</li>
                <li>• Mathematics resources</li>
              </ul>
            </div>
            
            <div className={`text-center p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="text-4xl mb-4">🎓</div>
              <h4 className="font-bold text-lg mb-3">Educational Institutions</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 text-left">
                <li>• High school math departments</li>
                <li>• Health education programs</li>
                <li>• History and social studies</li>
                <li>• Immigrant student resources</li>
              </ul>
            </div>
            
            <div className={`text-center p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="text-4xl mb-4">📖</div>
              <h4 className="font-bold text-lg mb-3">Bookstores</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 text-left">
                <li>• Local author section</li>
                <li>• Educational books</li>
                <li>• Memoir and biography</li>
                <li>• Health and wellness</li>
              </ul>
            </div>
          </div>
          
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-blue-900/30' : 'bg-blue-100'} text-center`}>
            <p className="text-blue-800 dark:text-blue-300 font-medium">
              Complete collection available for libraries, schools, and organizations
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Display;