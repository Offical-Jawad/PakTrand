import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding,
  faCartShopping,
  faSliders,
  faUtensils,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faGraduationCap,
  faHeartPulse,
  faHotel,
  faLaptopCode,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';

export default function CategoryGrid() {
  const { lang, isRTL } = useLanguage();

  const categories = [
    {
      id: 'businesses',
      nameEn: 'Businesses & Shops',
      nameUr: 'کاروبار و دکانیں',
      count: '14,200+',
      icon: faBuilding,
      color: 'from-emerald-500 to-teal-700',
      bgLight: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      path: '/businesses'
    },
    {
      id: 'products',
      nameEn: 'Products & Marketplace',
      nameUr: 'پراڈکٹس و مارکیٹ',
      count: '48,000+',
      icon: faCartShopping,
      color: 'from-blue-500 to-indigo-700',
      bgLight: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      path: '/products'
    },
    {
      id: 'services',
      nameEn: 'Services & Experts',
      nameUr: 'سروسز و ماہرین',
      count: '9,500+',
      icon: faSliders,
      color: 'from-amber-500 to-orange-700',
      bgLight: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      path: '/services'
    },
    {
      id: 'restaurants',
      nameEn: 'Food & Restaurants',
      nameUr: 'فوڈ و ریسٹورنٹس',
      count: '7,400+',
      icon: faUtensils,
      color: 'from-rose-500 to-red-700',
      bgLight: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      path: '/restaurants'
    },
    {
      id: 'jobs',
      nameEn: 'Jobs & Careers',
      nameUr: 'ملازمتیں و کیریئر',
      count: '4,100+',
      icon: faBriefcase,
      color: 'from-purple-500 to-indigo-700',
      bgLight: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
      path: '/jobs'
    },
    {
      id: 'property',
      nameEn: 'Property & Real Estate',
      nameUr: 'پراپرٹی و مکانات',
      count: '16,800+',
      icon: faHouse,
      color: 'from-teal-500 to-emerald-700',
      bgLight: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      path: '/property'
    },
    {
      id: 'vehicles',
      nameEn: 'Cars, Bikes & Auto',
      nameUr: 'گاڑیاں اور بائیکس',
      count: '11,200+',
      icon: faCar,
      color: 'from-sky-500 to-blue-700',
      bgLight: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      path: '/vehicles'
    },
    {
      id: 'deals',
      nameEn: 'Deals & Discounts',
      nameUr: 'ڈیلز و بچت آفرز',
      count: '1,800+',
      icon: faTag,
      color: 'from-amber-500 to-yellow-600',
      bgLight: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      path: '/deals'
    },
    {
      id: 'education',
      nameEn: 'Education & Academies',
      nameUr: 'تعلیم و اکیڈمیز',
      count: '2,900+',
      icon: faGraduationCap,
      color: 'from-indigo-500 to-blue-700',
      bgLight: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      path: '/services?cat=education'
    },
    {
      id: 'healthcare',
      nameEn: 'Doctors & Clinics',
      nameUr: 'ڈاکٹرز و ہسپتال',
      count: '3,200+',
      icon: faHeartPulse,
      color: 'from-red-500 to-pink-700',
      bgLight: 'bg-red-500/10 text-red-600 dark:text-red-400',
      path: '/services?cat=healthcare'
    },
    {
      id: 'hotels',
      nameEn: 'Hotels & Tourism',
      nameUr: 'ہوٹل و سیاحت',
      count: '1,100+',
      icon: faHotel,
      color: 'from-cyan-500 to-teal-700',
      bgLight: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
      path: '/businesses?cat=hotels'
    },
    {
      id: 'freelancers',
      nameEn: 'IT & Freelancers',
      nameUr: 'آئی ٹی و فری لانسرز',
      count: '5,600+',
      icon: faLaptopCode,
      color: 'from-emerald-500 to-green-700',
      bgLight: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      path: '/services?cat=tech'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
            {lang === 'ur' ? 'اہم کیٹیگریز' : 'Explore by Category'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
            {lang === 'ur' ? 'تمام بنیادی شعبہ جات' : 'Featured Marketplace Sectors'}
          </h2>
        </div>

        <Link
          to="/search"
          className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1.5"
        >
          <span>{lang === 'ur' ? 'تمام کیٹیگریز' : 'View all 120+'}</span>
          <FontAwesomeIcon icon={faArrowRight} className="text-[10px] rtl:rotate-180" />
        </Link>
      </div>

      {/* Grid: 2 cols on mobile, 4 on tablet, 6 on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              to={cat.path}
              className="group block p-4 bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 text-center relative overflow-hidden h-full flex flex-col justify-between items-center"
            >
              {/* Subtle top glow bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity from-emerald-500 to-amber-500" />

              {/* Icon Container */}
              <div className={`w-14 h-14 rounded-2xl ${cat.bgLight} flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <FontAwesomeIcon icon={cat.icon} />
              </div>

              {/* Text Info */}
              <div className="space-y-1">
                <h3 className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {lang === 'ur' ? cat.nameUr : cat.nameEn}
                </h3>
                <span className="text-[10px] sm:text-[11px] font-semibold text-gray-400 dark:text-gray-500 block">
                  {cat.count} {lang === 'ur' ? 'آئٹمز' : 'listings'}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
