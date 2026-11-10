import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faWandMagicSparkles,
  faBuilding,
  faCartShopping,
  faSliders,
  faUtensils,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faClockRotateLeft,
  faLocationDot,
  faStar,
  faCheckCircle,
  faClock,
  faFilter,
  faXmark,
  faRotateRight
} from '@fortawesome/free-solid-svg-icons';
import { searchApi } from '../services/searchApi';
import { BusinessCard } from '../components/BusinessCard';
import { ProductCard } from '../components/ProductCard';
import { ServiceCard } from '../components/ServiceCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { JobCard } from '../components/JobCard';
import { PropertyCard } from '../components/PropertyCard';
import { VehicleCard } from '../components/VehicleCard';
import { DealCard } from '../components/DealCard';
import { SkeletonGrid } from '../components/SkeletonLoader';
import { Breadcrumb } from '../components/Breadcrumb';
import { CITIES } from '../data/cities';
import VoiceSearchButton from '../components/VoiceSearchButton';
import { useLanguage } from '../context/LanguageContext';

const RECENT_SEARCHES_KEY = 'paktrend_recent_searches_v2';

// Urdu & Roman Urdu synonym map
const URDU_SYNONYMS = {
  'الیکٹریشن': 'electrician electrical',
  'bijli': 'electrician electrical',
  'bijli wala': 'electrician',
  'کھانا': 'restaurant food karahi',
  'khana': 'restaurant food',
  'ریسٹورنٹ': 'restaurant cafe dining',
  'گاڑی': 'car vehicle toyota honda',
  'gaari': 'car vehicle',
  'مکان': 'property house flat plot',
  'makan': 'property house',
  'گھر': 'property house bungalow',
  'ملازمت': 'job career hiring',
  'naukri': 'job career',
  'سولر': 'solar inverter panel',
  'پنکھا': 'fan electronics super asia'
};

