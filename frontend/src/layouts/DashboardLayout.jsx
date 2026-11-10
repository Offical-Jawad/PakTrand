import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGauge,
  faUser,
  faHeart,
  faStar,
  faMessage,
  faBell,
  faBagShopping,
  faFileContract,
  faGear,
  faArrowRightFromBracket,
  faBars,
  faXmark,
  faBuilding,
  faChartLine,
  faBullhorn,
  faReceipt,
  faHouse,
  faSun,
  faMoon,
  faBox,
  faCalendarCheck,
  faCalendarDays,
  faShieldHalved,
  faUserShield,
  faMoneyBillWave
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const DashboardLayout = ({ type = "user" }) => {
  const { user, logout, isBusinessOwner } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userNav = [
    { label: lang === 'ur' ? 'جائزہ' : "Overview", path: "/dashboard", icon: faGauge },
    { label: lang === 'ur' ? 'میرے آرڈرز' : "My Orders", path: "/orders", icon: faBox },
    { label: lang === 'ur' ? 'میری اپائنٹمنٹس' : "My Appointments", path: "/bookings", icon: faCalendarCheck },
    { label: lang === 'ur' ? 'تنازعات و حل' : "Dispute Center", path: "/disputes", icon: faShieldHalved },
    { label: lang === 'ur' ? 'محفوظ کردہ' : "Saved Favorites", path: "/favorites", icon: faHeart },
    { label: lang === 'ur' ? 'پیغامات و رابطے' : "Messages & Inquiries", path: "/messages", icon: faMessage },
    { label: lang === 'ur' ? 'اطلاعات' : "Notifications", path: "/notifications", icon: faBell },
    { label: lang === 'ur' ? 'پرائیویسی سینٹر' : "Privacy Center", path: "/settings/privacy", icon: faUserShield },
    { label: lang === 'ur' ? 'اکاؤنٹ سیٹنگز' : "Account Settings", path: "/settings", icon: faGear }
  ];

  const businessNav = [
    { label: lang === 'ur' ? 'کاروباری جائزہ' : "Business Overview", path: "/business-dashboard", icon: faGauge },
    { label: lang === 'ur' ? 'کیلنڈر اور شیڈول' : "Calendar & Schedule", path: "/business-dashboard/calendar", icon: faCalendarDays },
    { label: lang === 'ur' ? 'اے آئی گروتھ سینٹر' : "AI Growth Center", path: "/business-dashboard/growth", icon: faChartLine },
    { label: lang === 'ur' ? 'سیلر سینٹر' : "Seller Center", path: "/seller/dashboard", icon: faBuilding },
    { label: lang === 'ur' ? 'سیلر آرڈرز' : "Seller Orders", path: "/seller/orders", icon: faBox },
    { label: lang === 'ur' ? 'آمدنی اور ادائیگیاں' : "Earnings & Payouts", path: "/seller/earnings", icon: faMoneyBillWave },
    { label: lang === 'ur' ? 'کسٹمر لیڈز' : "Customer Leads", path: "/business-dashboard/leads", icon: faChartLine },
    { label: lang === 'ur' ? 'اشتہارات' : "Advertisements", path: "/business-dashboard/ads", icon: faBullhorn },
    { label: lang === 'ur' ? 'سبسکرپشن پلانز' : "Subscription Plans", path: "/pricing", icon: faReceipt },
    { label: lang === 'ur' ? 'سیٹنگز' : "Settings", path: "/settings", icon: faGear }
  ];

  const currentNav = type === "business" ? businessNav : userNav;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--ink)' }} className="flex flex-col md:flex-row transition-colors">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(5,15,10,0.55)', backdropFilter: 'blur(3px)' }}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-50 h-screen w-64 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full md:rtl:translate-x-0'}`}
        style={{ background: 'var(--surface)', borderInlineEnd: '1px solid var(--line)' }}
      >
        <div>
          {/* Brand header */}
          <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid var(--line)' }}>
            <Link to="/" className="logo">
              Pak<b>Trend</b>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1"
              style={{ color: 'var(--muted)', background: 'transparent', border: 0, cursor: 'pointer' }}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          {/* User Preview */}
          <div className="p-4 mx-3 my-3 rounded-2xl flex items-center gap-3" style={{ background: 'var(--chip)' }}>
            <img
              src={user?.avatar && !user.avatar.includes('1534528741775') ? user.avatar : "/jawad_founder.jpg"}
              onError={(e) => { e.currentTarget.src = "/jawad_founder.jpg"; }}
              alt="User Avatar"
              className="w-10 h-10 rounded-full object-cover object-top"
              style={{ border: '2px solid var(--gold)' }}
            />
            <div className="truncate">
              <p className="font-bold text-xs truncate" style={{ color: 'var(--ink)' }}>{user?.name || "Guest User"}</p>
              <p className="text-[10px] truncate" style={{ color: 'var(--muted)' }}>{user?.email || "Signed In"}</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-280px)]">
            {currentNav.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all"
                  style={{
                    background: active ? 'var(--brand)' : 'transparent',
                    color: active ? 'var(--on-brand)' : 'var(--ink)',
                  }}
                >
                  <FontAwesomeIcon icon={item.icon} className="text-sm" style={{ color: active ? 'var(--gold)' : 'var(--muted)' }} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="p-4 space-y-2" style={{ borderTop: '1px solid var(--line)' }}>
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors"
            style={{ color: 'var(--muted)' }}
          >
            <FontAwesomeIcon icon={faHouse} className="text-xs" />
            <span>{lang === 'ur' ? 'مارکیٹ پلیس پر واپس جائیں' : 'Back to Marketplace'}</span>
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            style={{ color: 'var(--rose)', background: 'transparent', border: 0 }}
          >
            <FontAwesomeIcon icon={faArrowRightFromBracket} />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header
          className="h-16 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30"
          style={{ background: 'var(--surface)', borderBottom: '1px solid var(--line)' }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2"
              style={{ color: 'var(--ink)', background: 'transparent', border: 0, cursor: 'pointer' }}
            >
              <FontAwesomeIcon icon={faBars} />
            </button>
            <h1 className="font-bold text-base sm:text-lg" style={{ color: 'var(--ink)', margin: 0 }}>
              {type === "business"
                ? (lang === 'ur' ? 'کاروباری ڈیش بورڈ' : 'Business Dashboard')
                : (lang === 'ur' ? 'صارف پورٹل' : 'User Portal')}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="lang"
              style={{ padding: '4px 12px', fontSize: '13px' }}
            >
              {lang === 'en' ? 'اردو' : 'English'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 cursor-pointer"
              style={{ color: 'var(--ink)', background: 'var(--chip)', border: 0, borderRadius: '999px', width: '36px', height: '36px', display: 'grid', placeItems: 'center' }}
              aria-label="Toggle theme"
            >
              <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
            </button>
            <Link
              to="/notifications"
              className="relative p-2"
              style={{ color: 'var(--ink)' }}
            >
              <FontAwesomeIcon icon={faBell} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: 'var(--rose)' }}></span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
