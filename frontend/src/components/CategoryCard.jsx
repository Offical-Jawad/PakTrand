import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';

export const CategoryCard = ({ category }) => {
  const { lang } = useLanguage();
  if (!category) return null;

  const displayName = lang === 'ur' ? category.nameUr : category.nameEn;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group"
    >
      <Link
        to={category.path || `/search?category=${category.slug}`}
        className="block p-5 bg-white dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl hover:border-pakgreen-500/30 transition-all duration-300"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-pakgreen-600 dark:text-pakgreen-400 flex items-center justify-center text-xl group-hover:scale-110 group-hover:bg-pakgreen-600 group-hover:text-white transition-all duration-300 shadow-sm">
            <FontAwesomeIcon icon={category.icon} />
          </div>
          <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-navy-800 px-2.5 py-1 rounded-full">
            {category.count}
          </span>
        </div>

        <h3 className="font-bold text-base text-gray-900 dark:text-white group-hover:text-pakgreen-600 dark:group-hover:text-pakgreen-400 transition-colors mb-1">
          {displayName}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mb-3">
          {category.desc}
        </p>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-pakgreen-600 dark:text-pakgreen-400">
          <span>{lang === 'ur' ? 'دریافت کریں' : 'Explore'}</span>
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-[10px] rtl:rotate-180 transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform"
          />
        </div>
      </Link>
    </motion.div>
  );
};
