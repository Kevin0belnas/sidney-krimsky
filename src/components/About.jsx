import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Globe, Award, Users, Star, TrendingUp, Download, ArrowRight } from 'lucide-react';

const About = ({ authorInfo, darkMode }) => {
  return (
    <section id="about" className={`py-20 px-4 ${darkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-1">
                <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-xl p-8">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
                      <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          SK
                        </span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-white">{authorInfo.name}</h3>
                      <p className="text-blue-300">{authorInfo.title}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-8 leading-relaxed">{authorInfo.bio}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {authorInfo.achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className={`text-center p-4 rounded-xl ${darkMode ? 'bg-gray-900/50' : 'bg-white/10'} backdrop-blur-sm`}
                      >
                        <div className="text-blue-400 mb-2 flex justify-center">
                          {achievement.icon}
                        </div>
                        <div className="text-2xl font-bold text-white">{achievement.value}</div>
                        <div className="text-sm text-gray-400 mt-1">{achievement.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`space-y-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
          >
            <div>
              <h3 className="text-3xl font-bold mb-6">Academic Pedigree</h3>
              <ul className="space-y-3">
                {authorInfo.education.map((edu, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                    <span>{edu}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-6">Current Endeavors</h3>
              <p className="whitespace-pre-line leading-relaxed">{authorInfo.currentRole}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-3 group"
            >
              <Download size={20} />
              Download Full Biography
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;