import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { businessApi } from '../services/businessApi';
import { BusinessCard } from '../components/BusinessCard';
import PageHead from '../components/PageHead';
import { CITIES } from '../data/cities';
import { useLanguage } from '../context/LanguageContext';

export const Businesses = () => {
  const [searchParams] = useSearchParams();
  const { lang } = useLanguage();

  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || 'all');
  const [sortBy, setSortBy] = useState('relevant');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);

  useEffect(() => {
    loadData();
  }, [selectedCity, sortBy, onlyOpen, onlyVerified]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await businessApi.getAll({
        city: selectedCity,
        search: searchTerm,
        sort: sortBy
      });
      let result = [...data];
      if (onlyOpen) result = result.filter((b) => b.isOpen);
      if (onlyVerified) result = result.filter((b) => b.isVerified);
      setBusinesses(result);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData();
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCity('all');
    setSortBy('relevant');
    setOnlyOpen(false);
    setOnlyVerified(false);
  };

  const popularCities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Gujranwala', 'Faisalabad', 'Rawalpindi', 'Peshawar', 'Multan'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'تصدیق شدہ کاروباری ڈائرکٹری' : 'Verified Businesses in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'پاکستان کے تمام بڑے شہروں میں تصدیق شدہ دکانیں، کارخانے، ڈیلرز اور سروس کمپنیاں'
            : 'Explore verified shops, distributors, agencies, and retail hubs across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'کاروبار' : 'Businesses' }
        ]}
      />

      <div className="listing-layout">
        {/* Sidebar Filters on Desktop / Top Chips on Mobile */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <form onSubmit={handleSearchSubmit} className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="b-search">{lang === 'ur' ? 'تلاش کریں' : 'Search'}</label>
              <input
                id="b-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'کاروبار کا نام یا کیٹیگری...' : 'Name or category...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'شہر' : 'City'}</h4>
              <div className="chip-row">
                {popularCities.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="chip"
                    aria-pressed={selectedCity.toLowerCase() === c.toLowerCase()}
                    onClick={() => setSelectedCity(c)}
                  >
                    {c === 'all' ? (lang === 'ur' ? 'تمام شہر' : 'All') : c}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'فلٹرز' : 'Filters'}</h4>
              <div className="chip-row">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={onlyVerified}
                  onClick={() => setOnlyVerified(!onlyVerified)}
                >
                  ✓ {lang === 'ur' ? 'صرف تصدیق شدہ' : 'Verified'}
                </button>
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

            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              <button type="button" onClick={handleSearchSubmit} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                {lang === 'ur' ? 'تلاش' : 'Apply'}
              </button>
              <button type="button" onClick={resetFilters} className="btn btn-ghost btn-sm">
                {lang === 'ur' ? 'ری سیٹ' : 'Reset'}
              </button>
            </div>
          </div>
        </aside>

        {/* Listings Result Grid */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{businesses.length}</strong> {lang === 'ur' ? 'کاروبار پائے گئے' : 'businesses found'}
              {selectedCity !== 'all' && ` in ${selectedCity}`}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label htmlFor="b-sort" style={{ fontSize: 14, color: 'var(--muted)' }}>Sort:</label>
              <select
                id="b-sort"
                className="select"
                style={{ width: 'auto', padding: '6px 12px', minHeight: 36, fontSize: 14 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="relevant">{lang === 'ur' ? 'نمایاں' : 'Most Relevant'}</option>
                <option value="rating">{lang === 'ur' ? 'اعلیٰ ریٹنگ' : 'Highest Rated'}</option>
                <option value="reviews">{lang === 'ur' ? 'زیادہ آراء' : 'Most Reviews'}</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid c3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="card" style={{ height: 260 }}>
                  <div className="skel" style={{ height: 140, marginBottom: 12 }} />
                  <div className="skel" style={{ height: 20, width: '70%', marginBottom: 8 }} />
                  <div className="skel" style={{ height: 16, width: '40%' }} />
                </div>
              ))}
            </div>
          ) : businesses.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی کاروبار نہیں ملا' : 'No businesses found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur'
                  ? 'اپنے فلٹرز تبدیل کر کے دوبارہ کوشش کریں۔'
                  : 'Try changing your search keywords or city filter.'}
              </p>
              <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm">
                {lang === 'ur' ? 'فلٹرز صاف کریں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {businesses.map((business) => (
                <BusinessCard key={business.id || business.slug} business={business} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Businesses;
