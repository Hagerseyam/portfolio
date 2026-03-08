import React from 'react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const milestones = [
    {
      step: '01',
      title: 'National Competition',
      description: 'Competed among 28 teams from universities across Egypt',
      icon: '🏁',
    },
    {
      step: '02',
      title: '1st Place Winner',
      description: 'Won first place in the national phase of Huawei ICT Innovation',
      icon: '🥇',
    },
    {
      step: '03',
      title: 'Regional Finals',
      description: 'Represented Egypt competing against African countries',
      icon: '🌍',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-[#0B0F19] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Achievements
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full" />
        </motion.div>

        {/* Main Achievement Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative mb-16"
        >
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-transparent border border-yellow-500/20 overflow-hidden">
            {/* Trophy Icon */}
            <motion.div
              initial={{ rotate: -10, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
              className="absolute top-6 right-6 md:top-10 md:right-10"
            >
              <div className="text-6xl md:text-8xl opacity-20">🏆</div>
            </motion.div>

            {/* Content */}
            <div className="relative z-10">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full mb-6"
              >
                <span className="text-yellow-400 text-2xl">🏆</span>
                <span className="text-yellow-400 font-semibold text-sm">Featured Achievement</span>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
              >
                Huawei ICT Innovation
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Competition
                </span>
              </motion.h3>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="text-gray-600 dark:text-gray-400 text-lg mb-6 max-w-xl"
              >
                Developed MetaHire — an AI-powered interview platform that secured first place nationally
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-wrap gap-6"
              >
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-yellow-400">1st</div>
                  <div className="text-gray-400 text-sm">Place</div>
                </div>
                <div className="w-px h-16 bg-white/10 hidden sm:block" />
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">28</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">Teams</div>
                </div>
                <div className="w-px h-16 bg-gray-200 dark:bg-white/10 hidden sm:block" />
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">🇪🇬</div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">Egypt</div>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 via-orange-500 to-transparent" />
          </div>
        </motion.div>

        {/* Timeline Journey */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <h4 className="text-xl font-semibold text-gray-700 dark:text-gray-300 text-center mb-10">The Journey</h4>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-yellow-500/50 via-orange-500/50 to-transparent transform -translate-x-1/2 hidden md:block" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex items-center gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="inline-block p-5 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl hover:border-yellow-500/30 transition-all duration-300"
                    >
                      <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                        <span className="text-2xl">{milestone.icon}</span>
                        <span className="text-yellow-400 font-mono text-sm">{milestone.step}</span>
                      </div>
                      <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{milestone.title}</h5>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{milestone.description}</p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      className="w-4 h-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/30"
                    />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Project highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-6 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl"
        >
          <p className="text-gray-600 dark:text-gray-400">
            Project: <span className="text-cyan-400 font-semibold">MetaHire AI Interview Platform</span>
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
            An AI-powered virtual interview system analyzing facial expressions, sentiment, and communication skills
          </p>
        </motion.div>

        {/* GDSC Instructor Achievement Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="relative mt-16"
        >
          <div className="relative p-8 md:p-10 rounded-2xl bg-gradient-to-br from-blue-500/10 via-green-500/5 to-transparent border border-blue-500/20 overflow-hidden hover:border-blue-500/40 transition-all duration-300">
            {/* Graduation Cap Icon */}
            <motion.div
              initial={{ rotate: 10, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              viewport={{ once: true }}
              className="absolute top-6 right-6 md:top-8 md:right-8"
            >
              <svg
                className="w-16 h-16 md:w-24 md:h-24 text-blue-500/20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
              </svg>
            </motion.div>

            {/* Content */}
            <div className="relative z-10">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full mb-5"
              >
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" />
                </svg>
                <span className="text-blue-400 font-semibold text-sm">Leadership & Teaching</span>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2"
              >
                Google Developer Student Club
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                viewport={{ once: true }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 font-semibold text-lg mb-5"
              >
                Web Development Instructor
              </motion.p>

              {/* Content Points */}
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="space-y-3"
              >
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Mentored students in frontend development using <span className="text-gray-900 dark:text-white">HTML, CSS, and JavaScript</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Created educational coding tutorials and <span className="text-gray-900 dark:text-white">technical learning content</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Led hands-on workshops to help students <span className="text-gray-900 dark:text-white">build real-world web projects</span>
                  </span>
                </li>
              </motion.ul>
            </div>

            {/* Decorative gradient line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-green-500 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
