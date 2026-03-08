import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Certifications = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const certifications = [
    {
      id: 1,
      title: 'Developing Back-End Apps with Node.js and Express',
      issuer: 'IBM',
      date: 'January 2026',
      category: 'Software Engineering',
      color: 'from-blue-500 to-blue-400',
      image: '/certificates/nodejs-express.png',
    },
    {
      id: 2,
      title: 'Developing Front-End Apps with React',
      issuer: 'IBM',
      date: 'January 2026',
      category: 'Software Engineering',
      color: 'from-cyan-500 to-blue-500',
      image: '/certificates/react-frontend.png',
    },
    {
      id: 3,
      title: 'Introduction to HTML, CSS, & JavaScript',
      issuer: 'IBM',
      date: 'October 2025',
      category: 'Software Engineering',
      color: 'from-orange-500 to-yellow-400',
      image: '/certificates/html-css-js.png',
    },
    {
      id: 4,
      title: 'Getting Started with Git and GitHub',
      issuer: 'IBM',
      date: 'November 2025',
      category: 'Software Engineering',
      color: 'from-gray-600 to-gray-400',
      image: '/certificates/git-github.png',
    },
    {
      id: 5,
      title: 'ChatGPT Prompt Engineering for Developers',
      issuer: 'DeepLearning.AI',
      date: 'June 2024',
      category: 'AI & Machine Learning',
      color: 'from-green-500 to-teal-400',
      image: '/certificates/chatgpt-prompt.png',
    },
    {
      id: 6,
      title: 'Build a Free Website with WordPress',
      issuer: 'Coursera Project Network',
      date: 'July 2025',
      category: 'Software Engineering',
      color: 'from-indigo-500 to-purple-500',
      image: '/certificates/wordpress.png',
    },
    {
      id: 7,
      title: 'Web Development Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: 'September 2025',
      category: 'Software Engineering',
      color: 'from-blue-600 to-blue-400',
      image: '/certificates/web-fundamentals.png',
    },
    {
      id: 8,
      title: 'AI-Driven Multimodal Evaluation of Communication Skills in Virtual Interviews',
      issuer: 'AMLTA\'25 Conference - Springer',
      date: 'August 2025',
      category: 'AI & Machine Learning',
      color: 'from-emerald-500 to-green-400',
      image: '/certificates/amlta-conference.png',
    },
    {
      id: 9,
      title: 'Introduction to Software Engineering',
      issuer: 'IBM',
      date: 'October 2025',
      category: 'Software Engineering',
      color: 'from-purple-500 to-indigo-500',
      image: '/certificates/software-engineering.png',
    },
    {
      id: 10,
      title: 'Introduction to Cloud Computing',
      issuer: 'IBM',
      date: 'October 2025',
      category: 'Cloud & DevOps',
      color: 'from-sky-500 to-blue-500',
      image: '/certificates/cloud-computing.png',
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % certifications.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentCert = certifications[currentIndex];

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-[#0B0F19] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              Certifications
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Professional certifications and training programs that strengthened my skills in software development, AI integration, cloud technologies, and modern web engineering.
          </p>
        </motion.div>

        {/* Slideshow Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Main Slideshow */}
          <div className="relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-sm overflow-hidden">
            {/* Gradient glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentCert.color} opacity-5`} />

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-center">
              {/* Certificate Image */}
              <div className="relative w-full lg:w-2/3">
                <AnimatePresence mode="wait" custom={currentIndex}>
                  <motion.div
                    key={currentIndex}
                    custom={currentIndex}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10"
                  >
                    <img
                      src={currentCert.image}
                      alt={currentCert.title}
                      className="w-full h-full object-contain p-4"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    {/* Placeholder if image not found */}
                    <div className="hidden absolute inset-0 items-center justify-center bg-gradient-to-br from-white/5 to-white/10 flex-col gap-3">
                      <svg className="w-16 h-16 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-gray-500 text-sm">Certificate Image</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Certificate Info */}
              <div className="w-full lg:w-1/3 text-center lg:text-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Category Badge */}
                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r ${currentCert.color} text-white mb-4`}>
                      {currentCert.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                      {currentCert.title}
                    </h3>

                    {/* Issuer & Date */}
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Issued by <span className="text-gray-900 dark:text-white font-medium">{currentCert.issuer}</span>
                    </p>
                    <p className="text-gray-500 text-sm mb-6">
                      {currentCert.date}
                    </p>

                    {/* Counter */}
                    <div className="flex items-center justify-center lg:justify-start gap-2 text-gray-500 dark:text-gray-500">
                      <span className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${currentCert.color}`}>
                        {String(currentIndex + 1).padStart(2, '0')}
                      </span>
                      <span>/</span>
                      <span>{String(certifications.length).padStart(2, '0')}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20 hover:border-purple-500/50 transition-all duration-300 z-20"
              aria-label="Previous certificate"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20 hover:border-purple-500/50 transition-all duration-300 z-20"
              aria-label="Next certificate"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Bottom gradient line */}
            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${currentCert.color}`} />
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {certifications.map((cert, index) => (
              <button
                key={cert.id}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? `bg-gradient-to-r ${currentCert.color} scale-125`
                    : 'bg-gray-300 dark:bg-white/20 hover:bg-gray-400 dark:hover:bg-white/40'
                }`}
                aria-label={`Go to certificate ${index + 1}`}
              />
            ))}
          </div>

          {/* Thumbnail Preview */}
          <div className="hidden md:flex justify-center gap-3 mt-8 overflow-x-auto pb-2">
            {certifications.map((cert, index) => (
              <motion.button
                key={cert.id}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex
                    ? 'border-purple-500 shadow-lg shadow-purple-500/25'
                    : 'border-gray-200 dark:border-white/10 opacity-50 hover:opacity-100'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-20`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Bottom text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-gray-500 text-sm">
            Continuously learning and growing through professional development
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;