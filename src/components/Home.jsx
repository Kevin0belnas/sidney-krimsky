import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Download, BookOpen, MapPin, GraduationCap, Users, Globe, Award, Star, TrendingUp } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const Home = ({ stats, darkMode, smoothScrollTo }) => {
  const authorInfo = {
    name: "Sidney Krimsky",
    title: "Author & Visionary",
    bio: "An autobiographical memoir of Sidney Krimsky who was born and grew up in Brooklyn and then lived for 55 years in California, Cambridge and Brookline, MA. He worked in many high tech organizations including Polaroid Corp. and the DoD.",
    bioExtended: "The book explores European family background, childhood memories of Coney Island, engineering challenges during the Cold War era, marriage to Dorothy Goldstein, participation in ethical social issues, family challenges, employment by the DoD, and reflections over seven decades.",
    education: [
      "Engineering/Physics, CCNY",
      "MSME & MBA, Northeastern University",
      "Professional Engineering License from the State Board of Engineers"
    ],
    family: {
      spouse: "Dorothy Goldstein (married 1966)",
      children: "Alec, Naomi, and Jonathan"
    },
    achievements: [
      { icon: <BookOpen />, value: "5", label: "Published Books" },
      { icon: <Globe />, value: "50+", label: "Years Experience" },
      { icon: <Award />, value: "PEng", label: "Licensed Engineer" },
      { icon: <Users />, value: "3", label: "Generations" },
      { icon: <Star />, value: "55+", label: "Years in Tech" },
      { icon: <TrendingUp />, value: "7", label: "Decades of Stories" }
    ],
    currentRole: "Currently residing in West Hempstead, NY, Sidney continues to reflect on a lifetime of experiences spanning engineering, family, and social change through his literary works.",
    books: [
      "Great-Grandma Rose Krimsky",
      "Leaving Mother Russia",
      "From Brooklyn, NY to Brookline, MA",
      "Blood Testing Results and Analysis",
      "Untaught Math: In Many High Schools"
    ]
  };

  return (
    <section id="home" className="relative overflow-hidden py-20 px-4">
      <div className="container mx-auto relative z-10">
        {/* Author Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-6xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} className="text-blue-600 dark:text-blue-400" />
            <span className="text-blue-700 dark:text-blue-600 font-medium">Author • Engineer • Memoirist</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {authorInfo.name}
            </span>
          </h1>
          
          <div className={`text-lg md:text-xl mb-6 max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
              <span className="flex items-center gap-2">
                <MapPin size={18} />
                Brooklyn → California → Massachusetts
              </span>
            </div>
          </div>

          {/* Updated Bio with justified text */}
          <div className={`text-lg md:text-xl mb-10 max-w-4xl mx-auto leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'} text-justify`}>
            <p className="mb-4">
              {authorInfo.bio}
            </p>
            <p>
              {authorInfo.bioExtended}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => smoothScrollTo('books')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 group"
            >
              Explore All 5 Books
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>
        </motion.div>

        {/* Author Profile Section - Combined from About */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Author Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-20"></div>
              <div className={`relative ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-white to-gray-100'} rounded-2xl p-1 shadow-2xl`}>
                <div className={`${darkMode ? 'bg-gradient-to-br from-blue-900/20 to-purple-900/20' : 'bg-gradient-to-br from-blue-50/50 to-purple-50/50'} rounded-xl p-8`}>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
                      <div className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center`}>
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          SK
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {authorInfo.name}
                      </h3>
                      <p className={`${darkMode ? 'text-blue-300' : 'text-blue-600'} font-medium`}>{authorInfo.title}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    {authorInfo.achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className={`text-center p-4 rounded-xl backdrop-blur-sm ${darkMode ? 'bg-gray-900/50 text-gray-200' : 'bg-white/80 text-gray-800'} shadow-md`}
                      >
                        <div className={`mb-2 flex justify-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                          {achievement.icon}
                        </div>
                        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          {achievement.value}
                        </div>
                        <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {achievement.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Author Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`space-y-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
            >
              <div>
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Academic Pedigree
                </h3>
                <ul className="space-y-3">
                  {authorInfo.education.map((edu, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex-shrink-0"></div>
                      <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{edu}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Author Details Grid */}
              <div className={`grid md:grid-cols-2 gap-6 p-6 rounded-2xl ${darkMode ? 'bg-gray-800/40' : 'bg-gray-50/80'} backdrop-blur-sm`}>
                <div className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-3">
                    <GraduationCap className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Education</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {authorInfo.education[0]}<br />
                    {authorInfo.education[1]}
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-3">
                    <Users className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">Family</h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Married to {authorInfo.family.spouse}<br />
                    Children: {authorInfo.family.children}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Current Endeavors
                </h3>
                <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'} text-justify`}>
                  {authorInfo.currentRole}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto p-6 rounded-2xl ${darkMode ? 'bg-gray-800/50' : 'bg-white/80'} backdrop-blur-sm shadow-xl`}
        >
          {Object.entries(stats).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                <AnimatedCounter end={value} suffix={key === 'booksSold' ? 'K+' : key === 'awards' ? '' : '+'} />
              </div>
              <p className={`mt-2 font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {key === 'booksSold' ? 'Books Sold' : 
                 key === 'awards' ? 'Literary Awards' :
                 key === 'yearsWriting' ? 'Years Writing' : 
                 'Publications'}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="hidden lg:block">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            style={{
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 3) * 10}%`,
            }}
          >
            <div className={`w-12 h-16 rounded-lg shadow-2xl transform rotate-12 bg-gradient-to-br ${[
              'from-blue-400 to-blue-600',
              'from-purple-400 to-purple-600',
              'from-pink-400 to-pink-600',
              'from-green-400 to-green-600',
              'from-orange-400 to-orange-600'
            ][i % 5]}`}></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Home;