import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { restaurantApi } from '../services/restaurantApi';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const RestaurantDetail = () => {
  const { id } = useParams();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRestaurant();
  }, [id]);

  const loadRestaurant = async () => {
    setLoading(true);
    try {
      const data = await restaurantApi.getByIdOrSlug(id);
      setRestaurant(data);
    } catch {
      setRestaurant({
        id: 1,
        name: 'Shinwari Dhaba & BBQ House',
        cuisine: 'Shinwari Karahi, Chapli Kebab, Mutton Tikka',
        city: 'Lahore',
        area: 'Gulberg III, Near Ghalib Market',
        address: 'Plot 14-B, Ghalib Market, Gulberg III, Lahore',
        priceLevel: 'PKR 1,200 - 3,500',
        rating: 4.8,
        reviewCount: 110,
        phone: '+92 300 1234567',
        whatsapp: '+923001234567',
        openingHours: '12:00 PM - 02:00 AM (Mon - Sun)',
        isOpen: true,
        deliveryAvailable: true,
        description: 'Authentic Khyber Shinwari dining in the heart of Lahore. Freshly slaughtered mutton and dumba cooked on coal fires in traditional salt and fat, served with hot roghni naan and green raita.',
        menu: [
          { name: 'Mutton Shinwari Karahi (1 KG)', price: 2800, desc: 'Tender sheep mutton cooked in fresh tomatoes, green chilies, and pure animal fat.' },
          { name: 'Peshawari Chapli Kebab (2 Pcs)', price: 750, desc: 'Crispy minced beef patties infused with pomegranate seeds and coriander.' },
          { name: 'Chicken Dumba Tikka Boti', price: 950, desc: 'Charcoal grilled skewers with signature spice rub.' },
          { name: 'Kandahari Naan & Raita', price: 120, desc: 'Sesame seed flatbread straight from the tandoor.' }
        ],
        images: [
          'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
          'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600',
          'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600'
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

  if (!restaurant) return null;

  const galleryImages = restaurant.images || [
    restaurant.image || 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600'
  ];

  return (
    <div className="wrap">
      <PageHead
        title={restaurant.name}
        subtitle={`${restaurant.cuisine} • ${restaurant.area || restaurant.city}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ریسٹورنٹس' : 'Restaurants', to: '/restaurants' },
          { label: restaurant.name }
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
            <span className="badge green">{restaurant.cuisine}</span>
            {restaurant.deliveryAvailable && <span className="badge">⚡ Home Delivery</span>}
            <span className="stars">{'★'.repeat(Math.round(restaurant.rating || 5))}</span>
            <span className="meta">{restaurant.rating || 4.8} ({restaurant.reviewCount || 90} reviews)</span>
            <span className={restaurant.isOpen ? 'open-now' : 'closed-now'}>
              {restaurant.isOpen ? '● Open Now' : '● Closed'}
            </span>
          </div>

          {/* About */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'ریسٹورنٹ کا تعارف' : 'About Restaurant'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {restaurant.description}
            </p>
          </div>

          {/* Menu Highlights */}
          {restaurant.menu && (
            <div className="card">
              <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'مقبول مینو ڈشز' : 'Popular Menu Items'}</h3>
              <div className="stack">
                {restaurant.menu.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                    <div>
                      <strong>{item.name}</strong>
                      {item.desc && <p style={{ margin: '2px 0 0', color: 'var(--muted)', fontSize: 13 }}>{item.desc}</p>}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="price" style={{ fontSize: 16 }}>PKR {item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Facts */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'اوقات اور لوکیشن' : 'Timings & Location'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'پتہ' : 'Address'}</dt>
              <dd>{restaurant.address || `${restaurant.area}, ${restaurant.city}`}</dd>

              <dt>{lang === 'ur' ? 'اوقات' : 'Hours'}</dt>
              <dd>{restaurant.openingHours || '12:00 PM - 01:00 AM'}</dd>

              <dt>{lang === 'ur' ? 'اوسط خرچہ' : 'Price Range'}</dt>
              <dd>{restaurant.priceLevel || 'PKR 1,000 - 3,000'}</dd>
            </dl>
          </div>
        </div>

        {/* Sticky Aside */}
        <aside>
          <div className="card stack">
            <div>
              <span className="meta">{lang === 'ur' ? 'آرڈر و بکنگ' : 'Direct Orders'}</span>
              <div className="price" style={{ fontSize: 22 }}>
                {restaurant.priceLevel || 'PKR 1,200 - 3,500'}
              </div>
            </div>

            {restaurant.phone && (
              <a href={`tel:${restaurant.phone}`} className="btn btn-primary" style={{ width: '100%' }}>
                📞 {lang === 'ur' ? 'آرڈر کے لیے کال کریں' : 'Call for Table / Order'}
              </a>
            )}

            {restaurant.whatsapp && (
              <a
                href={`https://wa.me/${restaurant.whatsapp.replace(/\D/g, '')}?text=Table reservation & order inquiry for ${restaurant.name} on PakTrend`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
                style={{ width: '100%' }}
              >
                💬 WhatsApp Order
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Restaurant link copied!');
              }}
              className="btn btn-ghost btn-sm"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'شیئر کریں' : 'Share Restaurant'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default RestaurantDetail;
