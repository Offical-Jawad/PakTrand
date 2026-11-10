import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Scallop from './Scallop';

export const Footer = () => {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer>
      <Scallop />
      <div className="wrap">
        <div className="fgrid">
          <div>
            <div className="logo" style={{ marginBottom: 12 }}>
              {lang === 'ur' ? (
                <>پاک<b>ٹرینڈ</b></>
              ) : (
                <>Pak<b>Trend</b></>
              )}
            </div>
            <p style={{ opacity: 0.9, maxWidth: '36ch', margin: '0 0 16px', fontSize: 15 }}>
              {lang === 'ur'
                ? 'پاکستان کا جدید ترین لوکل ڈسکوری اور مارکیٹ پلیس پلیٹ فارم۔ کاروبار، اشیاء، سروسز اور جابز ایک ہی جگہ۔'
                : 'Pakistan\'s modern local discovery and marketplace platform. Verified businesses, products, services and opportunities in one place.'}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span className="badge green"><i className="fa-solid fa-shield-halved" style={{ marginInlineEnd: 4, color: '#25D366' }} /> 100% Pakistani</span>
              <span className="badge"><i className="fa-solid fa-flag" style={{ color: '#25D366', marginInlineEnd: 4 }} /> Proudly Local</span>
            </div>

            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, opacity: 0.9 }}>
              <a href="tel:03288630600" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <i className="fa-solid fa-phone" style={{ color: '#25D366', fontSize: 13 }} /> 03288630600
              </a>
              <a href="mailto:jawadaslam425@gmail.com" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <i className="fa-solid fa-envelope" style={{ color: '#25D366', fontSize: 13 }} /> jawadaslam425@gmail.com
              </a>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              <a
                href="https://personal-website-yk6d.vercel.app/"
                target="_blank"
                rel="noreferrer"
                title="Portfolio"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-solid fa-globe" />
              </a>
              <a
                href="https://github.com/Offical-Jawad"
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-brands fa-github" />
              </a>
              <a
                href="https://www.linkedin.com/in/jawad-devlp"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-brands fa-linkedin" />
              </a>
              <a
                href="https://www.facebook.com/Offical.Jawad"
                target="_blank"
                rel="noreferrer"
                title="Facebook"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-brands fa-facebook" />
              </a>
              <a
                href="https://www.instagram.com/Offical_.jawad"
                target="_blank"
                rel="noreferrer"
                title="Instagram"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="https://wa.me/923288630600"
                target="_blank"
                rel="noreferrer"
                title="WhatsApp"
                className="btn btn-wa btn-sm btn-press icon-wobble-hover card-lift"
                style={{ padding: '7px 11px', fontSize: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50px', background: '#1FA855', color: '#fff' }}
              >
                <i className="fa-brands fa-whatsapp" />
              </a>
            </div>
          </div>

          <div>
            <h4>{lang === 'ur' ? 'کیٹیگریز' : 'Categories'}</h4>
            <Link to="/businesses">{lang === 'ur' ? 'کاروبار' : 'Businesses'}</Link>
            <Link to="/products">{lang === 'ur' ? 'پراڈکٹس' : 'Products'}</Link>
            <Link to="/services">{lang === 'ur' ? 'سروسز' : 'Services'}</Link>
            <Link to="/restaurants">{lang === 'ur' ? 'ریسٹورنٹس' : 'Food & Dining'}</Link>
            <Link to="/jobs">{lang === 'ur' ? 'ملازمتیں' : 'Jobs & Careers'}</Link>
            <Link to="/property">{lang === 'ur' ? 'پراپرٹی' : 'Real Estate'}</Link>
            <Link to="/vehicles">{lang === 'ur' ? 'گاڑیاں' : 'Cars & Bikes'}</Link>
          </div>

          <div>
            <h4>{lang === 'ur' ? 'ڈسکوری' : 'Discover'}</h4>
            <Link to="/pakistan">{lang === 'ur' ? 'تمام پاکستان' : 'All Pakistan'}</Link>
            <Link to="/cities">{lang === 'ur' ? 'شہر' : 'Browse Cities'}</Link>
            <Link to="/map">{lang === 'ur' ? 'لائیو نقشہ' : 'Live Map'}</Link>
            <Link to="/deals">{lang === 'ur' ? 'ڈیلز و آفرز' : 'Deals & Discounts'}</Link>
            <Link to="/events">{lang === 'ur' ? 'ایونٹس' : 'Events & Expos'}</Link>
            <Link to="/compare">{lang === 'ur' ? 'موازنہ' : 'Compare'}</Link>
            <Link to="/add-business">{lang === 'ur' ? 'کاروبار لسٹ کریں' : 'Add Business'}</Link>
          </div>

          <div>
            <h4>{lang === 'ur' ? 'کمپنی و معلومات' : 'Company'}</h4>
            <Link to="/about">{lang === 'ur' ? 'ہمارے متعلق' : 'About Us'}</Link>
            <Link to="/about-owner">{lang === 'ur' ? 'بانی کے متعلق' : 'Meet Founder'}</Link>
            <Link to="/contact">{lang === 'ur' ? 'رابطہ کریں' : 'Contact Us'}</Link>
            <Link to="/careers">{lang === 'ur' ? 'کیریئرز' : 'Careers'}</Link>
            <Link to="/faq">{lang === 'ur' ? 'اکثر پوچھے گئے سوالات' : 'FAQ'}</Link>
            <Link to="/privacy">{lang === 'ur' ? 'پرائیویسی پالیسی' : 'Privacy Policy'}</Link>
            <Link to="/terms">{lang === 'ur' ? 'شرائط و ضوابط' : 'Terms of Service'}</Link>
          </div>
        </div>

        <div className="copy">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span>© {year} PakTrend (پاک ٹرینڈ). {lang === 'ur' ? 'جملہ حقوق محفوظ ہیں۔' : 'All rights reserved.'}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {lang === 'ur' ? 'پاکستان کے لیے تیار کردہ' : 'Crafted with pride for Pakistan'}
              <i className="fa-solid fa-flag" style={{ color: '#10b981' }} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
