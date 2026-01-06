import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen } from 'lucide-react';

const CTA = ({ darkMode, smoothScrollTo }) => {
  return (
    <section id="newsletter" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1">
            <div className="bg-gray-900 rounded-3xl p-12">
              <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Dive Deeper?
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                Join 50,000+ readers who've transformed their understanding of technology through Sidney's work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => smoothScrollTo('books')}
                  className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3"
                >
                  <BookOpen size={20} />
                  Start Reading Now
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => smoothScrollTo('contact')}
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
                >
                  Schedule Interview
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;