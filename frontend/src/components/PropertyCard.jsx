import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const PropertyCard = ({ property }) => {
  const { lang } = useLanguage();
  if (!property) return null;

  const img = property.image || property.image_url || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600';
  const slug = property.slug || property.id;

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        <span className={`badge ${property.purpose === 'Rent' ? '' : 'green'}`}>
          {property.purpose === 'Rent' ? (lang === 'ur' ? 'کرایہ' : 'For Rent') : (lang === 'ur' ? 'برائے فروخت' : 'For Sale')}
        </span>
      </div>

      <div className="body">
        <div className="meta">
          {property.size} • {property.bedrooms ? `${property.bedrooms} Beds • ` : ''}{property.city || 'Pakistan'}
        </div>

        <h3>
          <Link to={`/property/${slug}`}>{property.title}</Link>
        </h3>

        <div className="meta">
          {property.area ? `${property.area}, ` : ''}{property.city}
        </div>

        <div className="price">
          {property.priceFormatted || `PKR ${Number(property.price).toLocaleString()}`}
        </div>

        <div className="actions">
          <Link to={`/property/${slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'تفصیلات' : 'View Property'}
          </Link>
          {property.whatsapp && (
            <a
              href={`https://wa.me/${property.whatsapp.replace(/\D/g, '')}`}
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

export default PropertyCard;
