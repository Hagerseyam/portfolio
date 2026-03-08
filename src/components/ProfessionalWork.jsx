import React from 'react';
import { motion } from 'framer-motion';

const ProfessionalWork = () => {
  const projects = [
    {
      title: 'Veyora Global',
      description: 'Multi-language corporate website with integrated reservation system.',
      tech: ['Next.js', 'TailwindCSS', 'Booking System', 'Responsive UI'],
      link: 'https://veyoraglobal.com/',
      color: 'cyan',
    },
    {
      title: 'The Highway Company International (USA)',
      description: 'Corporate infrastructure company website showcasing global projects and blog system.',
      tech: ['Next.js', 'SEO Optimization', 'Responsive Design'],
      link: 'https://thehighwaycorp.com/',
      color: 'purple',
    },
    {
      title: 'Eagle Studio',
      description: 'Modern landing page with animated UI and service presentation.',
      tech: ['Next.js', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
      link: 'https://eagle-main.vercel.app/',
      color: 'green',
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: { border: 'border-cyan-500', bg: 'bg-cyan-500', text: 'text-cyan-400', glow: 'shadow-cyan-500/20' },
      purple: { border: 'border-purple-500', bg: 'bg-purple-500', text: 'text-purple-400', glow: 'shadow-purple-500/20' },
      green: { border: 'border-green-500', bg: 'bg-green-500', text: 'text-green-400', glow: 'shadow-green-500/20' },
    };
    return colors[color];
  };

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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="work" className="py-20 bg-gray-50 dark:bg-[#0B0F19] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Real-world projects delivered for clients worldwide
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-green-500/50 transform md:-translate-x-1/2" />

          {projects.map((project, index) => {
            const colorClasses = getColorClasses(project.color);
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    className={`w-4 h-4 rounded-full ${colorClasses.bg} shadow-lg ${colorClasses.glow}`}
                  />
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12 pl-8 md:pl-0' : 'md:pl-12 pl-8 md:pr-0'}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className={`relative p-6 rounded-xl border-l-4 ${colorClasses.border} bg-white dark:bg-white/5 backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300`}
                  >
                    {/* Project number badge */}
                    <div className={`absolute -top-3 ${isEven ? 'right-4' : 'left-4'} px-3 py-1 rounded-full text-xs font-bold ${colorClasses.bg} text-white`}>
                      Client Project
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl md:text-2xl font-bold ${colorClasses.text} mb-3 mt-2`}>
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-white/10 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center gap-2 ${colorClasses.text} hover:underline text-sm font-medium`}
                    >
                      <span>Visit Website</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </motion.a>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProfessionalWork;
