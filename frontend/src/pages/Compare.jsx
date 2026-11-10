import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESSES } from '../data/businesses';
import { RESTAURANTS } from '../data/restaurants';
import { SERVICES } from '../data/services';

export default function Compare() {
  const { lang } = useLanguage();
  const [compareCategory, setCompareCategory] = useState('businesses');

  const categoryData = {
    businesses: BUSINESSES.slice(0, 3),
    restaurants: RESTAURANTS.slice(0, 3),
    services: SERVICES.slice(0, 3)
  };

  const items = categoryData[compareCategory] || [];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'آمنے سامنے موازنہ' : 'Side-by-Side Comparison'}
        subtitle={
          lang === 'ur'
            ? 'ریٹنگز، قیمتوں، سروسز اور لوکیشن کا باآسانی تجزیہ کر کے بہترین انتخاب کریں۔'
            : 'Compare ratings, price range, hours, and features across top Pakistani listings before reaching out.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'موازنہ' : 'Compare' }
        ]}
      />

      {/* Category selector */}
      <div style={{ marginBottom: 20 }}>
        <div className="chip-row">
          {[
            { id: 'businesses', labelEn: 'Businesses', labelUr: 'کاروبار' },
            { id: 'restaurants', labelEn: 'Restaurants & Dining', labelUr: 'ریسٹورنٹس' },
            { id: 'services', labelEn: 'Services & Technicians', labelUr: 'سروسز' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="chip"
              aria-pressed={compareCategory === cat.id}
              onClick={() => setCompareCategory(cat.id)}
            >
              {lang === 'ur' ? cat.labelUr : cat.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="table-wrap" style={{ marginBottom: 40 }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: '22%' }}>{lang === 'ur' ? 'پہلو' : 'Feature / Criterion'}</th>
              {items.map((item) => (
                <th key={item.id} style={{ width: '26%' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <strong style={{ fontSize: 16, color: 'var(--ink)' }}>{item.name}</strong>
                    <span style={{ fontSize: 13, color: 'var(--brand)', fontWeight: 600 }}>{item.category || item.cuisine}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>{lang === 'ur' ? 'ریٹنگ اور جائزے' : 'Rating & Reviews'}</strong></td>
              {items.map((item) => (
                <td key={item.id}>
                  <span className="stars">{'★'.repeat(Math.round(item.rating || 5))}</span>
                  <span style={{ marginInlineStart: 6, fontWeight: 700 }}>{item.rating || 4.8}</span>
                </td>
              ))}
            </tr>

            <tr>
              <td><strong>{lang === 'ur' ? 'شہر اور علاقہ' : 'City & Area'}</strong></td>
              {items.map((item) => (
                <td key={item.id}>
                  {item.area ? `${item.area}, ` : ''}{item.city || 'Pakistan'}
                </td>
              ))}
            </tr>

            <tr>
              <td><strong>{lang === 'ur' ? 'تصدیق کا درجہ' : 'Verification'}</strong></td>
              {items.map((item) => (
                <td key={item.id}>
                  <span className={`badge ${item.isVerified !== false ? 'green' : 'soft'}`}>
                    {item.isVerified !== false ? '✓ Verified' : 'Standard'}
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <td><strong>{lang === 'ur' ? 'قیمت کی سطح' : 'Price / Rates'}</strong></td>
              {items.map((item) => (
                <td key={item.id}>
                  <span className="price" style={{ fontSize: 16 }}>
                    {item.priceStartsFrom ? `PKR ${Number(item.priceStartsFrom).toLocaleString()} +` : (item.priceLevel || 'Market Competitive')}
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <td><strong>{lang === 'ur' ? 'براہِ راست رابطہ' : 'Action'}</strong></td>
              {items.map((item) => (
                <td key={item.id}>
                  <Link
                    to={`/${compareCategory === 'businesses' ? 'business' : compareCategory === 'restaurants' ? 'restaurant' : 'service'}/${item.slug || item.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    {lang === 'ur' ? 'پروفائل دیکھیں' : 'View Profile'}
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
