import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const VehicleCard = ({ vehicle }) => {
  const { lang } = useLanguage();
  if (!vehicle) return null;

  const img = vehicle.image || vehicle.image_url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600';
  const slug = vehicle.slug || vehicle.id;

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        <span className="badge">{vehicle.year || '2023'}</span>
      </div>

      <div className="body">
        <div className="meta">
          {vehicle.mileage ? `${Number(vehicle.mileage).toLocaleString()} km • ` : ''}{vehicle.fuelType || 'Petrol'} • {vehicle.transmission || 'Automatic'}
        </div>

        <h3>
          <Link to={`/vehicle/${slug}`}>{vehicle.title}</Link>
        </h3>

        <div className="meta">
          {vehicle.city} (Registered: {vehicle.registeredIn || vehicle.city})
        </div>

        <div className="price">
          {vehicle.priceFormatted || `PKR ${Number(vehicle.price).toLocaleString()}`}
        </div>

        <div className="actions">
          <Link to={`/vehicle/${slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'تفصیلات دیکھیں' : 'View Car'}
          </Link>
          <Link to={`/vehicle/${slug}`} className="btn btn-ghost btn-sm">
            {lang === 'ur' ? 'معائنہ' : 'Inspection'}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default VehicleCard;
