import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeart,
  faBuilding,
  faCartShopping,
  faSliders,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faTrash,
  faUtensils,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import { Breadcrumb } from '../components/Breadcrumb';
import favoritesData from '../services/favoritesData';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const Favorites = () => {
  const { lang, isRTL } = useLanguage();
  const { success } = useToast();
  const [activeTab, setActiveTab] = useState('all');
  const [savedItems, setSavedItems] = useState([]);

  const loadItems = () => {
    setSavedItems(favoritesData.getAll());
  };

  useEffect(() => {
    loadItems();
    const handleUpdate = () => loadItems();
    window.addEventListener('paktrend_favorites_updated', handleUpdate);
    return () => window.removeEventListener('paktrend_favorites_updated', handleUpdate);
  }, []);

  const handleRemove = (id, type) => {
    favoritesData.remove(id, type);
    loadItems();
    success(lang === 'ur' ? 'محفوظ کردہ لسٹ سے ہٹا دیا گیا' : 'Removed from saved items');
  };

  const getFilteredItems = () => {
    if (activeTab === 'all') return savedItems;
    return savedItems.filter(item => (item.type || 'business').toLowerCase() === activeTab.toLowerCase());
  };

  const filtered = getFilteredItems();

  const tabs = [
    { id: 'all', label: lang === 'ur' ? 'تمام' : 'All', count: savedItems.length, icon: faHeart },
    { id: 'business', label: lang === 'ur' ? 'کاروبار' : 'Businesses', count: savedItems.filter(i => (i.type || 'business') === 'business').length, icon: faBuilding },
    { id: 'product', label: lang === 'ur' ? 'پراڈکٹس' : 'Products', count: savedItems.filter(i => i.type === 'product').length, icon: faCartShopping },
    { id: 'restaurant', label: lang === 'ur' ? 'ریسٹورنٹس' : 'Food', count: savedItems.filter(i => i.type === 'restaurant').length, icon: faUtensils },
    { id: 'service', label: lang === 'ur' ? 'سروسز' : 'Services', count: savedItems.filter(i => i.type === 'service').length, icon: faSliders }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'محفوظ کردہ لسٹ' : "Saved Favorites" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white flex items-center gap-2.5">
            <FontAwesomeIcon icon={faHeart} className="text-red-500 animate-pulse" />
            <span>{lang === 'ur' ? 'محفوظ کردہ لسٹنگز' : 'Saved Favorites & Bookmarks'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            {lang === 'ur'
              ? 'آپ کی بُک مارک کردہ دکانیں، پراڈکٹس اور سروسز کسی بھی وقت ایک کلک پر دستیاب ہیں۔'
              : 'Access your bookmarked businesses, products, and services anytime.'}
          </p>
        </div>

        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-full border border-emerald-500/20 self-start sm:self-auto">
          {savedItems.length} {lang === 'ur' ? 'محفوظ آئٹمز' : 'Saved Items Total'}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-semibold">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-2xl whitespace-nowrap cursor-pointer transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-pakgreen-600 text-white font-bold shadow-md shadow-emerald-700/20'
                : 'bg-white dark:bg-navy-900 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-navy-800 hover:bg-gray-50'
            }`}
          >
            <FontAwesomeIcon icon={tab.icon} className="text-xs" />
            <span>{tab.label}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-500'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grid of Saved Items */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={`${item.type || 'biz'}-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-navy-800">
                    <img
                      src={item.image_url || item.image || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800'}
                      alt={item.title || item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                      <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold rounded-xl uppercase">
                        {item.type || 'Business'}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id, item.type)}
                      className="absolute top-3 right-3 rtl:right-auto rtl:left-3 w-8 h-8 rounded-full bg-red-500/80 hover:bg-red-600 text-white flex items-center justify-center text-xs transition-colors shadow cursor-pointer"
                      title="Remove from saved"
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>

                  {/* Body Details */}
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                      {item.category || 'Directory'}
                    </span>
                    <h3 className="font-extrabold text-base text-gray-900 dark:text-white line-clamp-1">
                      {item.title || item.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      📍 {item.city || 'Pakistan'} {item.price ? `• ${typeof item.price === 'number' ? `PKR ${item.price.toLocaleString()}` : item.price}` : ''}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to={item.type === 'product' ? `/product/${item.id}` : item.type === 'restaurant' ? `/restaurant/${item.id}` : `/business/${item.id}`}
                    className="w-full py-2.5 bg-gray-100 dark:bg-navy-800 hover:bg-emerald-600 hover:text-white rounded-xl text-xs font-bold text-gray-800 dark:text-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{lang === 'ur' ? 'صفحہ دیکھیں' : 'View Details'}</span>
                    <FontAwesomeIcon icon={isRTL ? faHeart : faArrowRight} className="text-[10px]" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-navy-900 rounded-3xl p-8 border border-gray-100 dark:border-navy-800 space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-navy-800 text-red-400 mx-auto flex items-center justify-center text-2xl">
            <FontAwesomeIcon icon={faHeart} />
          </div>
          <h3 className="font-black text-lg text-gray-900 dark:text-white">
            {lang === 'ur' ? 'کوئی محفوظ کردہ لسٹنگ نہیں' : 'No saved items in this category'}
          </h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            {lang === 'ur'
              ? 'کسی بھی کاروبار یا پروڈکٹ پر دل (Heart) کے آئیکن پر کلک کریں تاکہ وہ یہاں محفوظ ہو جائے۔'
              : 'Click the heart icon on any business, product, or deal card across PakTrend to save it here for later.'}
          </p>
          <Link
            to="/businesses"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white text-xs font-extrabold shadow-md transition-all mt-2"
          >
            <span>{lang === 'ur' ? 'کاروبار دریافت کریں' : 'Explore All Listings'}</span>
            <FontAwesomeIcon icon={faArrowRight} className="text-xs rtl:rotate-180" />
          </Link>
        </div>
      )}
    </div>
  );
};
