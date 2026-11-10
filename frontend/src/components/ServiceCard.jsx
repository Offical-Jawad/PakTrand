import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const ServiceCard = ({ service }) => {
  const { lang } = useLanguage();
  if (!service) return null;

  const img = service.image || service.image_url || 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600';
  const slug = service.slug || service.id;
  const rating = service.rating || 4.9;
  const starsCount = Math.round(Number(rating));

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        <span className="badge green">{service.category || 'Expert Service'}</span>
      </div>

      <div className="body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="stars">{'★'.repeat(starsCount)}{'☆'.repeat(Math.max(0, 5 - starsCount))}</span>
          <span className="meta">{rating} ({service.reviewCount || 15})</span>
        </div>

        <h3>
          <Link to={`/service/${slug}/book`}>{service.name}</Link>
        </h3>

        <div className="meta">
          {service.provider} • {service.area ? `${service.area}, ` : ''}{service.city || 'Pakistan'}
        </div>

        <div className="price">
          PKR {Number(service.priceStartsFrom || 1500).toLocaleString()}
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginInlineStart: 6 }}>
            {lang === 'ur' ? 'سے شروع' : 'starts from'}
          </span>
        </div>

        <div className="actions">
          <Link to={`/service/${slug}/book`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'بکنگ کروائیں' : 'Book Service'}
          </Link>
          {service.whatsapp && (
            <a
              href={`https://wa.me/${service.whatsapp.replace(/\D/g, '')}`}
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

export default ServiceCard;
