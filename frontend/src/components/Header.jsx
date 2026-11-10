import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { lang, setLang, toggleLanguage } = useLanguage();
  const { currentCity, openLocationModal } = useLocationContext();
  const { user, logout, isAdmin, isBusinessOwner } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const location = useLocation();
  const navigate = useNavigate();
  const moreRef = useRef(null);
  const userMenuRef = useRef(null);
  const langMenuRef = useRef(null);
  const notifRef = useRef(null);
  const searchInputRef = useRef(null);

  // Notifications state with English & Urdu support
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title_en: 'New Inquiry Received',
      title_ur: 'نئی انکوائری موصول ہوئی',
      desc_en: 'Hamza Khan inquired about solar installation package.',
      desc_ur: 'حمزہ خان نے سولر انسٹالیشن پیکج کے بارے میں رابطہ کیا ہے۔',
      time_en: '5m ago',
      time_ur: '5 منٹ پہلے',
      type: 'inquiry',
      icon: 'fa-regular fa-envelope',
      unread: true,
      link: '/messages'
    },
    {
      id: 2,
      title_en: 'Business Verified',
      title_ur: 'کاروبار کی تصدیق مکمل',
      desc_en: 'Al-Madina Electronics is now officially verified.',
      desc_ur: 'المدینہ الیکٹرانکس کی رجسٹریشن کی تصدیق مکمل ہو گئی ہے۔',
      time_en: '1h ago',
      time_ur: '1 گھنٹہ پہلے',
      type: 'verification',
      icon: 'fa-solid fa-circle-check',
      unread: true,
      link: '/business-dashboard'
    },
    {
      id: 3,
      title_en: 'Ramadan Deal Alert',
      title_ur: 'خصوصی ڈیل الرٹ',
      desc_en: 'Up to 30% discount unlocked in your city.',
      desc_ur: 'آپ کے شہر میں 30 فیصد تک خصوصی رعایت شروع ہو چکی ہے۔',
      time_en: '1d ago',
      time_ur: '1 دن پہلے',
      type: 'deal',
      icon: 'fa-solid fa-tag',
      unread: false,
      link: '/deals'
    }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (n) => {
    setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, unread: false } : item));
    setNotifOpen(false);
    navigate(n.link);
  };

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMoreOpen(false);
    setSearchOpen(false);
    setDrawerOpen(false);
    setUserMenuOpen(false);
    setLangMenuOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  // Keyboard accessibility: ESC closes open dropdowns/drawers
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setSearchOpen(false);
        setDrawerOpen(false);
        setUserMenuOpen(false);
        setLangMenuOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/businesses?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setSearchTerm('');
    }
  };

  const cityName = lang === 'ur'
    ? (currentCity?.name_ur || currentCity?.name_en || 'گوجرانوالہ')
    : (currentCity?.name_en || 'Gujranwala');

  const dashboardRoute = isAdmin
    ? '/admin'
    : isBusinessOwner
    ? '/business-dashboard'
    : '/dashboard';

  const userInitial = user?.name ? user.name.trim().charAt(0).toUpperCase() : 'M';
  const userName = user?.name ? user.name.trim().split(' ')[0] : 'Muhammad';

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="siteHeader" data-auth={user ? 'in' : 'out'}>
      <div className="wrap">
        <div className="row">

          {/* Logo */}
          <Link to="/" className="logo" aria-label="PakTrend home">
            {lang === 'ur' ? (
              <>پاک<b>ٹرینڈ</b></>
            ) : (
              <>Pak<b>Trend</b></>
            )}
          </Link>

          {/* Main Desktop Navigation */}
          <nav className="nav" aria-label="Main">
            <Link to="/businesses" aria-current={location.pathname === '/businesses' ? 'page' : undefined}>
              {lang === 'ur' ? 'کاروبار' : 'Businesses'}
            </Link>
            <Link to="/products" aria-current={location.pathname === '/products' ? 'page' : undefined}>
              {lang === 'ur' ? 'پراڈکٹس' : 'Products'}
            </Link>
            <Link to="/services" aria-current={location.pathname === '/services' ? 'page' : undefined}>
              {lang === 'ur' ? 'سروسز' : 'Services'}
            </Link>
            <Link to="/food" aria-current={location.pathname === '/food' || location.pathname === '/restaurants' ? 'page' : undefined}>
              {lang === 'ur' ? 'فوڈ' : 'Food'}
            </Link>
            <Link to="/jobs" aria-current={location.pathname === '/jobs' ? 'page' : undefined}>
              {lang === 'ur' ? 'ملازمتیں' : 'Jobs'}
            </Link>
            <Link to="/property" aria-current={location.pathname === '/property' ? 'page' : undefined}>
              {lang === 'ur' ? 'پراپرٹی' : 'Property'}
            </Link>

            {/* "More" Dropdown */}
            <div className="more" ref={moreRef}>
              <button
                type="button"
                className="more-btn"
                id="moreBtn"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setMoreOpen(prev => !prev);
                }}
              >
                {lang === 'ur' ? 'مزید' : 'More'}
                <i className="fa-solid fa-chevron-down caret" style={{ fontSize: '11px', marginInlineStart: 4 }} />
              </button>
              <div className={`menu ${moreOpen ? 'open' : ''}`} id="moreMenu">
                <Link to="/vehicles">{lang === 'ur' ? 'گاڑیاں' : 'Vehicles'}</Link>
                <Link to="/events">{lang === 'ur' ? 'ایونٹس' : 'Events'}</Link>
                <Link to="/deals">{lang === 'ur' ? 'تعلیم' : 'Education'}</Link>
                <Link to="/services">{lang === 'ur' ? 'صحت' : 'Health'}</Link>
              </div>
            </div>
          </nav>

          {/* Right Action Icons / Controls */}
          <div className="right">
            {/* Search Icon Button */}
            <button
              type="button"
              className="icon-btn"
              id="searchBtn"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(prev => !prev)}
            >
              <i className="fa-solid fa-magnifying-glass" />
            </button>

            {/* City Chip */}
            <button
              type="button"
              className="chip hide-sm"
              onClick={openLocationModal}
              aria-label="Change city"
            >
              <span className="dot" />
              {cityName}
              <i className="fa-solid fa-chevron-down caret" style={{ fontSize: '11px', marginInlineStart: 4 }} />
            </button>

            {/* Notifications Bell & Dropdown */}
            <div className="notif-menu-wrap" ref={notifRef}>
              <button
                type="button"
                className="icon-btn notif-btn"
                id="notifBtn"
                aria-label={lang === 'ur' ? 'اطلاعات' : 'Notifications'}
                aria-expanded={notifOpen}
                aria-haspopup="true"
                onClick={() => setNotifOpen(prev => !prev)}
                title={lang === 'ur' ? 'اطلاعات' : 'Notifications'}
              >
                <i className="fa-regular fa-bell" />
                {unreadCount > 0 && (
                  <span className="notif-badge">{unreadCount}</span>
                )}
              </button>

              <div className={`notif-dropdown ${notifOpen ? 'open' : ''}`} role="dialog" aria-label="Notifications panel">
                <div className="notif-dropdown-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 800, fontSize: 13.5 }}>{lang === 'ur' ? 'اطلاعات' : 'Notifications'}</span>
                    {unreadCount > 0 && (
                      <span className="notif-pill">{unreadCount} {lang === 'ur' ? 'نئی' : 'new'}</span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="notif-mark-read"
                      onClick={markAllRead}
                    >
                      {lang === 'ur' ? 'سب پڑھ لیں' : 'Mark all read'}
                    </button>
                  )}
                </div>

                <div className="notif-dropdown-list">
                  {notifications.length === 0 ? (
                    <div className="notif-empty">
                      <i className="fa-regular fa-bell-slash" style={{ fontSize: 24, marginBottom: 8, display: 'block', opacity: 0.5 }} />
                      {lang === 'ur' ? 'کوئی اطلاع نہیں ہے' : 'No notifications yet'}
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`notif-item ${n.unread ? 'unread' : ''}`}
                        onClick={() => handleNotificationClick(n)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleNotificationClick(n);
                          }
                        }}
                      >
                        <div className={`notif-icon-box ${n.type}`}>
                          <i className={n.icon} />
                        </div>
                        <div className="notif-content">
                          <div className="notif-title-row">
                            <span className="notif-item-title">{lang === 'ur' ? n.title_ur : n.title_en}</span>
                            <span className="notif-time">{lang === 'ur' ? n.time_ur : n.time_en}</span>
                          </div>
                          <p className="notif-desc">{lang === 'ur' ? n.desc_ur : n.desc_en}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="notif-dropdown-footer">
                  <Link
                    to="/notifications"
                    className="notif-view-all"
                    onClick={() => setNotifOpen(false)}
                  >
                    {lang === 'ur' ? 'تمام اطلاعات دیکھیں →' : 'View all notifications →'}
                  </Link>
                </div>
              </div>
            </div>

            {/* Light / Dark Theme Switcher Button */}
            <button
              type="button"
              className="icon-btn theme-toggle-btn"
              id="themeToggleBtn"
              onClick={toggleTheme}
              aria-label={lang === 'ur' ? 'تھیم تبدیل کریں' : 'Toggle theme'}
              title={theme === 'dark' ? (lang === 'ur' ? 'لائٹ موڈ آن کریں' : 'Switch to Light Mode') : (lang === 'ur' ? 'ڈارک موڈ آن کریں' : 'Switch to Dark Mode')}
            >
              {theme === 'dark' ? (
                <i className="fa-solid fa-sun" style={{ color: '#f5a800' }} />
              ) : (
                <i className="fa-solid fa-moon" />
              )}
            </button>

            {/* Language Switcher Pill */}
            <div className="lang-switch-pill" id="langBtn" role="group" aria-label="Language selection">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                title="Switch to English"
              >
                English
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'ur' ? 'active' : ''}`}
                onClick={() => setLang('ur')}
                aria-pressed={lang === 'ur'}
                title="اردو میں تبدیل کریں"
                style={{ fontFamily: '"Noto Nastaliq Urdu", serif' }}
              >
                اردو
              </button>
            </div>

            {/* Add Business CTA */}
            <Link to="/add-business" className="cta">
              <i className="fa-solid fa-plus" style={{ marginInlineEnd: 6 }} /> {lang === 'ur' ? 'کاروبار شامل کریں' : 'Add business'}
            </Link>

            {/* Authenticated User Items */}
            <span className="auth-in">
              <div className="user-menu-wrap" ref={userMenuRef}>
                <button
                  type="button"
                  className="chip user-chip"
                  aria-label={userName}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setUserMenuOpen(prev => !prev)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setUserMenuOpen(true);
                  }}
                  title={lang === 'ur' ? 'ڈیش بورڈ اور لاگ آؤٹ مینیو' : 'Dashboard & Logout options'}
                >
                  <span className="avatar">
                    {user?.avatar && !user.avatar.includes('1534528741775') ? (
                      <img src={user.avatar} alt={userName} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    ) : (
                      userInitial
                    )}
                  </span>
                  <span className="uname">{userName}</span>
                  <i className="fa-solid fa-chevron-down caret" style={{ fontSize: '11px', marginInlineStart: 4 }} />
                </button>

                <div className={`user-dropdown ${userMenuOpen ? 'open' : ''}`} role="menu">
                  <div className="user-dropdown-header">
                    <span className="user-dropdown-name">{user?.name || userName}</span>
                    <span className="user-dropdown-role">
                      {isAdmin ? (lang === 'ur' ? 'ایڈمن' : 'Admin') : isBusinessOwner ? (lang === 'ur' ? 'کاروباری مالک' : 'Business Owner') : (user?.email || 'PakTrend Member')}
                    </span>
                  </div>
                  <div className="user-dropdown-divider" />
                  <Link
                    to={dashboardRoute}
                    className="user-dropdown-item"
                    role="menuitem"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <i className="fa-solid fa-table-cells-large" style={{ marginInlineEnd: 8 }} />
                    <span>{lang === 'ur' ? 'ڈیش بورڈ' : 'Dashboard'}</span>
                  </Link>
                  <button
                    type="button"
                    className="user-dropdown-item logout-item"
                    role="menuitem"
                    onClick={() => {
                      setUserMenuOpen(false);
                      logout();
                    }}
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket" style={{ marginInlineEnd: 8 }} />
                    <span>{lang === 'ur' ? 'لاگ آؤٹ' : 'Logout'}</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn hide-sm"
                onClick={logout}
                aria-label="Logout"
                title="Logout"
              >
                <i className="fa-solid fa-arrow-right-from-bracket" />
              </button>
            </span>

            {/* Guest Login Button */}
            <Link to="/login" className="login-btn auth-out">
              {lang === 'ur' ? 'لاگ ان' : 'Login'}
            </Link>

            {/* Hamburger Button for Mobile / Tablet */}
            <button
              type="button"
              className="icon-btn burger"
              id="burger"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(prev => !prev)}
            >
              <i className="fa-solid fa-bars" />
            </button>
          </div>

        </div>
      </div>

      {/* Expandable Search Panel */}
      <div className={`search-panel ${searchOpen ? 'open' : ''}`} id="searchPanel">
        <div className="wrap">
          <form className="search-form" role="search" onSubmit={handleSearchSubmit}>
            <input
              ref={searchInputRef}
              type="search"
              placeholder={lang === 'ur' ? 'کاروبار، پراڈکٹس یا ملازمتیں تلاش کریں...' : 'Search businesses, products, jobs'}
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">{lang === 'ur' ? 'تلاش کریں' : 'Search'}</button>
          </form>
        </div>
      </div>

      {/* Mobile Drawer */}
      <nav className={`drawer ${drawerOpen ? 'open' : ''}`} id="drawer" aria-label="Mobile">
        <Link className="link" to="/businesses">{lang === 'ur' ? 'کاروبار' : 'Businesses'}</Link>
        <Link className="link" to="/products">{lang === 'ur' ? 'پراڈکٹس' : 'Products'}</Link>
        <Link className="link" to="/services">{lang === 'ur' ? 'سروسز' : 'Services'}</Link>
        <Link className="link" to="/food">{lang === 'ur' ? 'فوڈ' : 'Food'}</Link>
        <Link className="link" to="/jobs">{lang === 'ur' ? 'ملازمتیں' : 'Jobs'}</Link>
        <Link className="link" to="/property">{lang === 'ur' ? 'پراپرٹی' : 'Property'}</Link>
        <Link className="link" to="/vehicles">{lang === 'ur' ? 'گاڑیاں' : 'Vehicles / More'}</Link>
        <Link
          className="link"
          to="/notifications"
          onClick={() => setDrawerOpen(false)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <span>
            <i className="fa-regular fa-bell" style={{ marginInlineEnd: 10 }} />
            {lang === 'ur' ? 'اطلاعات' : 'Notifications'}
          </span>
          {unreadCount > 0 && (
            <span style={{
              background: 'var(--pink, #e8456f)',
              color: '#fff',
              padding: '2px 9px',
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 800
            }}>
              {unreadCount}
            </span>
          )}
        </Link>
        <Link className="link" to="/add-business" style={{ color: 'var(--green)', fontWeight: 800 }}>
          {lang === 'ur' ? '+ کاروبار شامل کریں' : '+ Add business'}
        </Link>

        <div className="drawer-meta">
          <button type="button" className="chip" onClick={openLocationModal}>
            <span className="dot" /> {cityName}
          </button>
          <button
            type="button"
            className="chip"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <i
              className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}
              style={{ marginInlineEnd: 6, color: theme === 'dark' ? '#f5a800' : 'inherit' }}
            />
            {theme === 'dark' ? (lang === 'ur' ? 'لائٹ موڈ' : 'Light Mode') : (lang === 'ur' ? 'ڈارک موڈ' : 'Dark Mode')}
          </button>
          <div style={{ display: 'inline-flex', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <button
              type="button"
              style={{
                padding: '6px 14px',
                fontWeight: lang === 'en' ? 800 : 500,
                background: lang === 'en' ? 'var(--green)' : 'transparent',
                color: lang === 'en' ? '#fff' : 'var(--ink)',
                fontSize: 13
              }}
              onClick={() => setLang('en')}
            >
              English {lang === 'en' && '✓'}
            </button>
            <button
              type="button"
              style={{
                padding: '6px 14px',
                fontWeight: lang === 'ur' ? 800 : 500,
                background: lang === 'ur' ? 'var(--green)' : 'transparent',
                color: lang === 'ur' ? '#fff' : 'var(--ink)',
                fontFamily: '"Noto Nastaliq Urdu", serif',
                fontSize: 13
              }}
              onClick={() => setLang('ur')}
            >
              اردو {lang === 'ur' && '✓'}
            </button>
          </div>

          <span className="auth-in">
            <Link to={dashboardRoute} className="chip user-chip">
              <span className="avatar">
                {user?.avatar && !user.avatar.includes('1534528741775') ? (
                  <img src={user.avatar} alt={userName} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                ) : (
                  userInitial
                )}
              </span>
              {userName}
            </Link>
            <button type="button" className="chip" onClick={logout}>
              {lang === 'ur' ? 'لاگ آؤٹ' : 'Logout'}
            </button>
          </span>

          <Link to="/login" className="login-btn auth-out">
            {lang === 'ur' ? 'لاگ ان' : 'Login'}
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
