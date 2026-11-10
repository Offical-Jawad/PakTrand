import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const NotFound404 = () => {
  const { lang } = useLanguage();

  return (
    <div className="wrap" style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <PageHead
        title={lang === 'ur' ? '۴۰۴ — صفحہ دستیاب نہیں ہے' : '404 — Page Not Found'}
        subtitle={lang === 'ur' ? 'آپ کا مطلوبہ صفحہ موجود نہیں ہے' : 'The page you are looking for does not exist.'}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: '404' }
        ]}
      />

      <div className="empty" style={{ margin: '20px auto 40px', maxWidth: '540px', width: '100%', padding: '40px 24px' }}>
        <span style={{ fontSize: '48px', fontWeight: 800, color: 'var(--brand)', display: 'block', marginBottom: '8px' }}>
          404
        </span>
        <h2 style={{ margin: '0 0 10px', fontSize: '20px' }}>
          {lang === 'ur' ? 'صفحہ دستیاب نہیں ہے' : 'Page Not Found'}
        </h2>
        <p className="muted" style={{ margin: '0 0 24px', fontSize: '14px', lineHeight: 1.6 }}>
          {lang === 'ur'
            ? 'آپ جس لسٹنگ، پراڈکٹ یا لنک پر جانا چاہتے ہیں وہ ختم ہو چکی ہے، ہٹا دی گئی ہے یا موجود نہیں ہے۔'
            : 'The listing, product, or link you are trying to visit may have expired, moved, or deleted.'}
        </p>

        <div className="row" style={{ justifyContent: 'center', gap: '12px' }}>
          <Link to="/" className="btn btn-primary">
            <FontAwesomeIcon icon={faHouse} />
            <span>{lang === 'ur' ? 'ہوم پیج پر جائیں' : 'Go to Homepage'}</span>
          </Link>
          <Link to="/search" className="btn btn-ghost">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <span>{lang === 'ur' ? 'مارکیٹ پلیس میں تلاش کریں' : 'Search Marketplace'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound404;
