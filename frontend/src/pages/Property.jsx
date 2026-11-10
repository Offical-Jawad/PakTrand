import React, { useState } from 'react';
import { PropertyCard } from '../components/PropertyCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

const PROP_TYPES = [
  { id: 'all', en: 'All Types', ur: 'تمام' },
  { id: 'house', en: 'Houses', ur: 'گھر' },
  { id: 'apartment', en: 'Flats & Apartments', ur: 'فلیٹ' },
  { id: 'plot', en: 'Plots & Land', ur: 'پلاٹ' },
  { id: 'commercial', en: 'Commercial', ur: 'کمرشل' }
];

const SAMPLE_PROPERTIES = [
  { id: 1, title: '5 Marla Brand New House For Sale', city: 'Gujranwala', area: 'Satellite Town', priceFormatted: 'PKR 1.2 Crore', type: 'house', purpose: 'Sale', bedrooms: 3, bathrooms: 3, size: '5 Marla', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600', whatsapp: '+923001234567' },
  { id: 2, title: '2 Bed Luxury Apartment for Rent', city: 'Lahore', area: 'DHA Phase 6', priceFormatted: 'PKR 65,000 / mo', type: 'apartment', purpose: 'Rent', bedrooms: 2, bathrooms: 2, size: '1,200 sqft', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600', whatsapp: '+923007654321' },
  { id: 3, title: '10 Marla Prime Corner Plot', city: 'Islamabad', area: 'F-7/4', priceFormatted: 'PKR 4.5 Crore', type: 'plot', purpose: 'Sale', bedrooms: 0, bathrooms: 0, size: '10 Marla', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', whatsapp: '+923009876543' },
  { id: 4, title: 'Main Boulevard Commercial Shop', city: 'Karachi', area: 'Clifton Block 2', priceFormatted: 'PKR 85,000 / mo', type: 'commercial', purpose: 'Rent', bedrooms: 0, bathrooms: 1, size: '450 sqft', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600', whatsapp: '+923001122334' },
  { id: 5, title: '1 Kanal Spanish Design Villa', city: 'Lahore', area: 'Bahria Town', priceFormatted: 'PKR 5.2 Crore', type: 'house', purpose: 'Sale', bedrooms: 5, bathrooms: 6, size: '1 Kanal', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600', whatsapp: '+923005544332' },
  { id: 6, title: 'Studio Apartment for Executive', city: 'Islamabad', area: 'Blue Area', priceFormatted: 'PKR 45,000 / mo', type: 'apartment', purpose: 'Rent', bedrooms: 1, bathrooms: 1, size: '550 sqft', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600', whatsapp: '+923003322114' }
];

export const Property = () => {
  const { lang } = useLanguage();
  const [activePurpose, setActivePurpose] = useState('all');
  const [activeType, setActiveType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQ, setSearchQ] = useState('');

  const filtered = SAMPLE_PROPERTIES.filter((p) => {
    const matchPurpose = activePurpose === 'all' || p.purpose.toLowerCase() === activePurpose.toLowerCase();
    const matchType = activeType === 'all' || p.type === activeType;
    const matchCity = selectedCity === 'all' || p.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchQ =
      !searchQ ||
      p.title.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.area.toLowerCase().includes(searchQ.toLowerCase());
    return matchPurpose && matchType && matchCity && matchQ;
  });

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Gujranwala', 'Faisalabad', 'Rawalpindi'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'پراپرٹی و رئیل اسٹیٹ' : 'Properties in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'مکانات، اپارٹمنٹس، پلاٹس اور کمرشل جگہیں خریدیں یا کرائے پر حاصل کریں'
            : 'Buy, rent, and invest in verified residential homes, plots, and commercial properties across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پراپرٹی' : 'Property' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="pr-search">{lang === 'ur' ? 'پراپرٹی تلاش کریں' : 'Search Property'}</label>
              <input
                id="pr-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'سوسائٹی، فیز، یا علاقہ...' : 'Society, area, or size...'}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'مقصد' : 'Purpose'}</h4>
              <div className="chip-row">
                {[
                  { id: 'all', en: 'All', ur: 'تمام' },
                  { id: 'Sale', en: 'For Sale', ur: 'برائے فروخت' },
                  { id: 'Rent', en: 'For Rent', ur: 'برائے کرایہ' }
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="chip"
                    aria-pressed={activePurpose === p.id}
                    onClick={() => setActivePurpose(p.id)}
                  >
                    {lang === 'ur' ? p.ur : p.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'پراپرٹی کی قسم' : 'Property Type'}</h4>
              <div className="chip-row">
                {PROP_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="chip"
                    aria-pressed={activeType === t.id}
                    onClick={() => setActiveType(t.id)}
                  >
                    {lang === 'ur' ? t.ur : t.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'شہر' : 'City'}</h4>
              <div className="chip-row">
                {cities.map((ct) => (
                  <button
                    key={ct}
                    type="button"
                    className="chip"
                    aria-pressed={selectedCity.toLowerCase() === ct.toLowerCase()}
                    onClick={() => setSelectedCity(ct)}
                  >
                    {ct === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : ct}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActivePurpose('all');
                  setActiveType('all');
                  setSelectedCity('all');
                }}
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
              >
                {lang === 'ur' ? 'ری سیٹ فلٹرز' : 'Reset Filters'}
              </button>
            </div>
          </div>
        </aside>

        {/* Results */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{filtered.length}</strong> {lang === 'ur' ? 'پراپرٹیز دستیاب' : 'properties available'}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی پراپرٹی نہیں ملی' : 'No properties found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنے فلٹرز تبدیل کر کے کوشش کریں۔' : 'Try adjusting your area or budget filters.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActivePurpose('all');
                  setActiveType('all');
                  setSelectedCity('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام لسٹنگز دیکھیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Property;
