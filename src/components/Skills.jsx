import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      color: 'cyan',
      skills: [
        { name: 'React', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'TailwindCSS', level: 95 },
        { name: 'Framer Motion', level: 80 },
      ],
    },
    {
      title: 'Backend',
      color: 'green',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Express', level: 88 },
        { name: 'Flask', level: 85 },
        { name: 'REST APIs', level: 92 },
      ],
    },
    {
      title: 'AI & Data',
      color: 'purple',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'TensorFlow', level: 75 },
        { name: 'DeepSeek API', level: 85 },
        { name: 'ChatGPT API', level: 88 },
        { name: 'Sentiment Analysis', level: 80 },
      ],
    },
    {
      title: 'Databases',
      color: 'orange',
      skills: [
        { name: 'MongoDB', level: 88 },
        { name: 'MySQL', level: 85 },
      ],
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: { bar: 'from-cyan-400 to-cyan-600', text: 'text-cyan-400', dot: 'bg-cyan-400' },
      green: { bar: 'from-green-400 to-green-600', text: 'text-green-400', dot: 'bg-green-400' },
      purple: { bar: 'from-purple-400 to-purple-600', text: 'text-purple-400', dot: 'bg-purple-400' },
      orange: { bar: 'from-orange-400 to-orange-600', text: 'text-orange-400', dot: 'bg-orange-400' },
    };
    return colors[color];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-[#0B0F19] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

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
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        {/* Skills Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => {
            const colorClasses = getColorClasses(category.color);
            return (
              <motion.div
                key={categoryIndex}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="relative"
              >
                {/* Category Title */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-3 mb-8"
                >
                  <div className={`w-3 h-3 rounded-full ${colorClasses.dot}`} />
                  <h3 className={`text-2xl font-bold ${colorClasses.text}`}>
                    {category.title}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-gray-300 dark:from-white/20 to-transparent" />
                </motion.div>

                {/* Skills Bars */}
                <div className="space-y-5 pl-6 border-l border-gray-200 dark:border-white/10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      variants={itemVariants}
                      className="relative"
                    >
                      {/* Connector dot */}
                      <div className={`absolute -left-[25px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${colorClasses.dot} opacity-50`} />
                      
                      {/* Skill item */}
                      <div className="group">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-600 dark:text-gray-300 font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                          <span className={`text-sm ${colorClasses.text} opacity-70`}>
                            {skill.level}%
                          </span>
                        </div>
                        
                        {/* Progress bar */}
                        <div className="h-2 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: skillIndex * 0.1, ease: 'easeOut' }}
                            viewport={{ once: true }}
                            className={`h-full bg-gradient-to-r ${colorClasses.bar} rounded-full relative`}
                          >
                            {/* Shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
