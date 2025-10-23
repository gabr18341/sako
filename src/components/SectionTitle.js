'use client';

import { motion } from 'framer-motion';

const SectionTitle = ({ 
  title, 
  subtitle, 
  description, 
  centered = true, 
  className = '',
  titleClassName = '',
  subtitleClassName = '',
  descriptionClassName = ''
}) => {
  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={titleVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      {subtitle && (
        <motion.p
          variants={titleVariants}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`text-blue-600 font-semibold text-sm uppercase tracking-wide mb-2 ${subtitleClassName}`}
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.h2
        variants={titleVariants}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${titleClassName}`}
      >
        {title}
      </motion.h2>
      
      {description && (
        <motion.p
          variants={titleVariants}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`text-gray-600 text-lg leading-relaxed max-w-3xl ${centered ? 'mx-auto' : ''} ${descriptionClassName}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};

// Variant for hero sections
export const HeroTitle = ({ title, subtitle, description, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: "easeOut" }}
    className={`text-center ${className}`}
  >
    <motion.h1
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.2 }}
      className="text-5xl md:text-6xl lg:text-7xl font-bold gradient-hero bg-clip-text text-transparent mb-6"
    >
      {title}
    </motion.h1>
    
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6"
      >
        {subtitle}
      </motion.p>
    )}
    
    {description && (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto"
      >
        {description}
      </motion.p>
    )}
  </motion.div>
);

// Variant for page headers
export const PageTitle = ({ title, breadcrumb, className = '' }) => (
  <div className={`bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {breadcrumb && (
        <nav className="mb-4">
          <ol className="flex items-center space-x-2 text-blue-100">
            {breadcrumb.map((item, index) => (
              <li key={index} className="flex items-center">
                {index > 0 && (
                  <svg className="w-4 h-4 mx-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                <span className={index === breadcrumb.length - 1 ? 'text-white font-medium' : 'hover:text-white transition-colors duration-200'}>
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </nav>
      )}
      
      <motion.h1
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold"
      >
        {title}
      </motion.h1>
    </div>
  </div>
);

export default SectionTitle;