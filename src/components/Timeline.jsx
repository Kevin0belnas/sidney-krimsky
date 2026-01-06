import React from 'react';
import { motion } from 'framer-motion';
import { Book, Award, Globe, TrendingUp } from 'lucide-react';

const Timeline = ({ books }) => {
  const timelineEvents = books.map((book, index) => ({
    ...book,
    icon: <Book className="text-white" size={20} />,
    milestone: index === 0 ? "Debut" : 
               index === 2 ? "Breakthrough" : 
               index === 4 ? "Latest" : "Success",
  }));

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-red-500"></div>
      
      {timelineEvents.map((event, index) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          className={`flex items-center justify-between mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
        >
          <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-12' : 'text-left pl-12'}`}>
            <div className="inline-block bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-full ${event.coverColor}`}>
                  {event.icon}
                </div>
                <div>
                  <span className={`text-sm font-bold ${event.textColor} px-3 py-1 rounded-full`}>
                    {event.milestone}
                  </span>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-2">{event.title}</h4>
              <p className="text-gray-600 mb-3">{event.year}</p>
              <p className="text-sm text-gray-500">{event.description.substring(0, 100)}...</p>
            </div>
          </div>
          
          {/* Timeline node */}
          <div className="relative z-10">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
              <span className="text-white font-bold">{event.id}</span>
            </div>
          </div>
          
          <div className="w-5/12"></div>
        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;