import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const BusinessCard = ({ business }) => {
  const { lang } = useLanguage();
  if (!business) return null;

  const img = business.coverImage || business.cover_image || business.image || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800';
  const slug = business.slug || business.id;
  const rating = business.rating || 4.8;
  const starsCount = Math.round(Number(rating));

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        {business.isVerified && <span className="badge green">✓ {lang === 'ur' ? 'تصدیق شدہ' : 'Verified'}</span>}
        {business.isOpen !== undefined && (
          <span className={`badge ${business.isOpen ? '' : 'rose'}`} style={{ insetInlineStart: 'auto', insetInlineEnd: 12 }}>
            {business.isOpen ? (lang === 'ur' ? 'کھلا ہے' : 'Open') : (lang === 'ur' ? 'بند ہے' : 'Closed')}
          </span>
        )}
      </div>

      <div className="body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="stars">{'★'.repeat(starsCount)}{'☆'.repeat(Math.max(0, 5 - starsCount))}</span>
          <span className="meta">{rating} ({business.reviewsCount || business.reviews_count || 12})</span>
        </div>

        <h3>
          <Link to={`/business/${slug}`}>{business.name}</Link>
        </h3>

        <div className="meta">
          {business.category} • {business.area ? `${business.area}, ` : ''}{business.city || 'Pakistan'}
        </div>

        {business.tagline && (
          <p className="meta" style={{ margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {business.tagline}
          </p>
        )}

        <div className="actions">
          <Link to={`/business/${slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'تفصیلات دیکھیں' : 'View Business'}
          </Link>
          {business.whatsapp && (
            <a
              href={`https://wa.me/${business.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
              aria-label="WhatsApp"
            >
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default BusinessCard;
