import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faBuilding,
  faCartShopping,
  faHeart,
  faBell,
  faSun,
  faMoon,
  faBars,
  faXmark,
  faPlus,
  faArrowRightFromBracket,
  faGauge,
  faShieldHalved,
  faSliders,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faUtensils,
  faLocationDot,
  faChevronDown,
  faFlag,
  faUserTie,
  faMapLocationDot,
  faCodeCompare,
  faCalendarDays,
  faBox,
  faCalendarCheck,
  faMoneyBillWave,
  faTriangleExclamation,
  faMobileScreen
} from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLocationContext } from '../context/LocationContext';
import PhoneOTPModal from './PhoneOTPModal';

export const Navbar = () => {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAdmin, isBusinessOwner } = useAuth();
  const { totalItems } = useCart();
  const { currentCity, openLocationModal } = useLocationContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');

  const moreDropdownRef = useRef(null);

  // Scroll detection for backdrop blur and subtle shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch('');
    }
  };

  // Primary navigation (5-6 items as requested)
  const primaryLinks = [
    { label: t('businesses') || 'Businesses', path: '/businesses', icon: faBuilding },
    { label: t('products') || 'Products', path: '/products', icon: faCartShopping },
    { label: t('services') || 'Services', path: '/services', icon: faSliders },
    { label: t('restaurants') || 'Restaurants', path: '/restaurants', icon: faUtensils },
    { label: t('jobs') || 'Jobs', path: '/jobs', icon: faBriefcase },
    { label: t('deals') || 'Deals', path: '/deals', icon: faTag }
  ];

  // Secondary "More" dropdown items
  const moreLinks = [
    { label: t('property') || 'Property', path: '/property', icon: faHouse, desc: 'Houses, plots & commercial' },
    { label: t('vehicles') || 'Cars & Bikes', path: '/vehicles', icon: faCar, desc: 'Used & new vehicles' },
    { label: lang === 'ur' ? 'ایونٹس' : 'Events & Expos', path: '/events', icon: faCalendarDays, desc: 'Local fairs and meetups' },
    { label: lang === 'ur' ? 'لائیو نقشہ' : 'Live Map', path: '/map', icon: faMapLocationDot, desc: 'Explore near you' },
    { label: lang === 'ur' ? 'موازنہ' : 'Compare', path: '/compare', icon: faCodeCompare, desc: 'Side-by-side comparison' },
    { label: lang === 'ur' ? 'بانی پاک ٹرینڈ' : 'Meet Founder', path: '/about-owner', icon: faUserTie, desc: 'Jawad & mission vision' }
  ];

  const cityName = lang === 'ur'
    ? (currentCity?.name_ur || 'لاہور')
    : (currentCity?.name_en || 'Lahore');

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 dark:bg-navy-950/90 backdrop-blur-md shadow-md shadow-emerald-950/5 border-b border-emerald-500/10'
            : 'bg-white/95 dark:bg-navy-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-navy-900'
        }`}
      >
        {/* Top Banner / Utility Bar */}
        <div className="bg-pakgreen-900 text-emerald-100 text-xs py-1 px-4 sm:px-8 flex items-center justify-between transition-all">
          <div className="flex items-center gap-2 truncate">
            <span className="bg-emerald-600/80 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm">
              Pakistan
            </span>
            <span className="font-urdu truncate text-[13px] text-emerald-100/90">
              "پاکستان میں جو کچھ Trend میں ہے، سب ایک جگہ"
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0">
            {/* Phone OTP Login Quick Button */}
            {!user && (
              <button
                onClick={() => setOtpModalOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 text-emerald-200 hover:text-white transition-colors cursor-pointer text-[11px] font-medium"
              >
                <FontAwesomeIcon icon={faMobileScreen} className="text-emerald-400" />
                <span>{lang === 'ur' ? 'موبائل لاگ ان' : 'OTP Login'}</span>
              </button>
            )}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="hover:text-white font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Switch Language"
            >
              <span className={lang === 'en' ? 'text-white underline underline-offset-4 font-bold' : 'opacity-75'}>English</span>
              <span>|</span>
              <span className={lang === 'ur' ? 'text-white underline underline-offset-4 font-bold font-urdu' : 'opacity-75 font-urdu'}>اردو</span>
            </button>

            <span className="hidden sm:inline opacity-30">|</span>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="hover:text-white transition-colors p-1 cursor-pointer"
              aria-label="Toggle dark mode"
            >
              <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
            </button>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between gap-4 transition-all duration-200 ${isScrolled ? 'h-14' : 'h-16'}`}>
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-pakgreen-800 via-pakgreen-600 to-emerald-400 flex items-center justify-center text-white shadow-md shadow-pakgreen-600/30 group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white" viewBox="0 0 100 100">
                  <path d="M45 15 A35 35 0 1 0 85 75 A42 42 0 1 1 45 15 Z" />
                  <polygon points="76,28 80,40 93,40 82,48 86,60 76,52 66,60 70,48 59,40 72,40" />
                </svg>
              </div>
              <div>
                <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-gray-900 dark:text-white block leading-none">
                  PAK<span className="text-pakgreen-600 dark:text-pakgreen-400">TREND</span>
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-urdu block leading-none mt-0.5">
                  پاک ٹرینڈ
                </span>
              </div>
            </Link>

            {/* Searchable City Selector Pill */}
            <button
              onClick={openLocationModal}
              className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/50 text-xs font-bold text-pakgreen-800 dark:text-emerald-300 border border-emerald-500/20 shadow-sm transition-all shrink-0 cursor-pointer active:scale-95"
              title="Change City"
            >
              <FontAwesomeIcon icon={faLocationDot} className="text-emerald-600 dark:text-emerald-400 text-xs animate-bounce" />
              <span className="max-w-[85px] sm:max-w-[120px] truncate">{cityName}</span>
              <FontAwesomeIcon icon={faChevronDown} className="text-[9px] text-emerald-600/70" />
            </button>

            {/* Universal Search Bar in Header */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
              <input
                type="text"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder={lang === 'ur' ? 'شہر، کاروبار یا سروس تلاش کریں...' : 'Search businesses, products, services...'}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-full bg-gray-100 dark:bg-navy-900 border border-transparent focus:border-pakgreen-500 focus:bg-white dark:focus:bg-navy-950 focus:outline-none dark:text-white transition-all shadow-inner"
              />
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs rtl:left-auto rtl:right-3.5"
              />
            </form>

            {/* Action CTAs & Controls */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Add Business CTA */}
              <Link
                to="/add-business"
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-700/20 hover:shadow-md transition-all active:scale-95"
              >
                <FontAwesomeIcon icon={faPlus} className="text-[11px]" />
                <span>{t('addListing') || '+ Add Business'}</span>
              </Link>

              {/* Cart Icon */}
              <Link
                to="/cart"
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-pakgreen-600 dark:hover:text-pakgreen-400 transition-colors"
                title="Cart"
              >
                <FontAwesomeIcon icon={faCartShopping} className="text-base" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-pakgreen-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Favorites Icon */}
              <Link
                to="/favorites"
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors"
                title="Favorites"
              >
                <FontAwesomeIcon icon={faHeart} className="text-base" />
              </Link>

              {/* Notifications */}
              <Link
                to="/notifications"
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-pakgreen-600 transition-colors hidden sm:block"
                title="Notifications"
              >
                <FontAwesomeIcon icon={faBell} className="text-base" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
              </Link>

              {/* User Profile / Auth */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-pakgreen-500 transition-all cursor-pointer"
                  >
                    <img
                      src={user.avatar && !user.avatar.includes('1534528741775') ? user.avatar : "/jawad_founder.jpg"}
                      onError={(e) => { e.currentTarget.src = "/jawad_founder.jpg"; }}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover object-top border border-emerald-500"
                    />
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-52 bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-navy-800 p-2 z-50 text-xs"
                      >
                        <div className="px-3 py-2 border-b border-gray-100 dark:border-navy-800">
                          <p className="font-bold text-gray-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-[11px] text-gray-400 truncate">{user.email || user.phone}</p>
                        </div>

                        <div className="py-1">
                          <Link
                            to="/dashboard"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800"
                          >
                            <FontAwesomeIcon icon={faGauge} className="text-emerald-500" />
                            <span>{t('dashboard')}</span>
                          </Link>

                          {(isAdmin || user.role_id === 6) && (
                            <Link
                              to="/admin"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 font-semibold"
                            >
                              <FontAwesomeIcon icon={faShieldHalved} className="text-purple-500" />
                              <span>{t('adminPanel')}</span>
                            </Link>
                          )}

                          {(isBusinessOwner || user.role_id === 2) && (
                            <Link
                              to="/business-dashboard"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 font-semibold"
                            >
                              <FontAwesomeIcon icon={faBuilding} className="text-blue-500" />
                              <span>Business Dashboard</span>
                            </Link>
                          )}

                          <Link
                            to="/orders"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800"
                          >
                            <FontAwesomeIcon icon={faBox} className="text-emerald-500" />
                            <span>My Orders</span>
                          </Link>

                          <Link
                            to="/bookings"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800"
                          >
                            <FontAwesomeIcon icon={faCalendarCheck} className="text-blue-500" />
                            <span>My Appointments</span>
                          </Link>

                          <Link
                            to="/seller/dashboard"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800 font-semibold"
                          >
                            <FontAwesomeIcon icon={faMoneyBillWave} className="text-emerald-600" />
                            <span>Seller Center</span>
                          </Link>

                          <Link
                            to="/disputes"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-navy-800"
                          >
                            <FontAwesomeIcon icon={faTriangleExclamation} className="text-orange-500" />
                            <span>Disputes</span>
                          </Link>
                        </div>

                        <div className="pt-1 border-t border-gray-100 dark:border-navy-800">
                          <button
                            onClick={() => {
                              logout();
                              setUserDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 text-left rtl:text-right font-medium"
                          >
                            <FontAwesomeIcon icon={faArrowRightFromBracket} />
                            <span>{t('logout')}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setOtpModalOpen(true)}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 transition-colors"
                  >
                    <FontAwesomeIcon icon={faMobileScreen} className="text-[10px]" />
                    <span>OTP</span>
                  </button>
                  <Link
                    to="/login"
                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    {t('login')}
                  </Link>
                  <Link
                    to="/register"
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-pakgreen-600 hover:bg-pakgreen-700 text-white shadow-sm transition-all"
                  >
                    {t('register')}
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 text-gray-700 dark:text-gray-200 text-lg rounded-xl hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                aria-label="Open Navigation Menu"
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
          </div>

          {/* Secondary Grouped Nav (Desktop) */}
          <nav className="hidden md:flex items-center justify-between border-t border-gray-100 dark:border-navy-900 py-2 overflow-visible text-xs font-medium">
            <div className="flex items-center gap-5 lg:gap-6 whitespace-nowrap">
              {/* Pakistan Discovery Link */}
              <Link
                to="/pakistan"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                  location.pathname === '/pakistan'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20'
                }`}
              >
                <FontAwesomeIcon icon={faFlag} className="text-[10px]" />
                <span>{lang === 'ur' ? 'تمام پاکستان' : 'All Pakistan'}</span>
              </Link>

              {/* 5-6 Primary Grouped Nav Items */}
              {primaryLinks.map((link) => {
                const active = location.pathname.startsWith(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 py-1 transition-colors relative ${
                      active
                        ? 'text-pakgreen-600 dark:text-pakgreen-400 font-bold'
                        : 'text-gray-600 dark:text-gray-400 hover:text-pakgreen-600 dark:hover:text-white'
                    }`}
                  >
                    <FontAwesomeIcon icon={link.icon} className="text-[11px]" />
                    <span>{link.label}</span>
                    {active && (
                      <motion.div
                        layoutId="navActiveLine"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-pakgreen-600 dark:bg-pakgreen-400 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}

              {/* "More" Dropdown Menu */}
              <div className="relative" ref={moreDropdownRef}>
                <button
                  onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                  className={`flex items-center gap-1.5 py-1 px-2 rounded-lg transition-colors cursor-pointer ${
                    moreDropdownOpen || moreLinks.some(l => location.pathname.startsWith(l.path))
                      ? 'text-pakgreen-600 dark:text-pakgreen-400 font-bold bg-gray-100 dark:bg-navy-900'
                      : 'text-gray-600 dark:text-gray-400 hover:text-pakgreen-600 dark:hover:text-white'
                  }`}
                >
                  <span>{lang === 'ur' ? 'مزید' : 'More'}</span>
                  <FontAwesomeIcon icon={faChevronDown} className={`text-[9px] transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {moreDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 rtl:left-auto rtl:right-0 mt-2 w-64 bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-navy-800 p-2 z-50 text-xs"
                    >
                      <div className="grid grid-cols-1 gap-1">
                        {moreLinks.map((item) => {
                          const active = location.pathname.startsWith(item.path);
                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setMoreDropdownOpen(false)}
                              className={`flex items-start gap-2.5 p-2 rounded-xl transition-colors ${
                                active
                                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-pakgreen-600 dark:text-emerald-400 font-bold'
                                  : 'hover:bg-gray-50 dark:hover:bg-navy-800 text-gray-700 dark:text-gray-300'
                              }`}
                            >
                              <div className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-navy-800 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                                <FontAwesomeIcon icon={item.icon} className="text-xs" />
                              </div>
                              <div>
                                <span className="font-semibold block leading-snug">{item.label}</span>
                                <span className="text-[10px] text-gray-400 block leading-tight">{item.desc}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <Link
              to="/search"
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1.5 shrink-0"
            >
              <span>{lang === 'ur' ? 'یونیورسل سرچ' : 'Universal Search'}</span>
              <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[10px]" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Slide-in Drawer with Spring Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: isRTL ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="fixed inset-y-0 start-0 w-[82%] max-w-sm bg-white dark:bg-navy-950 shadow-2xl flex flex-col z-50 border-e border-gray-200 dark:border-navy-800"
            >
              {/* Drawer Header */}
              <div className="p-4 bg-pakgreen-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center font-bold text-sm">
                    PK
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm leading-none">PAKTREND</h3>
                    <p className="text-[10px] text-emerald-200 font-urdu leading-none mt-1">پاک ٹرینڈ پاکستان</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                  aria-label="Close Drawer"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>

              {/* City Pill in Drawer */}
              <div className="p-4 border-b border-gray-100 dark:border-navy-800 flex items-center justify-between bg-emerald-500/5">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faLocationDot} className="text-emerald-600 text-sm" />
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-bold">Location</span>
                    <span className="text-xs font-extrabold text-gray-900 dark:text-white">{cityName}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLocationModal();
                  }}
                  className="px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-bold"
                >
                  {lang === 'ur' ? 'تبدیل کریں' : 'Change'}
                </button>
              </div>

              {/* Drawer Search */}
              <div className="p-4 pb-2">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={navSearch}
                    onChange={(e) => setNavSearch(e.target.value)}
                    placeholder={lang === 'ur' ? 'شہر، کاروبار یا سروس تلاش کریں...' : 'Search Pakistan...'}
                    className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-gray-100 dark:bg-navy-900 dark:text-white border border-transparent focus:border-emerald-500"
                  />
                  <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                </form>
              </div>

              {/* Scrollable Links List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                {/* Pakistan Discovery Special Link */}
                <Link
                  to="/pakistan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-pakgreen-800 text-white font-bold shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <FontAwesomeIcon icon={faFlag} />
                    <span>{lang === 'ur' ? 'مکمل پاکستان ڈسکوری' : 'Explore All Pakistan'}</span>
                  </div>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">7 Regions</span>
                </Link>

                {/* Primary Links Grid */}
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-2">Main Sections</span>
                  <div className="grid grid-cols-2 gap-2">
                    {primaryLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 dark:bg-navy-900 text-gray-800 dark:text-gray-200 font-semibold hover:bg-emerald-50 dark:hover:bg-navy-800 transition-colors"
                      >
                        <FontAwesomeIcon icon={link.icon} className="text-emerald-500" />
                        <span className="truncate">{link.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* More Links */}
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-2">Explore More</span>
                  <div className="space-y-1">
                    {moreLinks.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-navy-900 text-gray-700 dark:text-gray-300 font-medium transition-colors"
                      >
                        <FontAwesomeIcon icon={item.icon} className="text-emerald-500 text-sm w-4" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Add Business CTA */}
                <Link
                  to="/add-business"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-2xl bg-pakgreen-600 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20"
                >
                  <FontAwesomeIcon icon={faPlus} />
                  <span>{t('addListing') || '+ Add Your Business Free'}</span>
                </Link>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-gray-100 dark:border-navy-800 flex items-center justify-between bg-gray-50/50 dark:bg-navy-900/50">
                <button
                  onClick={toggleLanguage}
                  className="text-xs font-bold text-gray-700 dark:text-gray-300"
                >
                  {lang === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300"
                >
                  <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Phone OTP Login Modal */}
      <PhoneOTPModal isOpen={otpModalOpen} onClose={() => setOtpModalOpen(false)} />
    </>
  );
};
