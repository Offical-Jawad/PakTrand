import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShieldHalved,
  faChartPie,
  faUsers,
  faBuilding,
  faCartShopping,
  faSliders,
  faUtensils,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faStar,
  faCheckToSlot,
  faBullhorn,
  faMoneyBillWave,
  faGear,
  faArrowRightFromBracket,
  faBars,
  faXmark,
  faBox,
  faTriangleExclamation,
  faClockRotateLeft,
  faHeartPulse,
  faMoneyBillTrendUp
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminNav = [
    { label: lang === 'ur' ? 'ایڈمن جائزہ' : "Admin Overview", path: "/admin", icon: faChartPie },
    { label: lang === 'ur' ? 'آرڈرز کی نگرانی' : "Orders Oversight", path: "/admin/orders", icon: faBox },
    { label: lang === 'ur' ? 'تنازعات و ثالثی' : "Dispute Arbitration", path: "/admin/disputes", icon: faTriangleExclamation },
    { label: lang === 'ur' ? 'پلیٹ فارم آمدنی' : "Platform Revenue", path: "/admin/revenue", icon: faMoneyBillTrendUp },
    { label: lang === 'ur' ? 'سسٹم صحت و اسپیڈ' : "System Health", path: "/admin/system-health", icon: faHeartPulse },
    { label: lang === 'ur' ? 'آڈٹ لاگز' : "Audit Logs", path: "/admin/audit-logs", icon: faClockRotateLeft },
    { label: lang === 'ur' ? 'زیر التواء تصدیقیں' : "Verifications (Pending)", path: "/admin/verifications", icon: faCheckToSlot, badge: 3 },
    { label: lang === 'ur' ? 'صارفین کی دیکھ بھال' : "Users Management", path: "/admin/users", icon: faUsers },
    { label: lang === 'ur' ? 'کاروباری ڈائرکٹری' : "Businesses Directory", path: "/admin/businesses", icon: faBuilding },
    { label: lang === 'ur' ? 'پراڈکٹس' : "Products & Moderation", path: "/admin/products", icon: faCartShopping },
    { label: lang === 'ur' ? 'سروسز اور کاریگر' : "Services & Providers", path: "/admin/services", icon: faSliders },
    { label: lang === 'ur' ? 'ریسٹورنٹس اور مینو' : "Restaurants & Menus", path: "/admin/restaurants", icon: faUtensils },
    { label: lang === 'ur' ? 'ملازمتوں کے اشتہارات' : "Job Postings", path: "/admin/jobs", icon: faBriefcase },
    { label: lang === 'ur' ? 'پراپرٹیز' : "Properties", path: "/admin/properties", icon: faHouse },
    { label: lang === 'ur' ? 'گاڑیاں' : "Vehicles", path: "/admin/vehicles", icon: faCar },
    { label: lang === 'ur' ? 'ڈیلز و رعایتیں' : "Deals & Discounts", path: "/admin/deals", icon: faTag },
    { label: lang === 'ur' ? 'اشتہارات کی منظوری' : "Advertisements Approval", path: "/admin/ads", icon: faBullhorn },
    { label: lang === 'ur' ? 'سسٹم سیٹنگز' : "System Settings", path: "/admin/settings", icon: faGear }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col md:flex-row font-sans">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-sm"
        ></div>
      )}

      {/* Admin Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-50 h-screen w-64 bg-navy-950 border-r border-navy-800 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full md:rtl:translate-x-0'}`}
      >
        <div>
          {/* Header */}
          <div className="p-5 border-b border-navy-800 flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-black text-sm shadow">
                <FontAwesomeIcon icon={faShieldHalved} />
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-wider text-white">PAKTREND</span>
                <span className="text-[10px] text-emerald-400 block font-bold uppercase tracking-widest">
                  ADMIN CONSOLE
                </span>
              </div>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400">
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-160px)] text-xs">
            {adminNav.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl font-medium transition-colors ${active ? 'bg-emerald-600 text-white font-bold shadow' : 'text-gray-400 hover:bg-navy-900 hover:text-white'}`}
                >
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={item.icon} className={active ? 'text-white' : 'text-emerald-500'} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-navy-800 flex items-center justify-between">
          <Link to="/" className="text-xs text-gray-400 hover:text-white transition-colors">
            {lang === 'ur' ? '← مارکیٹ پلیس پر واپس' : '← Marketplace'}
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="text-xs text-red-400 hover:text-red-300 font-semibold"
          >
            {lang === 'ur' ? 'لاگ آؤٹ' : 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
        <header className="h-16 bg-navy-950 border-b border-navy-800 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 text-gray-300">
              <FontAwesomeIcon icon={faBars} />
            </button>
            <h2 className="font-bold text-base text-white">System Administration</h2>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded-full font-mono">
              ● API Live: v1.0.0
            </span>
          </div>
        </header>

        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