export const UniversalSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang, isRTL } = useLanguage();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || 'all');

  // Filter states
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [openNowOnly, setOpenNowOnly] = useState(searchParams.get('open_now') === 'true');
  const [verifiedOnly, setVerifiedOnly] = useState(searchParams.get('verified') === 'true');
  const [priceRange, setPriceRange] = useState(searchParams.get('price') || 'all'); // 'all', 'budget', 'mid', 'luxury'

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Recent Searches
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      return saved ? JSON.parse(saved) : ["Solar Inverters Gujranwala", "Shinwari Karahi Lahore", "Electrician Islamabad", "Toyota Corolla Karachi"];
    } catch {
      return ["Solar Inverters Gujranwala", "Shinwari Karahi Lahore"];
    }
  });

  const popularSearches = [
    "Shinwari Karahi", "Solar Inverters", "Electrician", "Toyota Corolla", "DHA Houses", "IT Jobs Remote"
  ];

  // Debounce ref
  const debounceTimerRef = useRef(null);

  const saveRecentSearch = (text) => {
    if (!text || text.trim().length < 2) return;
    const clean = text.trim();
    setRecentSearches(prev => {
      const updated = [clean, ...prev.filter(s => s.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  };

  useEffect(() => {
    executeSearch();
  }, [searchParams]);

  const executeSearch = async () => {
    const q = searchParams.get('q') || '';
    const cat = searchParams.get('category') || 'all';
    const cty = searchParams.get('city') || null;

    setLoading(true);
    try {
      // Urdu / Roman Urdu query expansion check
      let expandedQuery = q;
      const lower = q.toLowerCase();
      for (const [key, syn] of Object.entries(URDU_SYNONYMS)) {
        if (lower.includes(key)) {
          expandedQuery += ` ${syn}`;
          break;
        }
      }

      const data = await searchApi.universalSearch(expandedQuery, cat, cty);
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e?.preventDefault();
    applyParams(query, selectedCategory, selectedCity);
    saveRecentSearch(query);
  };

  const applyParams = (qText, catText, cityText) => {
    const params = {};
    if (qText) params.q = qText;
    if (catText && catText !== 'all') params.category = catText;
    if (cityText && cityText !== 'all') params.city = cityText;
    if (minRating > 0) params.rating = minRating;
    if (openNowOnly) params.open_now = 'true';
    if (verifiedOnly) params.verified = 'true';
    if (priceRange !== 'all') params.price = priceRange;

    setSearchParams(params);
  };

  const triggerSearchPill = (text) => {
    setQuery(text);
    applyParams(text, selectedCategory, selectedCity);
    saveRecentSearch(text);
  };

  // Filter local results based on active filters
  const filteredBusinesses = useMemo(() => {
    if (!results?.businesses) return [];
    return results.businesses.filter(b => {
      if (minRating > 0 && (b.rating || 0) < minRating) return false;
      if (verifiedOnly && !b.verified) return false;
      if (openNowOnly && b.is_open === false) return false;
      return true;
    });
  }, [results, minRating, verifiedOnly, openNowOnly]);

  const totalHits = results
    ? (filteredBusinesses.length) +
      (results.products?.length || 0) +
      (results.services?.length || 0) +
      (results.restaurants?.length || 0) +
      (results.jobs?.length || 0) +
      (results.properties?.length || 0) +
      (results.vehicles?.length || 0) +
      (results.deals?.length || 0)
    : 0;

  const categoriesList = [
    { id: 'all', label: lang === 'ur' ? 'تمام' : 'All Results', icon: faMagnifyingGlass },
    { id: 'businesses', label: lang === 'ur' ? 'کاروبار' : 'Businesses', icon: faBuilding },
    { id: 'products', label: lang === 'ur' ? 'پراڈکٹس' : 'Products', icon: faCartShopping },
    { id: 'services', label: lang === 'ur' ? 'سروسز' : 'Services', icon: faSliders },
    { id: 'restaurants', label: lang === 'ur' ? 'ریسٹورنٹس' : 'Restaurants', icon: faUtensils },
    { id: 'jobs', label: lang === 'ur' ? 'ملازمتیں' : 'Jobs', icon: faBriefcase },
    { id: 'property', label: lang === 'ur' ? 'پراپرٹی' : 'Property', icon: faHouse },
    { id: 'vehicles', label: lang === 'ur' ? 'گاڑیاں' : 'Vehicles', icon: faCar },
    { id: 'deals', label: lang === 'ur' ? 'ڈیلز' : 'Deals', icon: faTag }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Breadcrumb items={[{ label: lang === 'ur' ? 'یونیورسل سرچ' : "Universal Search" }]} />

      {/* Main Search Bar & Hero Filter */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-navy-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
              {lang === 'ur' ? 'پاکستان بھر میں یونیورسل سرچ' : 'Universal Search Across Pakistan'}
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              {lang === 'ur' ? 'اردو، رومن اردو یا انگلش میں کچھ بھی تلاش کریں' : 'Search anything in Urdu, Roman Urdu, or English'}
            </p>
          </div>

          {/* Quick Clear / Reset */}
          {(query || minRating > 0 || openNowOnly || verifiedOnly) && (
            <button
              onClick={() => {
                setQuery('');
                setMinRating(0);
                setOpenNowOnly(false);
                setVerifiedOnly(false);
                setPriceRange('all');
                setSearchParams({});
              }}
              className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <FontAwesomeIcon icon={faRotateRight} />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full flex items-center">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'ur' ? 'مثلاً گوجرانوالہ میں سولر انورٹر یا لاہور میں الیکٹریشن...' : 'Search in English or Urdu (e.g. Solar inverter in Gujranwala or Electrician in Lahore)...'}
              className="w-full pl-11 pr-12 rtl:pl-12 rtl:pr-11 py-3.5 rounded-2xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
            />
            <div className="absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2">
              <VoiceSearchButton
                onResult={(transcript) => {
                  setQuery(transcript);
                  triggerSearchPill(transcript);
                }}
              />
            </div>
          </div>

          {/* City Selector */}
          <div className="w-full sm:w-48 relative">
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                applyParams(query, selectedCategory, e.target.value);
              }}
              className="w-full text-xs p-3.5 rounded-2xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 text-gray-800 dark:text-white font-semibold cursor-pointer"
            >
              <option value="all">{lang === 'ur' ? 'تمام شہر (All Cities)' : 'All Cities'}</option>
              {CITIES.map((c) => (
                <option key={c.slug} value={c.nameEn}>{c.nameEn} ({c.nameUr})</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
          >
            {lang === 'ur' ? 'تلاش کریں' : 'Search'}
          </button>
        </form>

        {/* Filter Pills Bar: Rating, Open Now, Verified, Price */}
        <div className="pt-2 flex flex-wrap items-center gap-2 text-xs border-t border-gray-100 dark:border-navy-800">
          <span className="font-bold text-gray-400 mr-1 flex items-center gap-1">
            <FontAwesomeIcon icon={faFilter} className="text-emerald-500" />
            <span>{lang === 'ur' ? 'فلٹرز:' : 'Filters:'}</span>
          </span>

          {/* Verified Only Toggle */}
          <button
            type="button"
            onClick={() => {
              const val = !verifiedOnly;
              setVerifiedOnly(val);
              applyParams(query, selectedCategory, selectedCity);
            }}
            className={`px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              verifiedOnly
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            <FontAwesomeIcon icon={faCheckCircle} className={verifiedOnly ? 'text-white' : 'text-emerald-500'} />
            <span>{lang === 'ur' ? 'صرف تصدیق شدہ' : 'Verified Only'}</span>
          </button>

          {/* Open Now Toggle */}
          <button
            type="button"
            onClick={() => {
              const val = !openNowOnly;
              setOpenNowOnly(val);
              applyParams(query, selectedCategory, selectedCity);
            }}
            className={`px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              openNowOnly
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            <FontAwesomeIcon icon={faClock} className={openNowOnly ? 'text-white' : 'text-blue-500'} />
            <span>{lang === 'ur' ? 'ابھی کھلا ہے' : 'Open Now'}</span>
          </button>

          {/* Rating Filter (4★+) */}
          <button
            type="button"
            onClick={() => {
              const val = minRating === 4 ? 0 : 4;
              setMinRating(val);
              applyParams(query, selectedCategory, selectedCity);
            }}
            className={`px-3 py-1.5 rounded-full font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              minRating >= 4
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            <FontAwesomeIcon icon={faStar} className={minRating >= 4 ? 'text-white' : 'text-amber-500'} />
            <span>{lang === 'ur' ? '۴.۰+ اسٹارز' : '4.0+ Stars'}</span>
          </button>

          {/* Price Range Presets */}
          <select
            value={priceRange}
            onChange={(e) => {
              setPriceRange(e.target.value);
              applyParams(query, selectedCategory, selectedCity);
            }}
            className="px-3 py-1.5 rounded-full font-bold bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-navy-700 text-xs cursor-pointer"
          >
            <option value="all">{lang === 'ur' ? 'قیمت: تمام' : 'Price: All'}</option>
            <option value="budget">{lang === 'ur' ? 'مناسب قیمت' : '₨ Budget Friendly'}</option>
            <option value="mid">{lang === 'ur' ? 'درمیانی قیمت' : '₨₨ Mid Range'}</option>
            <option value="luxury">{lang === 'ur' ? 'پریمیم' : '₨₨₨ Premium'}</option>
          </select>
        </div>

        {/* Recent Searches Row */}
        {recentSearches.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-gray-400">
            <span className="font-bold uppercase tracking-wider shrink-0 flex items-center gap-1 text-[11px]">
              <FontAwesomeIcon icon={faClockRotateLeft} className="text-emerald-500" />
              <span>{lang === 'ur' ? 'حالیہ تلاش:' : 'Recent:'}</span>
            </span>
            {recentSearches.map((term, i) => (
              <button
                key={i}
                onClick={() => triggerSearchPill(term)}
                className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-navy-800 hover:bg-emerald-50 dark:hover:bg-navy-700 text-gray-700 dark:text-gray-300 hover:text-emerald-600 transition-colors shrink-0 text-xs cursor-pointer"
              >
                {term}
              </button>
            ))}
            <button
              onClick={clearRecentSearches}
              className="text-[10px] text-gray-400 hover:text-red-500 underline ml-1 cursor-pointer shrink-0"
            >
              {lang === 'ur' ? 'صاف کریں' : 'Clear'}
            </button>
          </div>
        )}
      </div>

      {/* Category Pills Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs font-semibold">
        {categoriesList.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              applyParams(query, cat.id, selectedCity);
            }}
            className={`px-4 py-2.5 rounded-2xl flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-pakgreen-600 text-white font-bold shadow-md shadow-emerald-700/20'
                : 'bg-white dark:bg-navy-900 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-navy-800 hover:bg-gray-50'
            }`}
          >
            <FontAwesomeIcon icon={cat.icon} className="text-xs" />
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Search Results Area */}
      {loading ? (
        <SkeletonGrid count={8} />
      ) : results ? (
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b border-gray-200 dark:border-navy-800">
            <span>
              {lang === 'ur' ? (
                <>
                  کل <strong>{totalHits}</strong> تصدیق شدہ لسٹنگز ملیں
                  {query && <> برائے "<strong>{query}</strong>"</>}
                  {selectedCity !== 'all' && <> مقام <strong>{selectedCity}</strong> میں</>}
                </>
              ) : (
                <>
                  Found <strong>{totalHits}</strong> verified listings
                  {query && <> for "<strong>{query}</strong>"</>}
                  {selectedCity !== 'all' && <> in <strong>{selectedCity}</strong></>}
                </>
              )}
            </span>
          </div>

          {/* Businesses Section */}
          {(selectedCategory === 'all' || selectedCategory === 'businesses') && filteredBusinesses.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FontAwesomeIcon icon={faBuilding} className="text-emerald-500" />
                <span>{lang === 'ur' ? `تصدیق شدہ کاروبار (${filteredBusinesses.length})` : `Verified Businesses (${filteredBusinesses.length})`}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBusinesses.map((b) => (
                  <BusinessCard key={b.id} business={b} />
                ))}
              </div>
            </div>
          )}

          {/* Restaurants Section */}
          {(selectedCategory === 'all' || selectedCategory === 'restaurants') && results.restaurants?.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FontAwesomeIcon icon={faUtensils} className="text-rose-500" />
                <span>{lang === 'ur' ? `کھانا اور ریسٹورنٹس (${results.restaurants.length})` : `Food & Restaurants (${results.restaurants.length})`}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.restaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            </div>
          )}

          {/* Products Section */}
          {(selectedCategory === 'all' || selectedCategory === 'products') && results.products?.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FontAwesomeIcon icon={faCartShopping} className="text-blue-500" />
                <span>{lang === 'ur' ? `مارکیٹ پلیس پراڈکٹس (${results.products.length})` : `Marketplace Products (${results.products.length})`}</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {results.products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {/* Services Section */}
          {(selectedCategory === 'all' || selectedCategory === 'services') && results.services?.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FontAwesomeIcon icon={faSliders} className="text-amber-500" />
                <span>{lang === 'ur' ? `سروسز اور کاریگر (${results.services.length})` : `Services & Skilled Experts (${results.services.length})`}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.services.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </div>
          )}

          {/* Zero results */}
          {totalHits === 0 && (
            <div className="text-center py-16 bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 p-8 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-navy-800 text-gray-400 mx-auto flex items-center justify-center text-xl">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 dark:text-white">
                {lang === 'ur' ? 'آپ کی تلاش کے مطابق کوئی لسٹنگ نہیں ملی' : 'No listings matched your criteria'}
              </h3>
              <p className="text-xs text-gray-400">
                {lang === 'ur'
                  ? 'وسیع تر تلاش کریں جیسے "سولر"، "کڑاہی"، "الیکٹریشن" یا فلٹرز صاف کریں۔'
                  : 'Try searching for wider terms like "Solar", "Karahi", "Electrician" or clear your filters.'}
              </p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
