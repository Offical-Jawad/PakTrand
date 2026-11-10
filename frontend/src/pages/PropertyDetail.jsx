import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { propertyApi } from '../services/propertyApi';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const PropertyDetail = () => {
  const { id } = useParams();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    setLoading(true);
    try {
      const data = await propertyApi.getByIdOrSlug(id);
      setProperty(data);
    } catch {
      setProperty({
        id: 1,
        title: '5 Marla Brand New Modern House For Sale',
        city: 'Gujranwala',
        area: 'Satellite Town, Block D',
        priceFormatted: 'PKR 1.2 Crore',
        purpose: 'Sale',
        type: 'House',
        bedrooms: 3,
        bathrooms: 3,
        size: '5 Marla',
        agent: 'Chaudhry Real Estate',
        phone: '+92 300 1234567',
        whatsapp: '+923001234567',
        description: 'Brand new solid construction with imported porcelain tiles, ashwood doors, modern kitchen fixtures, servant quarter, and car porch for a luxury sedan. Immediate possession with verified registries.',
        features: ['Car Porch', 'Electricity & Gas', 'Sui Gas Installed', 'Near Park & Mosque', '24/7 Security'],
        images: [
          'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600'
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

  if (!property) return null;

  const galleryImages = property.images || [
    property.image || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600'
  ];

  return (
    <div className="wrap">
      <PageHead
        title={property.title}
        subtitle={`${property.size} ${property.type} for ${property.purpose} in ${property.area ? `${property.area}, ` : ''}${property.city}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پراپرٹی' : 'Property', to: '/property' },
          { label: property.title }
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

          {/* Badges */}
          <div className="row" style={{ gap: 10 }}>
            <span className={`badge ${property.purpose === 'Rent' ? '' : 'green'}`}>
              For {property.purpose}
            </span>
            <span className="badge soft">{property.type}</span>
            <span className="badge">{property.size}</span>
            <span className="meta">{property.bedrooms ? `${property.bedrooms} Beds • ` : ''}{property.city}</span>
          </div>

          {/* Overview */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'پراپرٹی کا جائزہ' : 'Property Overview'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {property.description}
            </p>
          </div>

          {/* Features */}
          {property.features && (
            <div className="card">
              <h3 style={{ margin: '0 0 12px' }}>{lang === 'ur' ? 'سہولیات و خصوصیات' : 'Amenities & Features'}</h3>
              <div className="chip-row">
                {property.features.map((f, i) => (
                  <span key={i} className="chip">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key Facts */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'بنیادی کوائف' : 'Property Facts'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'رقبہ / سائز' : 'Area / Size'}</dt>
              <dd>{property.size}</dd>

              <dt>{lang === 'ur' ? 'کمرے' : 'Bedrooms'}</dt>
              <dd>{property.bedrooms || 'N/A'}</dd>

              <dt>{lang === 'ur' ? 'غسل خانے' : 'Bathrooms'}</dt>
              <dd>{property.bathrooms || 'N/A'}</dd>

              <dt>{lang === 'ur' ? 'مقام' : 'Location'}</dt>
              <dd>{property.area ? `${property.area}, ` : ''}{property.city}</dd>

              <dt>{lang === 'ur' ? 'ڈیلر / ایجنٹ' : 'Agent'}</dt>
              <dd>{property.agent || 'Verified PakTrend Realtor'}</dd>
            </dl>
          </div>
        </div>

        {/* Sticky Aside */}
        <aside>
          <div className="card stack">
            <div>
              <span className="meta">{lang === 'ur' ? 'ڈیمانڈ / قیمت' : 'Demand Price'}</span>
              <div className="price" style={{ fontSize: 26 }}>
                {property.priceFormatted}
              </div>
            </div>

            {property.phone && (
              <a href={`tel:${property.phone}`} className="btn btn-primary" style={{ width: '100%' }}>
                📞 {lang === 'ur' ? 'ایجنٹ سے رابطہ کریں' : 'Call Realtor'}
              </a>
            )}

            {property.whatsapp && (
              <a
                href={`https://wa.me/${property.whatsapp.replace(/\D/g, '')}?text=Interested in ${property.title} on PakTrend`}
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
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Property link copied!');
              }}
              className="btn btn-ghost btn-sm"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'شیئر کریں' : 'Share Property'}
            </button>

            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '8px 0' }} />

            <div style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>🛡️ Verified registry papers</div>
              <div>🏠 Site visit scheduling available</div>
              <div>🤝 Direct owner/agent negotiation</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PropertyDetail;
