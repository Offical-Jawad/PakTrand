import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { serviceApi } from '../services/serviceApi';
import { ServiceCard } from '../components/ServiceCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const Services = () => {
  const [searchParams] = useSearchParams();
  const { lang } = useLanguage();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [city, setCity] = useState(searchParams.get('city') || 'all');
  const [category, setCategory] = useState(searchParams.get('cat') || 'all');

  const categories = [
    { id: 'all', labelEn: 'All Services', labelUr: 'تمام سروسز' },
    { id: 'AC Technician', labelEn: 'AC Technician', labelUr: 'اے سی ٹیکنیشن' },
    { id: 'Electrician', labelEn: 'Electrician', labelUr: 'الیکٹریشن' },
    { id: 'Plumber', labelEn: 'Plumber', labelUr: 'پلمبر' },
    { id: 'Solar Technician', labelEn: 'Solar & UPS', labelUr: 'سولر و یو پی ایس' },
    { id: 'Web Developer', labelEn: 'Web & Digital', labelUr: 'ویب و آئی ٹی' },
    { id: 'Painter', labelEn: 'Painter', labelUr: 'پینٹر' },
    { id: 'Carpenter', labelEn: 'Carpenter', labelUr: 'بڑھئی' },
    { id: 'Cleaning', labelEn: 'Home Cleaning', labelUr: 'صفائی سروسز' }
  ];

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Gujranwala', 'Faisalabad', 'Rawalpindi'];

  useEffect(() => {
    loadServices();
  }, [city, category]);

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await serviceApi.getAll({
        city,
        category: category === 'all' ? 'all' : category,
        search
      });
      setServices(data);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadServices();
  };

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'ماہر کاریگر اور لوکل سروسز' : 'Skilled Services & Artisans'}
        subtitle={
          lang === 'ur'
            ? 'تصدیق شدہ الیکٹریشن، پلمبر، اے سی کاریگر اور فری لانسرز اپنے محلے میں تلاش کریں۔'
            : 'Find verified electricians, plumbers, HVAC technicians, mechanics, and IT specialists near you.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'سروسز' : 'Services' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <form onSubmit={handleSearch} className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="s-search">{lang === 'ur' ? 'سروس تلاش کریں' : 'Search Services'}</label>
              <input
                id="s-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'کاریگر یا سروس کا نام...' : 'e.g. Electrician, AC repair...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </form>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'کیٹیگری' : 'Service Type'}</h4>
              <div className="chip-row">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={category.toLowerCase() === c.id.toLowerCase()}
                    onClick={() => setCategory(c.id)}
                  >
                    {lang === 'ur' ? c.labelUr : c.labelEn}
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
                    aria-pressed={city.toLowerCase() === ct.toLowerCase()}
                    onClick={() => setCity(ct)}
                  >
                    {ct === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : ct}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              <button type="button" onClick={handleSearch} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                {lang === 'ur' ? 'تلاش' : 'Apply'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                  setCity('all');
                }}
                className="btn btn-ghost btn-sm"
              >
                {lang === 'ur' ? 'ری سیٹ' : 'Reset'}
              </button>
            </div>
          </div>
        </aside>

        {/* Results */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{services.length}</strong> {lang === 'ur' ? 'ماہر کاریگر دستیاب' : 'service providers found'}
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
          ) : services.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی کاریگر نہیں ملا' : 'No service providers found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنا فلٹر یا شہر تبدیل کر کے کوشش کریں۔' : 'Try searching another service or city.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                  setCity('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'فلٹرز صاف کریں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {services.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Services;
