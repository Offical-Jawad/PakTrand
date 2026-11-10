import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFire,
  faChevronLeft,
  faChevronRight,
  faStar,
  faLocationDot,
  faArrowRight,
  faTag,
  faBuilding,
  faCartShopping
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import { BUSINESSES } from '../data/businesses';
import { DEALS } from '../data/deals';
import { PRODUCTS } from '../data/products';

export default function TrendingCarousel() {
  const { lang, isRTL } = useLanguage();
  const { currentCity } = useLocationContext();
  const scrollContainerRef = useRef(null);

  const cityName = lang === 'ur'
    ? (currentCity?.name_ur || 'لاہور')
    : (currentCity?.name_en || 'Lahore');

  // Filter or fall back to high-profile trending items
  const citySlug = (currentCity?.slug || 'lahore').toLowerCase();

  // Combine trending businesses, deals, and products
  const trendingList = [
    {
      id: 'tb-1',
      title: 'Super Asia Group of Industries',
      category: 'Electronics & Appliances',
      type: 'Business',
      icon: faBuilding,
      rating: 4.9,
      reviews: 340,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
      badge: 'Trending #1',
      city: currentCity?.name_en || 'Gujranwala',
      cityUr: currentCity?.name_ur || 'گوجرانوالہ',
      link: '/businesses',
      price: null,
      whatsapp: '923001234567'
    },
    {
      id: 'tb-2',
      title: 'Inverex Nitrox 6kW On-Grid Solar Inverter',
      category: 'Solar Power',
      type: 'Product',
      icon: faCartShopping,
      rating: 4.8,
      reviews: 185,
      image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
      badge: 'Hot Deal',
      city: currentCity?.name_en || 'Lahore',
      cityUr: currentCity?.name_ur || 'لاہور',
      link: '/products',
      price: 'Rs. 245,000',
      whatsapp: '923009876543'
    },
    {
      id: 'tb-3',
      title: 'Shinwari Dera Karahi & BBQ',
      category: 'Traditional Restaurant',
      type: 'Restaurant',
      icon: faBuilding,
      rating: 4.9,
      reviews: 520,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
      badge: 'Popular Food',
      city: currentCity?.name_en || 'Islamabad',
      cityUr: currentCity?.name_ur || 'اسلام آباد',
      link: '/restaurants',
      price: '30% OFF Platter',
      whatsapp: '923125556677'
    },
    {
      id: 'tb-4',
      title: 'Certified Master Electrician & Solar Setup',
      category: 'Emergency Home Service',
      type: 'Service',
      icon: faBuilding,
      rating: 4.9,
      reviews: 210,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800',
      badge: 'Verified Pro',
      city: currentCity?.name_en || 'Karachi',
      cityUr: currentCity?.name_ur || 'کراچی',
      link: '/services',
      price: 'Rs. 1,500 visit',
      whatsapp: '923334445566'
    },
    {
      id: 'tb-5',
      title: 'Toyota Corolla Altis Grande 1.8 2022',
      category: 'Cars & Vehicles',
      type: 'Car',
      icon: faCartShopping,
      rating: 4.8,
      reviews: 95,
      image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800',
      badge: 'Featured Car',
      city: currentCity?.name_en || 'Faisalabad',
      cityUr: currentCity?.name_ur || 'فیصل آباد',
      link: '/vehicles',
      price: 'Rs. 6,850,000',
      whatsapp: '923007788990'
    },
    {
      id: 'tb-6',
      title: 'DHA 1 Kanal Luxury Designer Bungalow',
      category: 'Real Estate Property',
      type: 'Property',
      icon: faBuilding,
      rating: 4.9,
      reviews: 140,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      badge: 'Prime Location',
      city: currentCity?.name_en || 'Lahore',
      cityUr: currentCity?.name_ur || 'لاہور',
      link: '/property',
      price: 'Rs. 7.5 Crore',
      whatsapp: '923002233445'
    }
  ];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
            <FontAwesomeIcon icon={faFire} className="text-amber-500 animate-pulse" />
            <span>{lang === 'ur' ? `ٹرینڈنگ ناؤ • ${cityName}` : `Trending Now in ${cityName}`}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
            {lang === 'ur' ? 'سب سے زیادہ مقبول کاروبار اور ڈیلز' : 'Most Popular Picks & City Trends'}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/search?trending=true"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 hover:underline"
          >
            <span>{lang === 'ur' ? 'سب دیکھیں' : 'See all'}</span>
            <FontAwesomeIcon icon={faArrowRight} className="text-[10px] rtl:rotate-180" />
          </Link>

          {/* Left/Right scroll controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => scroll(isRTL ? 'right' : 'left')}
              className="w-9 h-9 rounded-full bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-navy-800 hover:text-emerald-600 flex items-center justify-center text-xs transition-colors shadow-sm"
              aria-label="Scroll Left"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button
              onClick={() => scroll(isRTL ? 'left' : 'right')}
              className="w-9 h-9 rounded-full bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-navy-800 hover:text-emerald-600 flex items-center justify-center text-xs transition-colors shadow-sm"
              aria-label="Scroll Right"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Snap Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {trendingList.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="snap-start shrink-0 w-[280px] sm:w-[320px] bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 overflow-hidden flex flex-col group"
          >
            {/* Image banner with badge */}
            <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-navy-800">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Badge */}
              <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                <span className="px-2.5 py-1 bg-amber-500 text-white font-extrabold text-[10px] rounded-xl shadow-md uppercase tracking-wider flex items-center gap-1">
                  <FontAwesomeIcon icon={faFire} className="text-[9px]" />
                  <span>{item.badge}</span>
                </span>
              </div>

              {/* City Pill */}
              <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3">
                <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-white font-semibold text-[10px] rounded-xl flex items-center gap-1">
                  <FontAwesomeIcon icon={faLocationDot} className="text-emerald-400 text-[9px]" />
                  <span>{lang === 'ur' ? item.cityUr : item.city}</span>
                </span>
              </div>

              {/* Category tag */}
              <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3">
                <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>

                <div className="flex items-center justify-between text-xs mt-1.5">
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <FontAwesomeIcon icon={faStar} className="text-xs" />
                    <span>{item.rating}</span>
                    <span className="text-gray-400 font-normal text-[11px]">({item.reviews})</span>
                  </div>

                  {item.price && (
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">
                      {item.price}
                    </span>
                  )}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-3 border-t border-gray-100 dark:border-navy-800 flex items-center justify-between gap-2">
                {item.whatsapp && (
                  <a
                    href={`https://wa.me/${item.whatsapp}?text=${encodeURIComponent(`Hi, I saw ${item.title} on PakTrend trending list.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 transition-colors"
                    title="WhatsApp"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                )}

                <Link
                  to={item.link}
                  className="flex-1 py-2 px-3 rounded-xl bg-gray-100 dark:bg-navy-800 hover:bg-emerald-600 hover:text-white text-gray-800 dark:text-gray-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'ur' ? 'تفصیلات' : 'Explore'}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-[10px] rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
