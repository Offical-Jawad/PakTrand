import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const BottomNav = () => {
  const location = useLocation();
  const { lang } = useLanguage();
  const path = location.pathname;

  const isActive = (route) => {
    if (route === '/') return path === '/';
    return path.startsWith(route);
  };

  return (
    <nav className="bottom" aria-label="Mobile Navigation">
      <Link to="/" className={`btn-press icon-wobble-hover ${isActive('/') ? 'act' : ''}`}>
        <i className="fa-solid fa-house" style={{ fontSize: '18px' }} aria-hidden="true" />
        <span>{lang === 'ur' ? 'ہوم' : 'Home'}</span>
      </Link>

      <Link to="/businesses" className={`btn-press icon-wobble-hover ${isActive('/businesses') ? 'act' : ''}`}>
        <i className="fa-solid fa-building" style={{ fontSize: '18px' }} aria-hidden="true" />
        <span>{lang === 'ur' ? 'کاروبار' : 'Explore'}</span>
      </Link>

      <Link to="/search" className={`btn-press icon-wobble-hover ${isActive('/search') ? 'act' : ''}`}>
        <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '18px' }} aria-hidden="true" />
        <span>{lang === 'ur' ? 'تلاش' : 'Search'}</span>
      </Link>

      <Link to="/deals" className={`btn-press icon-wobble-hover ${isActive('/deals') ? 'act' : ''}`}>
        <i className="fa-solid fa-tag" style={{ fontSize: '18px' }} aria-hidden="true" />
        <span>{lang === 'ur' ? 'ڈیلز' : 'Deals'}</span>
      </Link>

      <Link to="/pakistan" className={`btn-press icon-wobble-hover ${isActive('/pakistan') || isActive('/cities') ? 'act' : ''}`}>
        <i className="fa-solid fa-earth-asia" style={{ fontSize: '18px' }} aria-hidden="true" />
        <span>{lang === 'ur' ? 'پاکستان' : 'Pakistan'}</span>
      </Link>
    </nav>
  );
};

export default BottomNav;
