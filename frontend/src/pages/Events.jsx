import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import v2Api from '../services/v2Api';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const Events = () => {
  const { lang } = useLanguage();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cityFilter, setCityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    fetchEvents();
  }, [cityFilter, categoryFilter, priceFilter]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (cityFilter !== 'all') params.city = cityFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (priceFilter === 'free') params.is_free = true;
      if (priceFilter === 'paid') params.is_free = false;

      const res = await v2Api.listEvents(params);
      setEvents(res.data || []);
    } catch {
      setEvents([
        {
          id: 1,
          title: 'Lahore Tech & AI Expo 2026',
          slug: 'lahore-tech-ai-expo-2026',
          category: 'Conferences',
          city: 'Lahore',
          area: 'Gulberg III',
          cover_image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
          description: "Pakistan's flagship technology exhibition showcasing AI breakthroughs.",
          start_date: 'Oct 15, 2026',
          is_free: true,
          ticket_price: 0,
          organizer_name: 'Pakistan IT Board'
        },
        {
          id: 2,
          title: 'Karachi Food & Cultural Mela',
          slug: 'karachi-food-cultural-mela',
          category: 'Festivals',
          city: 'Karachi',
          area: 'Clifton',
          cover_image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
          description: 'Experience the authentic flavors of Karachi: biryani, live sufi music, and stalls.',
          start_date: 'Oct 22, 2026',
          is_free: false,
          ticket_price: 500,
          organizer_name: 'Sindh Cultural Foundation'
        },
        {
          id: 3,
          title: 'Islamabad Startup & Investor Summit',
          slug: 'islamabad-startup-investor-summit',
          category: 'Business',
          city: 'Islamabad',
          area: 'Sector G-5',
          cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
          description: 'Meet regional venture capitalists, angel investors, and disruptive founders.',
          start_date: 'Nov 05, 2026',
          is_free: false,
          ticket_price: 1500,
          organizer_name: 'Pak Startup Alliance'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Faisalabad'];
  const categories = ['all', 'Conferences', 'Festivals', 'Business', 'Expos'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'ایونٹس اور نمائشیں' : 'Events, Expos & Summits'}
        subtitle={
          lang === 'ur'
            ? 'پاکستان بھر میں ٹیکنالوجی نمائشیں، کلچرل میلے اور کاروباری کانفرنسز'
            : 'Discover business summits, cultural festivals, exhibitions, and trade expos in Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ایونٹس' : 'Events' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="filter-group">
              <h4>{lang === 'ur' ? 'کیٹیگری' : 'Category'}</h4>
              <div className="chip-row">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="chip"
                    aria-pressed={categoryFilter === c}
                    onClick={() => setCategoryFilter(c)}
                  >
                    {c === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : c}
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
                    aria-pressed={cityFilter === ct}
                    onClick={() => setCityFilter(ct)}
                  >
                    {ct === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : ct}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'ٹکٹ' : 'Entry Type'}</h4>
              <div className="chip-row">
                {[
                  { id: 'all', label: lang === 'ur' ? 'تمام' : 'All' },
                  { id: 'free', label: lang === 'ur' ? 'مفت داخلہ' : 'Free Entry' },
                  { id: 'paid', label: lang === 'ur' ? 'ٹکٹ والی' : 'Paid' }
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="chip"
                    aria-pressed={priceFilter === p.id}
                    onClick={() => setPriceFilter(p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setCityFilter('all');
                  setCategoryFilter('all');
                  setPriceFilter('all');
                }}
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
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
              <strong>{events.length}</strong> {lang === 'ur' ? 'ایونٹس ملے' : 'upcoming events found'}
            </div>
          </div>

          {loading ? (
            <div className="grid c3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="card" style={{ height: 260 }}>
                  <div className="skel" style={{ height: 140, marginBottom: 12 }} />
                  <div className="skel" style={{ height: 20, width: '70%', marginBottom: 8 }} />
                  <div className="skel" style={{ height: 16, width: '40%' }} />
                </div>
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی ایونٹ نہیں ملا' : 'No upcoming events found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنا فلٹر تبدیل کر کے کوشش کریں۔' : 'Try adjusting your city or category.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCityFilter('all');
                  setCategoryFilter('all');
                  setPriceFilter('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام ایونٹس دیکھیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {events.map((ev) => (
                <article key={ev.id} className="card listing hover">
                  <div
                    className="media"
                    style={{ backgroundImage: `url(${ev.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'})` }}
                  >
                    <span className={`badge ${ev.is_free ? 'green' : ''}`}>
                      {ev.is_free ? (lang === 'ur' ? 'مفت داخلہ' : 'Free Entry') : `PKR ${ev.ticket_price}`}
                    </span>
                  </div>

                  <div className="body">
                    <div className="meta">
                      📅 {ev.start_date} • {ev.city}
                    </div>

                    <h3>
                      <Link to={`/event/${ev.slug || ev.id}`}>{ev.title}</Link>
                    </h3>

                    <p className="meta" style={{ margin: 0, lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {ev.description}
                    </p>

                    <div className="actions">
                      <Link to={`/event/${ev.slug || ev.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                        {lang === 'ur' ? 'تفصیلات و رجسٹریشن' : 'View & Register'}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Events;
