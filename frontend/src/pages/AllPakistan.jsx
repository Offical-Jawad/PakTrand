import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import { useToast } from '../context/ToastContext';
import locationApi from '../services/locationApi';
import { CITIES as fallbackCities } from '../data/cities';
import { PROVINCES as fallbackProvinces } from '../data/provinces';
import PageHead from '../components/PageHead';

export default function AllPakistan() {
  const { lang } = useLanguage();
  const { currentCity, setCurrentCity } = useLocationContext();
  const { success } = useToast();
  const navigate = useNavigate();

  const [provinces, setProvinces] = useState(fallbackProvinces);
  const [cities, setCities] = useState(fallbackCities);
  const [selectedProvinceTab, setSelectedProvinceTab] = useState('all');
  const [cityFilter, setCityFilter] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [pData, cData] = await Promise.all([
          locationApi.getProvinces(),
          locationApi.getCities()
        ]);
        if (pData && pData.length > 0) setProvinces(pData);
        if (cData && cData.length > 0) {
          const map = new Map();
          fallbackCities.forEach(c => {
            const key = (c.slug || c.name_en || c.nameEn || '').toLowerCase();
            map.set(key, c);
          });
          cData.forEach(c => {
            const key = (c.slug || c.name_en || '').toLowerCase();
            const existing = map.get(key) || {};
            map.set(key, { ...existing, ...c });
          });
          setCities(Array.from(map.values()));
        }
      } catch (err) {
        console.warn('Using bundled Pakistan location data', err);
      }
    };
    loadData();
  }, []);

  const handleSetCity = (city) => {
    setCurrentCity(city);
    success(
      lang === 'ur'
        ? `${city.name_ur || city.nameUr || city.name_en || city.nameEn} آپ کا منتخب مقام بن گیا ہے!`
        : `${city.name_en || city.nameEn} set as active location!`
    );
  };

  const filteredCities = cities.filter((city) => {
    const nameEn = (city.name_en || city.nameEn || '').toLowerCase();
    const nameUr = (city.name_ur || city.nameUr || '').toLowerCase();
    const matchesSearch = nameEn.includes(cityFilter.toLowerCase()) || nameUr.includes(cityFilter.toLowerCase());

    if (selectedProvinceTab === 'all') return matchesSearch;
    const provName = (city.province || '').toLowerCase();
    const target = selectedProvinceTab.toLowerCase();
    return matchesSearch && provName.includes(target);
  });

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'مکمل پاکستان ڈائریکٹری' : 'All Pakistan Directory'}
        subtitle={
          lang === 'ur'
            ? 'پاکستان کے تمام 7 صوبوں و خطوں اور 180 سے زائد شہروں میں کاروبار اور تجارتی مراکز تلاش کریں۔'
            : 'Explore commercial hubs, major industries, and verified local businesses across all Pakistani provinces, territories, and 180+ cities.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'تمام پاکستان' : 'All Pakistan' }
        ]}
      />

      {/* Provinces Bento Grid */}
      <section>
        <div className="head">
          <div>
            <h2>{lang === 'ur' ? 'صوبے اور وفاقی خطے' : 'Provinces & Territories'}</h2>
            <p>{lang === 'ur' ? 'خطے کے لحاظ سے تجارتی سرگرمیاں دریافت کریں' : 'Administrative regions & provincial business networks'}</p>
          </div>
        </div>

        <div className="prov">
          <div className="pc big">
            <span className="code">PK-PB</span>
            <h3>Punjab <small>پنجاب</small></h3>
            <p>
              {lang === 'ur'
                ? 'لاہور، گوجرانوالہ، فیصل آباد اور راولپنڈی سمیت پاکستان کا سب سے بڑا معاشی و صنعتی مرکز۔'
                : 'Economic heartland with 36 districts, Lahore tech hub, Gujranwala industrial cluster, and Faisalabad textiles.'}
            </p>
            <div className="cap">Capital: Lahore • Pop: 110M+</div>
            <button type="button" onClick={() => navigate('/province/punjab')}>
              {lang === 'ur' ? 'پنجاب کھولیں' : 'Explore Punjab'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-SD</span>
            <h3>Sindh <small>سندھ</small></h3>
            <p>{lang === 'ur' ? 'کراچی پورٹ اور ملکی مالیاتی مرکز۔' : 'Financial capital Karachi, Hyderabad & Sindh trade.'}</p>
            <div className="cap">Capital: Karachi</div>
            <button type="button" onClick={() => navigate('/province/sindh')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-KP</span>
            <h3>Khyber Pakhtunkhwa <small>خیبر پختونخوا</small></h3>
            <p>{lang === 'ur' ? 'پشاور، مردان اور سیاحتی مراکز۔' : 'Peshawar trade gateway, Swat and northern tourism.'}</p>
            <div className="cap">Capital: Peshawar</div>
            <button type="button" onClick={() => navigate('/province/kpk')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-BA</span>
            <h3>Balochistan <small>بلوچستان</small></h3>
            <p>{lang === 'ur' ? 'گوادر پورٹ اور معدنیات کی دولت۔' : 'Deep-sea Gwadar Port and mineral resources in Quetta.'}</p>
            <div className="cap">Capital: Quetta</div>
            <button type="button" onClick={() => navigate('/province/balochistan')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-IS</span>
            <h3>Islamabad <small>اسلام آباد</small></h3>
            <p>{lang === 'ur' ? 'وفاقی دارالحکومت اور آئی ٹی کلسٹر۔' : 'Federal capital territory and startup corporate center.'}</p>
            <div className="cap">Federal Capital</div>
            <button type="button" onClick={() => navigate('/city/islamabad')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-GB</span>
            <h3>Gilgit-Baltistan <small>گلگت بلتستان</small></h3>
            <p>{lang === 'ur' ? 'ہنزہ، سکردو اور شاہراہِ ریشم۔' : 'High-altitude trade, Karakoram Highway, and dry fruits.'}</p>
            <div className="cap">Center: Gilgit</div>
            <button type="button" onClick={() => navigate('/province/gb')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>

          <div className="pc">
            <span className="code">PK-JK</span>
            <h3>Azad Kashmir <small>آزاد کشمیر</small></h3>
            <p>{lang === 'ur' ? 'مظفرآباد اور میرپور اوورسیز تعلقات۔' : 'Diaspora commerce in Mirpur and scenic Muzaffarabad.'}</p>
            <div className="cap">Capital: Muzaffarabad</div>
            <button type="button" onClick={() => navigate('/province/ajk')}>
              {lang === 'ur' ? 'ایکسپلور کریں' : 'Explore'}
            </button>
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section>
        <div className="head">
          <div>
            <h2>{lang === 'ur' ? 'پاکستان کے شہر' : 'Cities & Municipal Hubs'}</h2>
            <p>{lang === 'ur' ? 'اپنا شہر چنیں تاکہ آپ کو متعلقہ ڈیٹا دکھایا جا سکے' : 'Browse active local directory by city or district'}</p>
          </div>
          <span className="badge green">{filteredCities.length} Cities</span>
        </div>

        <div className="tools">
          <div className="tabs" role="tablist" aria-label="Province tabs">
            {[
              { id: 'all', label: lang === 'ur' ? 'تمام شہر' : 'All Pakistan' },
              { id: 'punjab', label: lang === 'ur' ? 'پنجاب' : 'Punjab' },
              { id: 'sindh', label: lang === 'ur' ? 'سندھ' : 'Sindh' },
              { id: 'khyber', label: lang === 'ur' ? 'خیبر پختونخوا' : 'KPK' },
              { id: 'balochistan', label: lang === 'ur' ? 'بلوچستان' : 'Balochistan' },
              { id: 'islamabad', label: lang === 'ur' ? 'اسلام آباد' : 'Islamabad' },
              { id: 'kashmir', label: lang === 'ur' ? 'آزاد کشمیر' : 'AJK' },
              { id: 'gilgit', label: lang === 'ur' ? 'گلگت بلتستان' : 'Gilgit-Baltistan' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selectedProvinceTab === tab.id}
                onClick={() => setSelectedProvinceTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            className="find"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            placeholder={
              lang === 'ur'
                ? 'شہر کا نام فلٹر کریں...'
                : 'Filter city name (e.g. Lahore, Karachi, Gujranwala)...'
            }
          />
        </div>

        {filteredCities.length === 0 ? (
          <div className="empty">
            <p style={{ margin: '0 0 14px' }}>
              {lang === 'ur' ? 'کوئی شہر نہیں ملا' : 'No cities matched your filter'}
            </p>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setCityFilter('');
                setSelectedProvinceTab('all');
              }}
            >
              {lang === 'ur' ? 'فلٹرز صاف کریں' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="cities">
            {filteredCities.map((city) => {
              const isCurrent =
                currentCity?.slug === city.slug ||
                currentCity?.name_en?.toLowerCase() === (city.name_en || '').toLowerCase();

              return (
                <div key={city.slug || city.name_en} className={`city ${isCurrent ? 'on' : ''}`}>
                  <div className="t">
                    <strong>
                      <Link to={`/city/${city.slug || city.name_en.toLowerCase().replace(/\s+/g, '-')}`}>
                        {city.name_en}
                      </Link>
                      <span>{city.name_ur}</span>
                    </strong>
                    <small>
                      {city.province} • {city.tagline_en || city.population || 'Active Hub'}
                    </small>
                  </div>

                  {city.isCapital && <span className="tag">Capital</span>}

                  <button
                    type="button"
                    className="set"
                    onClick={() => handleSetCity(city)}
                  >
                    {isCurrent ? (lang === 'ur' ? '✓ منتخب ہے' : '✓ Active') : (lang === 'ur' ? 'منتخب کریں' : 'Set location')}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
