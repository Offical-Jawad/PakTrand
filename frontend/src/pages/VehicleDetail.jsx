import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleApi } from '../services/vehicleApi';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const VehicleDetail = () => {
  const { id } = useParams();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVehicle();
  }, [id]);

  const loadVehicle = async () => {
    setLoading(true);
    try {
      const data = await vehicleApi.getByIdOrSlug(id);
      setVehicle(data);
    } catch {
      setVehicle({
        id: 1,
        title: 'Toyota Corolla GLi 1.3 Automatic 2022',
        make: 'Toyota',
        model: 'Corolla',
        year: 2022,
        priceFormatted: 'PKR 5,200,000',
        mileage: 28000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        color: 'Super White',
        city: 'Lahore',
        registeredIn: 'Lahore',
        phone: '+92 300 1234567',
        whatsapp: '+923001234567',
        engineCapacity: '1300 cc',
        assembly: 'Local',
        inspectionScore: '9.4 / 10',
        description: 'First owner, bumper to bumper genuine paint with verified biometric. Maintained exclusively through Toyota dealership. Spare wheel unused, brand new Michelin tires, and original duplicate keys available.',
        features: ['Air Conditioning', 'Power Windows', 'ABS Brakes', 'Airbags', 'Alloy Rims', 'Immobilizer Key', 'Navigation Screen'],
        images: [
          'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=800',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600',
          'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600',
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: '40px 20px' }}>
        <div className="skel" style={{ height: 40, width: '40%', marginBottom: 16 }} />
        <div className="skel" style={{ height: 260, marginBottom: 20 }} />
      </div>
    );
  }

  if (!vehicle) return null;

  const galleryImages = vehicle.images || [
    vehicle.image || 'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=800',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600',
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600',
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600'
  ];

  return (
    <div className="wrap">
      <PageHead
        title={vehicle.title}
        subtitle={`${vehicle.year} • ${Number(vehicle.mileage).toLocaleString()} km • ${vehicle.city}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'گاڑیاں' : 'Cars & Bikes', to: '/vehicles' },
          { label: vehicle.title }
        ]}
      />

      <div className="detail">
        {/* Main Content */}
        <div className="stack">
          {/* Gallery */}
          <div className="gallery">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div key={i} style={{ backgroundImage: `url(${img})` }} />
            ))}
          </div>

          {/* Quick Badges */}
          <div className="row" style={{ gap: 10 }}>
            <span className="badge green">Inspection Score {vehicle.inspectionScore || '9.2/10'}</span>
            <span className="badge soft">{vehicle.year}</span>
            <span className="badge">{vehicle.transmission}</span>
            <span className="meta">{vehicle.fuelType} • Registered {vehicle.registeredIn || vehicle.city}</span>
          </div>

          {/* Overview */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'مالک کا بیان' : 'Seller Notes & Inspection'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {vehicle.description}
            </p>
          </div>

          {/* Features */}
          {vehicle.features && (
            <div className="card">
              <h3 style={{ margin: '0 0 12px' }}>{lang === 'ur' ? 'گاڑی کی خصوصیات' : 'Car Features'}</h3>
              <div className="chip-row">
                {vehicle.features.map((f, i) => (
                  <span key={i} className="chip">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key Facts */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'گاڑی کی تفصیل' : 'Vehicle Specifications'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'میک اور ماڈل' : 'Make & Model'}</dt>
              <dd>{vehicle.make} {vehicle.model}</dd>

              <dt>{lang === 'ur' ? 'سال' : 'Model Year'}</dt>
              <dd>{vehicle.year}</dd>

              <dt>{lang === 'ur' ? 'مائلیج' : 'Mileage'}</dt>
              <dd>{Number(vehicle.mileage).toLocaleString()} km</dd>

              <dt>{lang === 'ur' ? 'ٹرانسمیشن' : 'Transmission'}</dt>
              <dd>{vehicle.transmission}</dd>

              <dt>{lang === 'ur' ? 'فیول' : 'Fuel Type'}</dt>
              <dd>{vehicle.fuelType}</dd>

              <dt>{lang === 'ur' ? 'رنگ' : 'Exterior Color'}</dt>
              <dd>{vehicle.color || 'White'}</dd>

              <dt>{lang === 'ur' ? 'رجسٹریشن' : 'Registered City'}</dt>
              <dd>{vehicle.registeredIn || vehicle.city}</dd>
            </dl>
          </div>
        </div>

        {/* Sticky Aside */}
        <aside>
          <div className="card stack">
            <div>
              <span className="meta">{lang === 'ur' ? 'ڈیمانڈ' : 'Price Demand'}</span>
              <div className="price" style={{ fontSize: 26 }}>
                {vehicle.priceFormatted}
              </div>
            </div>

            {vehicle.phone && (
              <a href={`tel:${vehicle.phone}`} className="btn btn-primary" style={{ width: '100%' }}>
                📞 {lang === 'ur' ? 'مالک سے رابطہ کریں' : 'Call Seller'}
              </a>
            )}

            {vehicle.whatsapp && (
              <a
                href={`https://wa.me/${vehicle.whatsapp.replace(/\D/g, '')}?text=Interested in ${vehicle.title} on PakTrend`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
                style={{ width: '100%' }}
              >
                💬 WhatsApp Chat
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Vehicle link copied!');
              }}
              className="btn btn-ghost btn-sm"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'شیئر کریں' : 'Share Car'}
            </button>

            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '8px 0' }} />

            <div style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>📋 Verified biometric on spot</div>
              <div>🔍 150-Point PakTrend Inspection</div>
              <div>🤝 No hidden dealership commission</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default VehicleDetail;
