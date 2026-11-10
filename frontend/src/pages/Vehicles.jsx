import React, { useState } from 'react';
import { VehicleCard } from '../components/VehicleCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

const VEHICLE_TYPES = [
  { id: 'all', en: 'All', ur: 'تمام' },
  { id: 'car', en: 'Cars', ur: 'کاریں' },
  { id: 'bike', en: 'Bikes', ur: 'موٹر بائیکس' },
  { id: 'truck', en: 'Vans & Commercial', ur: 'وین اور کمرشل' }
];

const SAMPLE_VEHICLES = [
  { id: 1, title: 'Toyota Corolla GLi 1.3 Automatic 2022', make: 'Toyota', model: 'Corolla', year: 2022, priceFormatted: 'PKR 5,200,000', mileage: 28000, fuelType: 'Petrol', transmission: 'Auto', city: 'Lahore', registeredIn: 'Lahore', type: 'car', image: 'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=600' },
  { id: 2, title: 'Honda CD 70 2024 Red Original Condition', make: 'Honda', model: 'CD 70', year: 2024, priceFormatted: 'PKR 170,000', mileage: 3200, fuelType: 'Petrol', transmission: 'Manual', city: 'Karachi', registeredIn: 'Karachi', type: 'bike', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
  { id: 3, title: 'Suzuki Alto VXL AGS 2023 Silver', make: 'Suzuki', model: 'Alto', year: 2023, priceFormatted: 'PKR 3,050,000', mileage: 14000, fuelType: 'Petrol', transmission: 'AGS', city: 'Islamabad', registeredIn: 'Islamabad', type: 'car', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600' },
  { id: 4, title: 'Yamaha YBR 125G Blue 2023 Self-Start', make: 'Yamaha', model: 'YBR 125G', year: 2023, priceFormatted: 'PKR 290,000', mileage: 12000, fuelType: 'Petrol', transmission: 'Manual', city: 'Faisalabad', registeredIn: 'Punjab', type: 'bike', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
  { id: 5, title: 'Toyota Hilux Revo Rocco 2021 Diesel', make: 'Toyota', model: 'Hilux', year: 2021, priceFormatted: 'PKR 9,500,000', mileage: 45000, fuelType: 'Diesel', transmission: 'Auto', city: 'Peshawar', registeredIn: 'Peshawar', type: 'truck', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
  { id: 6, title: 'Honda City 1.5 Aspire CVT 2020 Urban Grey', make: 'Honda', model: 'City', year: 2020, priceFormatted: 'PKR 3,800,000', mileage: 65000, fuelType: 'Petrol', transmission: 'CVT', city: 'Rawalpindi', registeredIn: 'Islamabad', type: 'car', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600' }
];

export const Vehicles = () => {
  const { lang } = useLanguage();
  const [activeType, setActiveType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQ, setSearchQ] = useState('');

  const filtered = SAMPLE_VEHICLES.filter((v) => {
    const matchType = activeType === 'all' || v.type === activeType;
    const matchCity = selectedCity === 'all' || v.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchQ =
      !searchQ ||
      v.title.toLowerCase().includes(searchQ.toLowerCase()) ||
      v.make.toLowerCase().includes(searchQ.toLowerCase());
    return matchType && matchCity && matchQ;
  });

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Faisalabad'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'گاڑیاں اور موٹر سائیکلیں' : 'Cars & Bikes in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'مصدقہ اور انسپیکٹ شدہ گاڑیاں، موٹر بائیکس اور کمرشل گاڑیاں تلاش کریں'
            : 'Buy and sell inspected cars, motorbikes, sedans, and commercial trucks across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'گاڑیاں' : 'Cars & Bikes' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="v-search">{lang === 'ur' ? 'گاڑی تلاش کریں' : 'Search Vehicles'}</label>
              <input
                id="v-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'مثلاً کرولا، سی ڈی 70، آلٹو...' : 'Corolla, Civic, Alto, CD 70...'}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'گاڑی کی قسم' : 'Vehicle Type'}</h4>
              <div className="chip-row">
                {VEHICLE_TYPES.map((t) => (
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
              <strong>{filtered.length}</strong> {lang === 'ur' ? 'گاڑیاں دستیاب' : 'vehicles listed'}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی گاڑی نہیں ملی' : 'No vehicles found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنے فلٹرز تبدیل کر کے کوشش کریں۔' : 'Try adjusting your search criteria.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveType('all');
                  setSelectedCity('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام گاڑیاں دیکھیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {filtered.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Vehicles;
