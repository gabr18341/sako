'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// ✳️ تعريف المتغيرات الحركية مرة واحدة فقط
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// ✅ مكون العرض الداخلي CardContent (خارج المكون الرئيسي)
const CardContent = ({
  title,
  description,
  image,
  href,
  category,
  date,
  readTime,
  className = ''
}) => (
  <motion.div
    variants={cardVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group ${className}`}
  >
    {/* Image */}
    {image && (
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {category && (
          <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {category}
          </div>
        )}
      </div>
    )}

    {/* Content */}
    <div className="p-6">
      {/* Meta info */}
      {(date || readTime) && (
        <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
          {date && <span>{date}</span>}
          {readTime && <span>{readTime} دقائق قراءة</span>}
        </div>
      )}

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-gray-600 leading-relaxed mb-4">
          {description}
        </p>
      )}

      {/* Read more link */}
      {href && (
        <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors duration-200">
          <span>اقرأ المزيد</span>
          <svg
            className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </div>
  </motion.div>
);

// ✅ المكون الرئيسي Card
const Card = ({
  title,
  description,
  image,
  href,
  category,
  date,
  readTime,
  className = '',
  variant = 'default'
}) => {
  if (href) {
    return (
      <Link href={href} className="block">
        <CardContent
          title={title}
          description={description}
          image={image}
          href={href}
          category={category}
          date={date}
          readTime={readTime}
          className={className}
        />
      </Link>
    );
  }

  return (
    <CardContent
      title={title}
      description={description}
      image={image}
      category={category}
      date={date}
      readTime={readTime}
      className={className}
    />
  );
};

// ✅ Featured Card variant
export const FeaturedCard = ({ title, description, image, href, className = '' }) => (
  <Card
    title={title}
    description={description}
    image={image}
    href={href}
    variant="featured"
    className={`lg:col-span-2 ${className}`}
  />
);

// ✅ Small Card variant
export const SmallCard = ({ title, description, href, icon, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 group ${className}`}
  >
    {icon && (
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors duration-200">
        {icon}
      </div>
    )}
    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
      {title}
    </h3>
    {description && (
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    )}
    {href && (
      <Link
        href={href}
        className="inline-flex items-center text-blue-600 font-medium mt-3 group-hover:text-blue-700 transition-colors duration-200"
      >
        <span>المزيد</span>
        <svg
          className="w-4 h-4 mr-1 group-hover:translate-x-1 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    )}
  </motion.div>
);

export default Card;
