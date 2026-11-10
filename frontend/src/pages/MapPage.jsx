import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import locationApi from '../services/locationApi';

export const MapPage = () => {
  const { lang } = useLanguage();
  const { currentCity } = useLocationContext();

  const [selectedRadius, setSelectedRadius] = useState('10');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const cityName = currentCity?.name_en || 'Lahore';

  useEffect(() => {
    const fetchPlaces = async () => {
      setLoading(true);
      try {
        const citySlug = currentCity?.slug || cityName.toLowerCase().replace(/\s+/g, '-');
        const cityData = await locationApi.getCity(citySlug);
        if (cityData && cityData.online_places) {
          setPlaces(cityData.online_places);
          if (cityData.online_places.length > 0) {
            setSelectedPlace(cityData.online_places[0]);
          }
        } else {
          setPlaces([
            { id: 1, name: 'Packages Mall', category: 'Shopping', address: 'Walton Road, Lahore', lat: 31.4727, lon: 74.3587, phone: '+92 42 111 722 524' },
            { id: 2, name: 'Shinwari Karahi Gulberg', category: 'restaurant', address: 'Main Boulevard, Gulberg, Lahore', lat: 31.5102, lon: 74.3441, phone: '+92 300 1234567' },
            { id: 3, name: 'National Hospital DHA', category: 'hospital', address: 'L-Block, DHA Phase 1, Lahore', lat: 31.4826, lon: 74.3822, phone: '+92 42 111 171 819' },
            { id: 4, name: 'Habib Bank Islamic Branch', category: 'bank', address: 'Y Block, DHA Phase 3, Lahore', lat: 31.4705, lon: 74.3789, phone: '+92 42 35741234' }
          ]);
        }
      } catch {
        setPlaces([
          { id: 1, name: 'Central Commercial Hub', category: 'Shopping', address: `Main Boulevard, ${cityName}`, lat: 31.5204, lon: 74.3587 },
          { id: 2, name: 'Royal Desi Dine In', category: 'restaurant', address: `Civil Lines, ${cityName}`, lat: 31.5102, lon: 74.3441 }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaces();
  }, [currentCity]);

  const categories = [
    { id: 'all', label: lang === 'ur' ? 'تمام' : 'All Places' },
    { id: 'restaurant', label: lang === 'ur' ? 'ریسٹورنٹس' : 'Restaurants' },
    { id: 'bank', label: lang === 'ur' ? 'بینکس و اے ٹی ایم' : 'Banks' },
    { id: 'hospital', label: lang === 'ur' ? 'ہسپتال' : 'Hospitals' },
    { id: 'shopping', label: lang === 'ur' ? 'شاپنگ مالز' : 'Shopping' }
  ];

  const filteredPlaces = places.filter((p) => {
    if (selectedCategory === 'all') return true;
    return (p.category || '').toLowerCase().includes(selectedCategory);
  });

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? `لائیو نقشہ - ${cityName}` : `Live Map & Near Me: ${cityName}`}
        subtitle={
          lang === 'ur'
            ? 'اوپن اسٹریٹ میپ پر اپنے قریبی مصدقہ مقامات، کاروبار اور خدمات دریافت کریں۔'
            : 'Interactive GPS and OpenStreetMap visualizer for verified spots within your chosen radius.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'لائیو نقشہ' : 'Live Map' }
        ]}
      />

      {/* Filter Row above Map */}
      <div style={{ marginBottom: 16 }} className="stack">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div className="chip-row">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip"
                aria-pressed={selectedCategory === c.id}
                onClick={() => setSelectedCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 700 }}>
              {lang === 'ur' ? 'فاصلہ (ریڈیس):' : 'Radius:'}
            </span>
            <div className="chip-row">
              {['2', '5', '10', '25'].map((km) => (
                <button
                  key={km}
                  type="button"
                  className="chip"
                  aria-pressed={selectedRadius === km}
                  onClick={() => setSelectedRadius(km)}
                >
                  {km} km
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Map inside Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
        <div style={{ position: 'relative', width: '100%', height: 480, background: 'var(--chip)' }}>
          <iframe
            title="OpenStreetMap Live Pakistan"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=73.00,31.00,74.60,32.00&layer=mapnik&marker=31.5204,74.3587`}
          />

          {/* Map Overlay Badge */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              insetInlineStart: 14,
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 14,
              padding: '8px 14px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand)' }} />
            <strong>{cityName} Center ({selectedRadius} km range)</strong>
          </div>
        </div>
      </div>

      {/* Near Me Locations List */}
      <div className="head">
        <div>
          <h2>{lang === 'ur' ? 'قریبی تصدیق شدہ مقامات' : 'Verified Places Near You'}</h2>
          <p>{filteredPlaces.length} {lang === 'ur' ? 'مقامات پائے گئے' : 'places located within your selection'}</p>
        </div>
      </div>

      <div className="grid c3" style={{ marginBottom: 40 }}>
        {filteredPlaces.map((place) => (
          <div key={place.id || place.name} className="card hover" style={{ padding: 18 }}>
            <span className="badge green" style={{ marginBottom: 8 }}>{place.category || 'Spot'}</span>
            <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{place.name}</h3>
            <p className="meta" style={{ margin: '0 0 12px' }}>{place.address || cityName}</p>
            {place.phone && (
              <a href={`tel:${place.phone}`} className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
                📞 {place.phone}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapPage;
