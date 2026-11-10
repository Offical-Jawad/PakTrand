import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const RestaurantCard = ({ restaurant }) => {
  const { lang } = useLanguage();
  if (!restaurant) return null;

  const img = restaurant.image || restaurant.image_url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600';
  const slug = restaurant.slug || restaurant.id;
  const rating = restaurant.rating || 4.7;
  const starsCount = Math.round(Number(rating));

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        {restaurant.deliveryAvailable && (
          <span className="badge green">⚡ {lang === 'ur' ? 'ڈلیوری دستیاب' : 'Delivery'}</span>
        )}
        {restaurant.isOpen !== undefined && (
          <span
            className={`badge ${restaurant.isOpen ? '' : 'rose'}`}
            style={{ insetInlineStart: 'auto', insetInlineEnd: 12 }}
          >
            {restaurant.isOpen ? (lang === 'ur' ? 'کھلا ہے' : 'Open') : (lang === 'ur' ? 'بند ہے' : 'Closed')}
          </span>
        )}
      </div>

      <div className="body">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className="stars">{'★'.repeat(starsCount)}{'☆'.repeat(Math.max(0, 5 - starsCount))}</span>
          <span className="meta">{rating} ({restaurant.reviewCount || 45})</span>
        </div>

        <h3>
          <Link to={`/restaurant/${slug}`}>{restaurant.name}</Link>
        </h3>

        <div className="meta">
          {restaurant.cuisine} • {restaurant.area ? `${restaurant.area}, ` : ''}{restaurant.city || 'Pakistan'}
        </div>

        <div className="price" style={{ fontSize: 16 }}>
          {restaurant.priceLevel || 'PKR 500 - 2,500'}
        </div>

        <div className="actions">
          <Link to={`/restaurant/${slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'مینو دیکھیں' : 'View Menu'}
          </Link>
          {restaurant.phone && (
            <a
              href={`tel:${restaurant.phone}`}
              className="btn btn-ghost btn-sm"
              aria-label="Call"
            >
              📞
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default RestaurantCard;
