import React from 'react';
import { motion } from 'framer-motion';

const Research = () => {
  const publications = [
    {
      title: 'Comparative Analysis of Custom CNN Architecture and MobileNet for Deepfake Image Detection',
      conference: 'AISI 2025',
      publisher: 'Springer',
      status: 'Published',
      link: 'https://link.springer.com/chapter/10.1007/978-3-031-81308-5_6',
      year: '2025',
    },
    {
      title: 'AI-Driven Multimodal Evaluation of Communication Skills in Virtual Interviews',
      conference: 'AMLTA25',
      publisher: 'Springer',
      status: 'Published',
      link: 'https://link.springer.com/chapter/10.1007/978-3-032-07336-5_2',
      year: '2025',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="research" className="py-20 bg-gray-50 dark:bg-[#0B0F19] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Research &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Publications
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Peer-reviewed research contributions in AI and Computer Vision
          </p>
        </motion.div>

        {/* Publications */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-6"
        >
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.3 }}
              className="group"
            >
              <div className="relative p-6 md:p-8 bg-white dark:bg-gradient-to-r dark:from-white/5 dark:to-white/[0.02] backdrop-blur-sm border border-gray-200 dark:border-white/10 rounded-xl hover:border-purple-500/30 transition-all duration-300">
                {/* Publication number */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>

                <div className="md:pl-6">
                  {/* Status badge */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      pub.status === 'Published' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {pub.status}
                    </span>
                    <span className="text-gray-500 dark:text-gray-500 text-sm">{pub.year}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300 leading-relaxed">
                    {pub.title}
                  </h3>

                  {/* Meta info */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-5 text-sm">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span className="text-gray-600 dark:text-gray-400">
                        Conference: <span className="text-purple-400 font-medium">{pub.conference}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span className="text-gray-600 dark:text-gray-400">
                        Publisher: <span className="text-cyan-400 font-medium">{pub.publisher}</span>
                      </span>
                    </div>
                  </div>

                  {/* View Paper Button */}
                  <motion.a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-lg hover:from-cyan-500/20 hover:to-purple-500/20 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Paper
                  </motion.a>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-xl">
                  <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-purple-500/10 to-transparent transform rotate-45 translate-x-14 -translate-y-14" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Academic note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-10"
        >
          All publications are peer-reviewed and indexed in major academic databases
        </motion.p>
      </div>
    </section>
  );
};

export default Research;
