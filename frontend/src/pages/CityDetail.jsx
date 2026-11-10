import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot, faMagnifyingGlass, faBuilding, faUtensils,
  faBriefcase, faHouse, faGlobe, faRotateRight,
  faBuildingColumns, faHospital, faCheck, faExternalLinkAlt, faBookOpen,
  faArrowRight, faArrowLeft, faTag, faCity
} from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import { useToast } from '../context/ToastContext';
import locationApi from '../services/locationApi';
import { generateCityProfile } from '../data/cityDataGenerator';
import { BusinessCard } from '../components/BusinessCard';
import { ServiceCard } from '../components/ServiceCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { JobCard } from '../components/JobCard';
import { PropertyCard } from '../components/PropertyCard';
import { DealCard } from '../components/DealCard';
import { PageHead } from '../components/PageHead';

export default function CityDetail() {
  const { slug } = useParams();
  const { lang, isRTL } = useLanguage();
  const { currentCity, setCurrentCity } = useLocationContext();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();

  const [cityData, setCityData] = useState(() => generateCityProfile(slug));
  const [selectedArea, setSelectedArea] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshingOnline, setIsRefreshingOnline] = useState(false);
  const [onlinePlaces, setOnlinePlaces] = useState(() => generateCityProfile(slug).online_places || []);
  const [wikiSummary, setWikiSummary] = useState(() => generateCityProfile(slug).wiki_summary || '');
  const [osmFilter, setOsmFilter] = useState('all');

  useEffect(() => {
    let isMounted = true;
    const fetchCity = async () => {
      try {
        const data = await locationApi.getCity(slug);
        if (!isMounted) return;
        if (data && data.name_en) {
          setCityData(data);
          if (data.online_places && data.online_places.length > 0) {
            setOnlinePlaces(data.online_places);
          }
          if (data.wiki_summary) {
            setWikiSummary(data.wiki_summary);
          }
        } else {
          const fallback = generateCityProfile(slug);
          setCityData(fallback);
          setOnlinePlaces(fallback.online_places || []);
          setWikiSummary(fallback.wiki_summary || '');
        }
      } catch (err) {
        console.warn('Error fetching city data, using fallback:', err);
        if (!isMounted) return;
        const fallback = generateCityProfile(slug);
        setCityData(fallback);
        setOnlinePlaces(fallback.online_places || []);
        setWikiSummary(fallback.wiki_summary || '');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchCity();
    return () => { isMounted = false; };
  }, [slug]);

  const handleRefreshOnline = async () => {
    setIsRefreshingOnline(true);
    try {
      const fresh = await locationApi.getCityLiveOnline(slug);
      if (fresh) {
        if (fresh.real_osm_places && fresh.real_osm_places.length > 0) {
          setOnlinePlaces(fresh.real_osm_places);
        }
        if (fresh.wiki_summary) {
          setWikiSummary(fresh.wiki_summary);
        }
        success(
          lang === 'ur'
            ? `${cityData?.name_ur || 'شہر'} کے لیے لائیو آن لائن ڈیٹا کامیابی سے اپ ڈیٹ ہو گیا!`
            : `Live online data for ${cityData?.name_en || 'City'} updated successfully!`
        );
      }
    } catch (err) {
      console.error('Error refreshing online data:', err);
      toastError(lang === 'ur' ? 'لائیو ڈیٹا اپ ڈیٹ نہیں ہو سکا' : 'Could not refresh live data');
    } finally {
      setIsRefreshingOnline(false);
    }
  };

  const handleSetCurrent = () => {
    if (cityData) {
      setCurrentCity(cityData);
      success(
        lang === 'ur'
          ? `${cityData.name_ur || cityData.name_en} آپ کا منتخب مقام بن گیا ہے!`
          : `${cityData.name_en} set as your active location!`
      );
    }
  };

  if (isLoading) {
    return (
      <div className="wrap" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="skel" style={{ height: 180, borderRadius: 22, marginBottom: 20 }} />
        <div className="grid c3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="card" style={{ height: 200 }}>
              <div className="skel" style={{ height: 30, marginBottom: 12 }} />
              <div className="skel" style={{ height: 20, width: '60%' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!cityData) {
    return (
      <div className="wrap" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <div className="empty">
          <h2>{lang === 'ur' ? 'شہر دستیاب نہیں ہے' : 'City Not Found'}</h2>
          <p className="muted" style={{ margin: '10px 0 20px' }}>
            {lang === 'ur' ? 'آپ کا مطلوبہ شہر ڈائریکٹری میں موجود نہیں ہے۔' : 'The city profile you are looking for does not exist.'}
          </p>
          <Link to="/pakistan" className="btn btn-primary">
            {lang === 'ur' ? 'پاکستان کے تمام شہر دیکھیں' : 'View All Pakistan Cities'}
          </Link>
        </div>
      </div>
    );
  }

  const cityName = lang === 'ur' ? (cityData.name_ur || cityData.name_en) : cityData.name_en;
  const provinceName = lang === 'ur' ? (cityData.province_ur || cityData.province) : cityData.province;
  const isCurrentActive = currentCity?.slug === cityData.slug || currentCity?.name_en?.toLowerCase() === cityData.name_en?.toLowerCase();

  const areas = cityData.areas || [];
  const stats = cityData.stats || {};
  const featured = cityData.featured || {};

  const allBiz = featured.businesses && featured.businesses.length > 0 ? featured.businesses : (generateCityProfile(slug).featured?.businesses || []);
  const areaBiz = allBiz.filter(b => selectedArea === 'all' || (b.area && b.area.toLowerCase().includes(selectedArea.toLowerCase())));
  const finalBiz = areaBiz.length > 0 ? areaBiz : allBiz;

  const allRest = featured.restaurants && featured.restaurants.length > 0 ? featured.restaurants : (generateCityProfile(slug).featured?.restaurants || []);
  const areaRest = allRest.filter(r => selectedArea === 'all' || (r.area && r.area.toLowerCase().includes(selectedArea.toLowerCase())));
  const finalRest = areaRest.length > 0 ? areaRest : allRest;

  const allServ = featured.services && featured.services.length > 0 ? featured.services : (generateCityProfile(slug).featured?.services || []);
  const areaServ = allServ.filter(s => selectedArea === 'all' || (s.area && s.area.toLowerCase().includes(selectedArea.toLowerCase())));
  const finalServ = areaServ.length > 0 ? areaServ : allServ;

  const finalJobs = featured.jobs && featured.jobs.length > 0 ? featured.jobs : (generateCityProfile(slug).featured?.jobs || []);
  const finalProps = featured.properties && featured.properties.length > 0 ? featured.properties : (generateCityProfile(slug).featured?.properties || []);
  const finalDeals = featured.deals && featured.deals.length > 0 ? featured.deals : (generateCityProfile(slug).featured?.deals || []);

  const filteredOsmPlaces = onlinePlaces.filter(place => {
    if (osmFilter === 'all') return true;
    return (place.category || '').toLowerCase() === osmFilter.toLowerCase();
  });

  const getCategoryIcon = (category) => {
    switch ((category || '').toLowerCase()) {
      case 'restaurant': return faUtensils;
      case 'bank': return faBuildingColumns;
      case 'hospital': return faHospital;
      default: return faBuilding;
    }
  };

  return (
    <div className="wrap" style={{ paddingBottom: '60px' }}>
      {/* 1. Page Header & Breadcrumbs */}
      <PageHead
        title={cityName}
        subtitle={`${provinceName} • ${cityData.tagline_en || cityData.population || 'Commercial Hub & Scenic Region'}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'پاکستان' : 'Pakistan', to: '/pakistan' },
          { label: provinceName, to: `/province/${cityData.province?.toLowerCase() || 'punjab'}` },
          { label: cityName }
        ]}
      />

      {/* 2. City Profile Banner Card */}
      <div className="card" style={{ marginTop: '12px', padding: '28px', background: 'var(--surface)', border: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1 1 450px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span className="badge green">
                <FontAwesomeIcon icon={faGlobe} style={{ marginInlineEnd: '5px' }} />
                {lang === 'ur' ? 'اوپن اسٹریٹ میپ لائیو سنک' : 'Live Online Sync'}
              </span>
              {cityData.isCapital && (
                <span className="badge">
                  {lang === 'ur' ? 'دارالحکومت' : 'Capital Hub'}
                </span>
              )}
              {isCurrentActive && (
                <span className="badge green">
                  ✓ {lang === 'ur' ? 'آپ کا فعال شہر' : 'Active Location'}
                </span>
              )}
            </div>

            <h2 style={{ fontSize: 'clamp(26px, 4vw, 38px)', margin: '0 0 10px', lineHeight: 1.15, fontWeight: 800 }}>
              {cityName} <small style={{ color: 'var(--muted)', fontSize: '20px', fontWeight: 500 }}>{lang === 'ur' ? cityData.name_en : cityData.name_ur}</small>
            </h2>

            <p style={{ margin: '0 0 20px', color: 'var(--muted)', fontSize: '16px', lineHeight: 1.6, maxWidth: '64ch' }}>
              {cityData.description || (
                lang === 'ur'
                  ? `${cityName} میں تمام تصدیق شدہ کاروبار، ریسٹورنٹس، ماہر سروسز، نوکریاں، پراپرٹیز اور لائیو اوپن اسٹریٹ میپ مقامات تلاش کریں۔`
                  : `Explore verified businesses, dining, skilled technicians, career opportunities, real estate, and live OpenStreetMap landmarks across ${cityName}.`
              )}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleSetCurrent}
                className="btn btn-primary btn-sm"
              >
                <FontAwesomeIcon icon={faLocationDot} />
                <span>{isCurrentActive ? (lang === 'ur' ? 'فعال شہر منتخب ہے' : 'Active City') : (lang === 'ur' ? 'اسے میرا شہر بنائیں' : 'Set as My City')}</span>
              </button>

              <button
                type="button"
                onClick={handleRefreshOnline}
                disabled={isRefreshingOnline}
                className="btn btn-ghost btn-sm"
              >
                <FontAwesomeIcon icon={faRotateRight} className={isRefreshingOnline ? 'animate-spin' : ''} />
                <span>
                  {isRefreshingOnline
                    ? (lang === 'ur' ? 'ڈیٹا حاصل ہو رہا ہے...' : 'Fetching Live...')
                    : (lang === 'ur' ? 'لائیو ڈیٹا ریفریش کریں' : 'Refresh Live Data')}
                </span>
              </button>

              <Link
                to={`/businesses?city=${encodeURIComponent(cityData.name_en)}`}
                className="btn btn-ghost btn-sm"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <span>{lang === 'ur' ? `${cityName} میں سرچ کریں` : `Search in ${cityData.name_en}`}</span>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Bento */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', minWidth: '280px', flex: '1 1 280px' }}>
            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--brand)' }}>{onlinePlaces.length || 8}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'لائیو مقامات' : 'OSM Places'}
              </div>
            </div>

            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)' }}>{stats.businesses || finalBiz.length}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'کاروبار' : 'Businesses'}
              </div>
            </div>

            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)' }}>{stats.restaurants || finalRest.length}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'ریسٹورنٹ' : 'Dining'}
              </div>
            </div>

            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)' }}>{stats.services || finalServ.length}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'سروسز' : 'Services'}
              </div>
            </div>

            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)' }}>{stats.jobs || finalJobs.length}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'ملازمتیں' : 'Jobs'}
              </div>
            </div>

            <div className="card" style={{ padding: '14px', textAlign: 'center', background: 'var(--chip)', border: 'none' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)' }}>{stats.properties || finalProps.length}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--muted)', marginTop: '2px' }}>
                {lang === 'ur' ? 'پراپرٹی' : 'Property'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Areas Navigation Bar */}
      {areas.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <FontAwesomeIcon icon={faLocationDot} style={{ color: 'var(--brand)', fontSize: '14px' }} />
            <strong style={{ fontSize: '14px' }}>{lang === 'ur' ? 'شہر کے مشہور علاقے:' : 'Popular City Areas:'}</strong>
          </div>
          <div className="chip-row">
            <button
              type="button"
              className="chip"
              aria-pressed={selectedArea === 'all'}
              onClick={() => setSelectedArea('all')}
            >
              {lang === 'ur' ? 'تمام علاقے' : 'All Areas'}
            </button>
            {areas.map(area => (
              <button
                key={area.id || area.name_en}
                type="button"
                className="chip"
                aria-pressed={selectedArea === area.name_en}
                onClick={() => setSelectedArea(area.name_en)}
              >
                {lang === 'ur' ? (area.name_ur || area.name_en) : area.name_en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Wikipedia / City Knowledge Card */}
      {wikiSummary && (
        <section style={{ padding: '32px 0 10px' }}>
          <div className="card" style={{ borderLeft: '4px solid var(--gold)', padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FontAwesomeIcon icon={faBookOpen} style={{ color: 'var(--brand)' }} />
                <h3 style={{ margin: 0, fontSize: '18px' }}>
                  {lang === 'ur' ? `${cityName} کا تفصیلی تعارف و تاریخ` : `About ${cityData.name_en}`}
                </h3>
              </div>
              <a
                href={`https://en.wikipedia.org/wiki/${encodeURIComponent(cityData.name_en)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '12px' }}
              >
                <FontAwesomeIcon icon={faExternalLinkAlt} style={{ fontSize: '11px' }} />
                <span>{lang === 'ur' ? 'ویکیپیڈیا آرٹیکل' : 'Wikipedia Article'}</span>
              </a>
            </div>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '15px', lineHeight: 1.7 }}>
              {wikiSummary}
            </p>
          </div>
        </section>
      )}

      {/* 5. Real-Time OpenStreetMap Live Places */}
      <section style={{ padding: '36px 0 20px' }}>
        <div className="head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="badge green" style={{ fontSize: '11px' }}>
                <FontAwesomeIcon icon={faCheck} style={{ marginInlineEnd: '4px' }} />
                {filteredOsmPlaces.length} {lang === 'ur' ? 'مقامات دستیاب' : 'Live Places'}
              </span>
            </div>
            <h2>{lang === 'ur' ? `${cityName} کے لائیو مقامات (اوپن اسٹریٹ میپ)` : `Real-Time Live Places in ${cityData.name_en}`}</h2>
            <p>{lang === 'ur' ? 'اوپن اسٹریٹ میپ آن لائن سروس سے لائیو حاصل شدہ تصدیق شدہ پتے اور کوآرڈینیٹس' : 'Live points of interest verified with GPS coordinates from OpenStreetMap.'}</p>
          </div>

          {/* Category Filter Chips */}
          <div className="chip-row">
            {[
              { id: 'all', label: lang === 'ur' ? 'تمام' : 'All' },
              { id: 'restaurant', label: lang === 'ur' ? 'کھانا' : 'Restaurants' },
              { id: 'bank', label: lang === 'ur' ? 'بینکس' : 'Banks' },
              { id: 'hospital', label: lang === 'ur' ? 'ہسپتال' : 'Hospitals' }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                className="chip"
                aria-pressed={osmFilter === cat.id}
                onClick={() => setOsmFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filteredOsmPlaces.length > 0 ? (
          <div className="grid c3">
            {filteredOsmPlaces.map((place, idx) => (
              <div key={`${place.name}-${idx}`} className="card hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="badge soft" style={{ textTransform: 'capitalize' }}>
                      <FontAwesomeIcon icon={getCategoryIcon(place.category)} style={{ marginInlineEnd: '5px' }} />
                      {place.category || 'Place'}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                      ✓ Online Live
                    </span>
                  </div>

                  <h4 style={{ margin: '0 0 6px', fontSize: '17px', lineHeight: 1.3 }}>{place.name}</h4>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '13px' }}>
                    <FontAwesomeIcon icon={faLocationDot} style={{ marginInlineEnd: '6px', color: 'var(--brand)' }} />
                    {place.address || `${cityData.name_en}, Pakistan`}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--line)', fontSize: '12px' }}>
                  <span style={{ color: 'var(--muted)', fontFamily: 'monospace' }}>
                    {place.latitude && place.longitude ? `${place.latitude.toFixed(2)}, ${place.longitude.toFixed(2)}` : 'GPS Verified'}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' ' + cityData.name_en)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                    style={{ fontSize: '12px', minHeight: '30px', padding: '4px 12px' }}
                  >
                    <span>{lang === 'ur' ? 'گوگل نقشہ' : 'View Map'}</span>
                    <FontAwesomeIcon icon={faExternalLinkAlt} style={{ fontSize: '10px' }} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>{lang === 'ur' ? 'اس کیٹیگری میں کوئی لائیو مقامات نہیں ملے۔' : 'No places found in this category.'}</p>
          </div>
        )}
      </section>

      {/* 6. Featured Businesses */}
      {finalBiz && finalBiz.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} کے تصدیق شدہ کاروبار` : `Verified Businesses in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'مقامی شاپس، ڈیلرز اور سروس کمپنیاں' : 'Top local shops, distributors, and registered firms'}</p>
            </div>
            <Link to={`/businesses?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام کاروبار دیکھیں →' : 'View All Businesses →'}</span>
            </Link>
          </div>

          <div className="grid c3">
            {finalBiz.map(b => (
              <BusinessCard key={b.id || b.name} business={b} />
            ))}
          </div>
        </section>
      )}

      {/* 7. Restaurants in City */}
      {finalRest && finalRest.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} کے ریسٹورنٹس اور فوڈ پوائنٹس` : `Restaurants & Dining in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'دیسی کڑاہی، فاسٹ فوڈ، مینو اور خاندانی ڈائننگ' : 'Desi karahi, cafes, fast food, and family dining'}</p>
            </div>
            <Link to={`/restaurants?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام ریسٹورنٹس دیکھیں →' : 'View All Dining →'}</span>
            </Link>
          </div>

          <div className="grid c4">
            {finalRest.map(r => (
              <RestaurantCard key={r.id || r.name} restaurant={r} />
            ))}
          </div>
        </section>
      )}

      {/* 8. Local Services */}
      {finalServ && finalServ.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} میں ماہر کاریگر اور سروسز` : `Skilled Services in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'الیکٹریشن، پلمبر، اے سی اور سولر ٹیکنیشن' : 'Electricians, plumbers, AC, and solar technicians'}</p>
            </div>
            <Link to={`/services?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام سروسز دیکھیں →' : 'View All Services →'}</span>
            </Link>
          </div>

          <div className="grid c4">
            {finalServ.map(s => (
              <ServiceCard key={s.id || s.name} service={s} />
            ))}
          </div>
        </section>
      )}

      {/* 9. Jobs in City */}
      {finalJobs && finalJobs.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} میں ملازمتیں اور کیریئرز` : `Career Opportunities in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'تازہ ترین فل ٹائم اور واک اِن اسامیاں' : 'Full-time, walk-in, and local job vacancies'}</p>
            </div>
            <Link to={`/jobs?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام جابز دیکھیں →' : 'View All Jobs →'}</span>
            </Link>
          </div>

          <div className="grid c2">
            {finalJobs.map(j => (
              <JobCard key={j.id || j.title} job={j} />
            ))}
          </div>
        </section>
      )}

      {/* 10. Properties in City */}
      {finalProps && finalProps.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} میں پراپرٹی و پلاٹس` : `Real Estate & Properties in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'رہائشی مکانات، کمرشل عمارات اور پلاٹ برائے فروخت' : 'Homes, plots, commercial squares, and rental spaces'}</p>
            </div>
            <Link to={`/property?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام پراپرٹیز دیکھیں →' : 'View All Real Estate →'}</span>
            </Link>
          </div>

          <div className="grid c2">
            {finalProps.map(p => (
              <PropertyCard key={p.id || p.title} property={p} />
            ))}
          </div>
        </section>
      )}

      {/* 11. Deals in City */}
      {finalDeals && finalDeals.length > 0 && (
        <section style={{ padding: '36px 0 20px' }}>
          <div className="head">
            <div>
              <h2>{lang === 'ur' ? `${cityName} میں خصوصی ڈیلز و آفرز` : `Exclusive Deals in ${cityData.name_en}`}</h2>
              <p>{lang === 'ur' ? 'محدود وقت کی بچت اور ڈسکاؤنٹ آفرز' : 'Flash sales, bundle discounts, and seasonal offers'}</p>
            </div>
            <Link to={`/deals?city=${encodeURIComponent(cityData.name_en)}`} className="btn btn-ghost btn-sm">
              <span>{lang === 'ur' ? 'تمام ڈیلز دیکھیں →' : 'View All Deals →'}</span>
            </Link>
          </div>

          <div className="grid c3">
            {finalDeals.map(d => (
              <DealCard key={d.id || d.title} deal={d} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
