import React, { useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot, faBuilding, faUtensils, faBriefcase, faHouse,
  faCar, faTag, faCalendarDays, faArrowRight,
  faMountain, faUsers, faFlag
} from '@fortawesome/free-solid-svg-icons';
import { getProvinceBySlug, PROVINCES } from '../data/provinces';
import { getCitiesByProvince } from '../data/cities';
import { useLanguage } from '../context/LanguageContext';
import { PageHead } from '../components/PageHead';

const EXPLORE_LINKS = [
  { icon: faBuilding,     en: 'Businesses',   ur: 'کاروبار',    path: 'businesses' },
  { icon: faUtensils,     en: 'Restaurants',  ur: 'ریسٹورنٹ',  path: 'restaurants' },
  { icon: faBriefcase,    en: 'Jobs',         ur: 'جابز',        path: 'jobs' },
  { icon: faHouse,        en: 'Property',     ur: 'پراپرٹی',    path: 'property' },
  { icon: faCar,          en: 'Vehicles',     ur: 'گاڑیاں',     path: 'vehicles' },
  { icon: faTag,          en: 'Deals',        ur: 'ڈیلز',       path: 'deals' },
  { icon: faCalendarDays, en: 'Events',       ur: 'ایونٹس',     path: 'events' },
];

const ProvincePage = () => {
  const { slug: paramSlug } = useParams();
  const location = useLocation();
  const { lang } = useLanguage();
  const slug = paramSlug || location.pathname.replace('/', '');
  const province = getProvinceBySlug(slug);
  const cities = province ? getCitiesByProvince(slug) : [];

  useEffect(() => {
    if (province) {
      document.title = `${province.nameEn} | PakTrend`;
    }
  }, [province]);

  if (!province) {
    return (
      <div className="wrap" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="empty">
          <h2>Province Not Found</h2>
          <p className="muted">The province or region you are looking for does not exist.</p>
          <Link to="/pakistan" className="btn btn-primary" style={{ marginTop: '14px' }}>
            View All Provinces
          </Link>
        </div>
      </div>
    );
  }

  const title = lang === 'ur' ? province.nameUr : province.nameEn;

  return (
    <div className="wrap">
      <PageHead
        title={title}
        subtitle={`${province.population} population • ${province.area} • ${cities.length} major cities`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Pakistan', to: '/pakistan' },
          { label: province.nameEn }
        ]}
      />

      {/* Main Grid: Description & Quick Links */}
      <div className="detail" style={{ padding: '10px 0 30px' }}>
        <div className="stack" style={{ gap: '20px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ margin: 0, fontSize: '22px' }}>
              {lang === 'ur' ? `${province.nameUr} کے بارے میں` : `About ${province.nameEn}`}
            </h2>
            <p className="muted" style={{ margin: 0, fontSize: '15px', lineHeight: 1.7 }}>
              {province.description}
            </p>

            {/* Highlights */}
            {province.highlights && (
              <div style={{ marginTop: '10px' }}>
                <span className="muted" style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                  {lang === 'ur' ? 'مشہور مقامات' : 'Famous Highlights'}
                </span>
                <div className="chip-row">
                  {province.highlights.map(h => (
                    <span key={h} className="badge soft" style={{ padding: '6px 14px' }}>
                      <FontAwesomeIcon icon={faMountain} style={{ color: 'var(--brand)', marginRight: '6px' }} />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cities Section */}
          {cities.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ margin: 0, fontSize: '20px' }}>
                  {lang === 'ur' ? `${province.nameUr} کے شہر` : `Cities in ${province.nameEn}`}
                </h3>
                <span className="muted" style={{ fontSize: '13px' }}>{cities.length} cities</span>
              </div>

              <div className="cities">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/city/${city.slug}`}
                    className="city"
                  >
                    <div className="t">
                      <strong>
                        {lang === 'ur' ? city.nameUr : city.nameEn}
                        <span>({lang === 'ur' ? city.nameEn : city.nameUr})</span>
                      </strong>
                      <small>{city.count.toLocaleString()} listings</small>
                    </div>
                    <span className="tag">Explore</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="stack" style={{ gap: '18px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>
              {lang === 'ur' ? `${province.nameUr} میں دریافت کریں` : `Explore in ${province.nameEn}`}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {EXPLORE_LINKS.map(l => (
                <Link
                  key={l.path}
                  to={`/${l.path}`}
                  className="btn btn-ghost btn-sm"
                  style={{ justifyContent: 'space-between' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FontAwesomeIcon icon={l.icon} style={{ color: 'var(--brand)' }} />
                    <span>{lang === 'ur' ? l.ur : l.en}</span>
                  </span>
                  <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: '10px' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Other Provinces */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Other Regions</h3>
            <div className="chip-row">
              {PROVINCES.filter(p => p.slug !== slug).map(p => (
                <Link key={p.id} to={`/province/${p.slug}`} className="chip" style={{ fontSize: '12px' }}>
                  {lang === 'ur' ? p.nameUr : p.nameEn}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProvincePage;
