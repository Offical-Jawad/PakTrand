import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot, faMagnifyingGlass, faXmark, faLocationCrosshairs,
  faBuilding, faCheck, faCompass, faFlag
} from '@fortawesome/free-solid-svg-icons';
import { useLocationContext } from '../context/LocationContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function CitySelectorModal() {
  const navigate = useNavigate();
  const {
    currentCity, setCurrentCity, citiesList,
    isLocationModalOpen, closeLocationModal
  } = useLocationContext();
  const { language } = useLanguage();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [isDetecting, setIsDetecting] = useState(false);

  // Popular Pakistani cities
  const popularNames = useMemo(() => [
    'Gujranwala', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi',
    'Faisalabad', 'Multan', 'Sialkot', 'Peshawar', 'Quetta',
    'Hyderabad', 'Bahawalpur', 'Abbottabad', 'Swat'
  ], []);

  const provinces = useMemo(() => [
    { id: 'all', name_en: 'All Cities', name_ur: 'تمام شہر' },
    { id: 'Punjab', name_en: 'Punjab', name_ur: 'پنجاب' },
    { id: 'Sindh', name_en: 'Sindh', name_ur: 'سندھ' },
    { id: 'Khyber Pakhtunkhwa', name_en: 'KPK', name_ur: 'خیبر پختونخوا' },
    { id: 'Balochistan', name_en: 'Balochistan', name_ur: 'بلوچستان' },
    { id: 'Islamabad Capital Territory', name_en: 'Islamabad', name_ur: 'اسلام آباد' },
    { id: 'Azad Jammu & Kashmir', name_en: 'AJK', name_ur: 'آزاد کشمیر' },
    { id: 'Gilgit-Baltistan', name_en: 'Gilgit-Baltistan', name_ur: 'گلگت بلتستان' }
  ], []);

  const filteredCities = useMemo(() => {
    return citiesList.filter(city => {
      const nameEn = (city.name_en || city.nameEn || '').toLowerCase();
      const nameUr = (city.name_ur || city.nameUr || '').toLowerCase();
      const s = searchTerm.toLowerCase();
      const matchesSearch = nameEn.includes(s) || nameUr.includes(s);

      const matchesProvince = selectedProvince === 'all'
        ? true
        : (city.province && city.province.toLowerCase().includes(selectedProvince.toLowerCase()));

      return matchesSearch && matchesProvince;
    });
  }, [citiesList, searchTerm, selectedProvince]);

  const handleSelect = (city) => {
    setCurrentCity(city);
    closeLocationModal();
    const cityName = city.name_en || 'Gujranwala';
    const slug = city.slug || cityName.toLowerCase().replace(/\s+/g, '-');
    showToast(
      language === 'ur'
        ? `🌐 ${city.name_ur || cityName} منتخب کیا گیا`
        : `🌐 Active City: ${cityName}`,
      'info'
    );
    navigate(`/city/${slug}`);
  };

  const handleDetectLocation = () => {
    setIsDetecting(true);
    setTimeout(() => {
      setIsDetecting(false);
      const detected = citiesList.find(c => c.name_en.toLowerCase() === 'gujranwala') || citiesList[0];
      if (detected) {
        handleSelect(detected);
      }
    }, 600);
  };

  if (!isLocationModalOpen) return null;

  return (
    <div className="overlay" onClick={closeLocationModal}>
      <div
        className="modal"
        style={{ width: 'min(640px, 100%)', maxHeight: '85vh', display: 'flex', flexDirection: 'column', gap: '16px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)', paddingBottom: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '20px' }}>
                {language === 'ur' ? 'شہر اور مقام منتخب کریں' : 'Select Location'}
              </h3>
              <span className="badge green" style={{ fontSize: '11px' }}>
                <span>Pakistan</span>
              </span>
            </div>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
              {language === 'ur'
                ? 'شہر منتخب کرنے پر ریئل ٹائم لائیو ڈیٹا حاصل ہوتا ہے'
                : 'Select your city to browse verified local listings'}
            </p>
          </div>

          <button
            onClick={closeLocationModal}
            className="btn btn-ghost btn-sm"
            style={{ padding: '6px 12px' }}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Search & Detect Bar */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={language === 'ur' ? 'شہر تلاش کریں (گوجرانوالہ، لاہور)...' : 'Search city (Gujranwala, Lahore)...'}
            className="input"
            autoFocus
          />

          <button
            onClick={handleDetectLocation}
            disabled={isDetecting}
            className="btn btn-primary btn-sm"
            style={{ whiteSpace: 'nowrap' }}
          >
            <FontAwesomeIcon icon={faLocationCrosshairs} className={isDetecting ? 'fa-spin' : ''} />
            <span>{language === 'ur' ? 'مقام شناخت' : 'Detect'}</span>
          </button>
        </div>

        {/* Popular Cities Chips */}
        <div>
          <span className="muted" style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
            {language === 'ur' ? 'مشہور شہر' : 'Popular Cities'}
          </span>
          <div className="chip-row">
            {popularNames.map(name => {
              const matchedCity = citiesList.find(c => (c.name_en || c.nameEn || '').toLowerCase() === name.toLowerCase()) || {
                name_en: name, nameEn: name, name_ur: name, nameUr: name, slug: name.toLowerCase()
              };
              const isSelected = (currentCity?.name_en || currentCity?.nameEn || '').toLowerCase() === name.toLowerCase();

              return (
                <button
                  key={name}
                  onClick={() => handleSelect(matchedCity)}
                  className="chip"
                  aria-pressed={isSelected}
                  style={{ fontSize: '12px' }}
                >
                  <FontAwesomeIcon icon={faBuilding} style={{ opacity: 0.7, marginInlineEnd: '4px' }} />
                  <span>{language === 'ur' ? (matchedCity.name_ur || matchedCity.nameUr || name) : name}</span>
                  {isSelected && <FontAwesomeIcon icon={faCheck} style={{ marginInlineStart: '4px' }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Province Filter Tabs */}
        <div className="tabs">
          {provinces.map(prov => (
            <button
              key={prov.id}
              onClick={() => setSelectedProvince(prov.id)}
              aria-pressed={selectedProvince === prov.id}
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              {language === 'ur' ? prov.name_ur : prov.name_en}
            </button>
          ))}
        </div>

        {/* City Grid List */}
        <div style={{ overflowY: 'auto', flex: 1, maxHeight: '280px', paddingRight: '4px' }}>
          {filteredCities.length > 0 ? (
            <div className="cities" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              {filteredCities.map(city => {
                const cityNameEn = city.name_en || city.nameEn || '';
                const cityNameUr = city.name_ur || city.nameUr || '';
                const isSelected = currentCity?.slug === city.slug || (currentCity?.name_en || currentCity?.nameEn) === cityNameEn;

                return (
                  <div
                    key={city.slug || city.id || cityNameEn}
                    onClick={() => handleSelect(city)}
                    className={`city ${isSelected ? 'on' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="t">
                      <strong>
                        {language === 'ur' ? cityNameUr : cityNameEn}
                        <span>({language === 'ur' ? cityNameEn : cityNameUr})</span>
                      </strong>
                      <small>{city.province || 'Pakistan'}</small>
                    </div>
                    {isSelected && (
                      <span className="badge green" style={{ padding: '4px 8px' }}>
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty">
              <p className="muted" style={{ margin: 0 }}>
                {language === 'ur' ? 'کوئی شہر نہیں ملا' : 'No cities found matching your search'}
              </p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--muted)', borderTop: '1px solid var(--line)', paddingTop: '10px' }}>
          <span>{language === 'ur' ? 'پاکستان کے تمام صوبوں و خطوں کا احاطہ' : 'Covering all provinces of Pakistan'}</span>
          <strong>{language === 'ur' ? `منتخب شہر: ${currentCity?.name_ur || currentCity?.name_en || 'گوجرانوالہ'}` : `Active: ${currentCity?.name_en || 'Gujranwala'}`}</strong>
        </div>
      </div>
    </div>
  );
}
