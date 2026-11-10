import React, { useState } from 'react';
import { DealCard } from '../components/DealCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

const DEAL_CATEGORIES = [
  { id: 'all', en: 'All Deals', ur: 'تمام' },
  { id: 'food', en: 'Food & Dining', ur: 'کھانا' },
  { id: 'electronics', en: 'Electronics', ur: 'الیکٹرانکس' },
  { id: 'fashion', en: 'Fashion & Clothes', ur: 'فیشن' },
  { id: 'services', en: 'Services', ur: 'سروسز' },
  { id: 'home', en: 'Home & Living', ur: 'گھر' }
];

const SAMPLE_DEALS = [
  { id: 1, title: 'Shinwari Karahi Family Platter Deal', business: 'Shinwari Dhaba', category: 'food', city: 'Lahore', originalPrice: 2800, newPrice: 1899, discount: '32% OFF', coupon: 'SHINWARI32', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600' },
  { id: 2, title: 'iPhone 15 Pro Max 256GB Bundle Deal', business: 'Mobile World PK', category: 'electronics', city: 'Karachi', originalPrice: 460000, newPrice: 415000, discount: 'PKR 45K OFF', coupon: 'IPHONE45', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600' },
  { id: 3, title: '50% Off Summer Lawn Mega Sale', business: 'Gul Ahmed Textiles', category: 'fashion', city: 'All Pakistan', originalPrice: 5000, newPrice: 2499, discount: '50% OFF', coupon: 'LAWN50', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600' },
  { id: 4, title: 'Double Large Pizza Combo with Drinks', business: 'Pizza Palace', category: 'food', city: 'Islamabad', originalPrice: 2400, newPrice: 1599, discount: '33% OFF', coupon: 'PIZZA33', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600' },
  { id: 5, title: 'Complete Inverter AC Gas Refill & Service', business: 'Cool Master AC Repair', category: 'services', city: 'Faisalabad', originalPrice: 4500, newPrice: 2999, discount: '35% OFF', coupon: 'COOL35', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600' },
  { id: 6, title: 'Modern Bridal Bedroom Furniture Package', business: 'Interwood Furniture', category: 'home', city: 'Gujranwala', originalPrice: 95000, newPrice: 72000, discount: 'PKR 23K OFF', coupon: 'WOOD23', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600' }
];

export const Deals = () => {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQ, setSearchQ] = useState('');

  const filtered = SAMPLE_DEALS.filter((d) => {
    const matchCat = activeCategory === 'all' || d.category === activeCategory;
    const matchCity = selectedCity === 'all' || d.city.toLowerCase().includes(selectedCity.toLowerCase()) || d.city === 'All Pakistan';
    const matchQ =
      !searchQ ||
      d.title.toLowerCase().includes(searchQ.toLowerCase()) ||
      d.business.toLowerCase().includes(searchQ.toLowerCase());
    return matchCat && matchCity && matchQ;
  });

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Gujranwala', 'Faisalabad'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'آج کی بہترین ڈیلز و آفرز' : 'Deals & Discounts in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'ریسٹورنٹ واؤچرز، شاپنگ سیلز اور الیکٹرانکس پر خصوصی ڈسکاؤنٹس'
            : 'Verified coupons, flash sales, restaurant discounts, and bundle savings across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ڈیلز' : 'Deals' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="d-search">{lang === 'ur' ? 'ڈیل تلاش کریں' : 'Search Deals'}</label>
              <input
                id="d-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'مثلاً کڑاہی، پیزا، موبائل...' : 'e.g. Pizza, iPhone, Lawn...'}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'کیٹیگری' : 'Category'}</h4>
              <div className="chip-row">
                {DEAL_CATEGORIES.map((c) => (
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

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveCategory('all');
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
              <strong>{filtered.length}</strong> {lang === 'ur' ? 'ڈیلز دستیاب' : 'active deals found'}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی ڈیل نہیں ملی' : 'No deals found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنا فلٹر تبدیل کر کے کوشش کریں۔' : 'Try searching another category.'}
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
                {lang === 'ur' ? 'تمام ڈیلز دیکھیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {filtered.map((d) => (
                <DealCard key={d.id} deal={d} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Deals;
