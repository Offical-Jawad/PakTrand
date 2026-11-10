import React, { useState, useEffect } from 'react';
import { RestaurantCard } from '../components/RestaurantCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

const FOOD_CATEGORIES = [
  { id: 'all', en: 'All Food', ur: 'تمام' },
  { id: 'desi', en: 'Desi & Karahi', ur: 'دیسی کڑاہی' },
  { id: 'biryani', en: 'Biryani & Pulao', ur: 'بریانی و پلاؤ' },
  { id: 'fastfood', en: 'Burgers & Fast Food', ur: 'فاسٹ فوڈ' },
  { id: 'pizza', en: 'Pizza', ur: 'پیزا' },
  { id: 'chinese', en: 'Chinese', ur: 'چائنیز' },
  { id: 'cafe', en: 'Café & Tea', ur: 'کیفے' }
];

const SAMPLE_RESTAURANTS = [
  { id: 1, name: 'Shinwari Dhaba & Karahi', category: 'desi', cuisine: 'Shinwari, Chapli Kebab, Mutton', city: 'Lahore', area: 'Gulberg', rating: 4.8, reviewCount: 1240, priceLevel: 'PKR 1,200 - 3,500', isOpen: true, deliveryAvailable: true, phone: '+923001234567', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600' },
  { id: 2, name: 'Savor Foods Islamabad', category: 'desi', cuisine: 'Pulao Kabab, Roast, Desi', city: 'Islamabad', area: 'Blue Area', rating: 4.6, reviewCount: 876, priceLevel: 'PKR 450 - 950', isOpen: true, deliveryAvailable: true, phone: '+923007654321', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600' },
  { id: 3, name: 'Kolachi Seafood Do Darya', category: 'desi', cuisine: 'Karahi, Sajji, Grilled Prawns', city: 'Karachi', area: 'Do Darya', rating: 4.9, reviewCount: 2100, priceLevel: 'PKR 2,000 - 5,000', isOpen: true, deliveryAvailable: false, phone: '+923009876543', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600' },
  { id: 4, name: 'Student Biryani Karachi', category: 'biryani', cuisine: 'Zafarani Biryani, Shami, Raita', city: 'Karachi', area: 'Saddar', rating: 4.5, reviewCount: 3400, priceLevel: 'PKR 350 - 800', isOpen: true, deliveryAvailable: true, phone: '+923001122334', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600' },
  { id: 5, name: 'Sufi Shinwari Namak Mandi', category: 'desi', cuisine: 'Namkeen Karahi, Tikka, Dumba', city: 'Peshawar', area: 'Namak Mandi', rating: 4.9, reviewCount: 4200, priceLevel: 'PKR 1,500 - 4,000', isOpen: true, deliveryAvailable: true, phone: '+923005544332', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600' },
  { id: 6, name: 'The Hot Spot Café', category: 'cafe', cuisine: 'Espresso, Sandwiches, Brownies', city: 'Islamabad', area: 'F-7 Markaz', rating: 4.6, reviewCount: 890, priceLevel: 'PKR 800 - 2,200', isOpen: true, deliveryAvailable: true, phone: '+923003322114', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600' }
];

export const Restaurants = () => {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  let filtered = SAMPLE_RESTAURANTS.filter((r) => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory;
    const matchCity = selectedCity === 'all' || r.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchQ =
      !searchQ ||
      r.name.toLowerCase().includes(searchQ.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQ.toLowerCase());
    const matchOpen = !onlyOpen || r.isOpen;
    return matchCat && matchCity && matchQ && matchOpen;
  });

  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Gujranwala', 'Faisalabad'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'بہترین ریسٹورنٹس و فوڈ' : 'Restaurants & Food in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'دیسی کڑاہی، پشاوری تکہ، بریانی، پیزا اور کیفے مینو اپنے شہر میں تلاش کریں'
            : 'Explore top-rated Desi Karahi, BBQ, Biryani spots, cafes, and delivery restaurants in Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ریسٹورنٹس' : 'Restaurants' }
        ]}
      />

      <div className="listing-layout">
        {/* Sidebar Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="r-search">{lang === 'ur' ? 'کھانا یا ریسٹورنٹ تلاش کریں' : 'Search Dining'}</label>
              <input
                id="r-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'مثلاً کڑاہی، شنواری، برگر...' : 'Shinwari, Karahi, Biryani...'}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'کھانے کی قسم' : 'Cuisine'}</h4>
              <div className="chip-row">
                {FOOD_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={activeCategory === c.id}
                    onClick={() => setActiveCategory(c.id)}
                  >
                    {lang === 'ur' ? c.ur : c.en}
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

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'سہولیات' : 'Preferences'}</h4>
              <div className="chip-row">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={onlyOpen}
                  onClick={() => setOnlyOpen(!onlyOpen)}
                >
                  🟢 {lang === 'ur' ? 'ابھی کھلا ہے' : 'Open Now'}
                </button>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveCategory('all');
                  setSelectedCity('all');
                  setOnlyOpen(false);
                }}
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
              >
                {lang === 'ur' ? 'ری سیٹ فلٹرز' : 'Reset All'}
              </button>
            </div>
          </div>
        </aside>

        {/* Results */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{filtered.length}</strong> {lang === 'ur' ? 'ریسٹورنٹس پائے گئے' : 'restaurants found'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label htmlFor="r-sort" style={{ fontSize: 14, color: 'var(--muted)' }}>Sort:</label>
              <select
                id="r-sort"
                className="select"
                style={{ width: 'auto', padding: '6px 12px', minHeight: 36, fontSize: 14 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">{lang === 'ur' ? 'اعلیٰ ریٹنگ' : 'Top Rated'}</option>
                <option value="popular">{lang === 'ur' ? 'مقبول ترین' : 'Most Popular'}</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی ریسٹورنٹ نہیں ملا' : 'No restaurants found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنا فلٹر تبدیل کر کے دوبارہ کوشش کریں۔' : 'Try searching another dish or location.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveCategory('all');
                  setSelectedCity('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام ریسٹورنٹ دکھائیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {filtered.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Restaurants;
