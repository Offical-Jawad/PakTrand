import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { CITIES } from '../data/cities';
import { businessApi } from '../services/businessApi';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const AddBusiness = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const { lang } = useLanguage();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    category: 'Electronics & Appliances',
    city: 'Lahore',
    area: 'Gulberg',
    address: '',
    phone: '',
    whatsapp: '',
    email: '',
    website: '',
    timing: '09:00 AM - 08:00 PM',
    coverUrl: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800'
  });

  const [formError, setFormError] = useState('');

  const updateField = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const categories = [
    'Electronics & Appliances',
    'IT & Software Houses',
    'Restaurants & Dining',
    'Real Estate & Builders',
    'Automotive & Showrooms',
    'Clothing & Textile',
    'Medical & Clinics',
    'Home Repair & Services'
  ];

  const handleNext = () => {
    setFormError('');
    if (currentStep === 1 && !formData.name.trim()) {
      setFormError(lang === 'ur' ? 'براہِ کرم کاروبار کا نام درج کریں۔' : 'Please enter business name.');
      return;
    }
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setFormError('');
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await businessApi.create({
        name: formData.name,
        tagline: formData.tagline,
        description: formData.description,
        category: formData.category,
        city: formData.city,
        area: formData.area,
        address: formData.address,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        email: formData.email,
        website: formData.website,
        timing: formData.timing,
        cover_image: formData.coverUrl
      });
      success(lang === 'ur' ? 'کاروبار کامیابی سے شامل ہو گیا!' : 'Business successfully registered on PakTrend!');
      navigate('/businesses');
    } catch {
      error(lang === 'ur' ? 'رجسٹریشن ناکام رہی، دوبارہ کوشش کریں۔' : 'Failed to register business. Please try again.');
    }
  };

  const stepLabels = [
    { num: 1, label: lang === 'ur' ? 'بنیادی معلومات' : 'Basic Info' },
    { num: 2, label: lang === 'ur' ? 'کیٹیگری' : 'Category' },
    { num: 3, label: lang === 'ur' ? 'لوکیشن' : 'Location' },
    { num: 4, label: lang === 'ur' ? 'رابطہ' : 'Contact' },
    { num: 5, label: lang === 'ur' ? 'اوقات' : 'Timings' },
    { num: 6, label: lang === 'ur' ? 'جائزہ و جمع' : 'Review & Submit' }
  ];

  return (
    <div className="wrap" style={{ maxWidth: 720, margin: '30px auto' }}>
      <PageHead
        title={lang === 'ur' ? 'اپنا کاروبار رجسٹر کریں' : 'Register Your Business'}
        subtitle={
          lang === 'ur'
            ? 'پاکستان بھر کے لاکھوں خریداروں تک رسائی حاصل کریں۔ مفت لسٹنگ بنائیں'
            : 'Showcase your shop, agency, or manufacturing plant on Pakistan’s premier local discovery platform.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'کاروبار شامل کریں' : 'Add Business' }
        ]}
      />

      {/* Step Indicator Tabs */}
      <div style={{ marginBottom: 20 }}>
        <div className="chip-row">
          {stepLabels.map((s) => (
            <button
              key={s.num}
              type="button"
              className="chip"
              aria-pressed={currentStep === s.num}
              onClick={() => s.num < currentStep && setCurrentStep(s.num)}
            >
              {s.num}. {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 28 }}>
        {/* Step 1: Basic */}
        {currentStep === 1 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 1: {lang === 'ur' ? 'بنیادی تفصیلات' : 'Basic Business Information'}</h3>
            <div className={`field ${formError ? 'error' : ''}`}>
              <label htmlFor="ab-name">{lang === 'ur' ? 'کاروبار یا دکان کا نام *' : 'Business Name *'}</label>
              <input
                id="ab-name"
                type="text"
                required
                className="input"
                placeholder="e.g. PakTech Solar & Inverters"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
              {formError && <span className="err">{formError}</span>}
            </div>

            <div className="field">
              <label htmlFor="ab-tagline">{lang === 'ur' ? 'ٹیگ لائن یا نعرہ' : 'Tagline / Slogan'}</label>
              <input
                id="ab-tagline"
                type="text"
                className="input"
                placeholder="e.g. Authorized Distributor of Tier 1 Solar Panels"
                value={formData.tagline}
                onChange={(e) => updateField('tagline', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-desc">{lang === 'ur' ? 'مکمل تعارف' : 'Description & Overview'}</label>
              <textarea
                id="ab-desc"
                className="textarea"
                placeholder="Describe your products, services, warranties, and specializations..."
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 2: Category */}
        {currentStep === 2 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 2: {lang === 'ur' ? 'شعبہ اور کیٹیگری' : 'Select Business Category'}</h3>
            <div className="grid c2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`card hover ${formData.category === c ? 'pc big' : ''}`}
                  style={{ textAlign: 'start', cursor: 'pointer', padding: 16 }}
                  onClick={() => updateField('category', c)}
                >
                  <strong style={{ fontSize: 16 }}>{c}</strong>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Location */}
        {currentStep === 3 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 3: {lang === 'ur' ? 'شہر اور پتہ' : 'Location Details'}</h3>
            <div className="field">
              <label htmlFor="ab-city">{lang === 'ur' ? 'شہر' : 'City'}</label>
              <select
                id="ab-city"
                className="select"
                value={formData.city}
                onChange={(e) => updateField('city', e.target.value)}
              >
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.nameEn}>
                    {lang === 'ur' ? c.nameUr : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="ab-area">{lang === 'ur' ? 'علاقہ / سیکٹر' : 'Area / Sector'}</label>
              <input
                id="ab-area"
                type="text"
                className="input"
                placeholder="e.g. Gulberg III, DHA Phase 5, F-7"
                value={formData.area}
                onChange={(e) => updateField('area', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-addr">{lang === 'ur' ? 'مکمل گلی / دکان کا پتہ' : 'Full Street Address'}</label>
              <input
                id="ab-addr"
                type="text"
                className="input"
                placeholder="e.g. Shop 14, Rehman Plaza, Main Boulevard"
                value={formData.address}
                onChange={(e) => updateField('address', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 4: Contact */}
        {currentStep === 4 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 4: {lang === 'ur' ? 'رابطہ کی تفصیلات' : 'Contact Channels'}</h3>
            <div className="field">
              <label htmlFor="ab-phone">{lang === 'ur' ? 'کال نمبر (فون)' : 'Primary Phone'}</label>
              <input
                id="ab-phone"
                type="tel"
                className="input"
                placeholder="042-35889012"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-wa">{lang === 'ur' ? 'آفیشل واٹس ایپ' : 'Official WhatsApp'}</label>
              <input
                id="ab-wa"
                type="tel"
                className="input"
                placeholder="03001234567"
                value={formData.whatsapp}
                onChange={(e) => updateField('whatsapp', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-email">{lang === 'ur' ? 'ای میل ایڈریس' : 'Email Address'}</label>
              <input
                id="ab-email"
                type="email"
                className="input"
                placeholder="info@mybusiness.pk"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-web">{lang === 'ur' ? 'ویب سائٹ' : 'Website URL'}</label>
              <input
                id="ab-web"
                type="url"
                className="input"
                placeholder="https://mybusiness.pk"
                value={formData.website}
                onChange={(e) => updateField('website', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 5: Timings */}
        {currentStep === 5 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 5: {lang === 'ur' ? 'اوقاتِ کار' : 'Working Hours'}</h3>
            <div className="field">
              <label htmlFor="ab-timing">{lang === 'ur' ? 'اوقات' : 'Operating Schedule'}</label>
              <input
                id="ab-timing"
                type="text"
                className="input"
                placeholder="e.g. Mon - Sat: 09:00 AM - 08:00 PM (Sunday Closed)"
                value={formData.timing}
                onChange={(e) => updateField('timing', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="ab-cover">{lang === 'ur' ? 'تصویر کا لنک (Cover Photo URL)' : 'Cover Image URL'}</label>
              <input
                id="ab-cover"
                type="url"
                className="input"
                value={formData.coverUrl}
                onChange={(e) => updateField('coverUrl', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 6: Review & Submit */}
        {currentStep === 6 && (
          <div className="stack">
            <h3 style={{ margin: 0 }}>Step 6: {lang === 'ur' ? 'جائزہ اور تصدیق' : 'Review & Submit'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'نام' : 'Business Name'}</dt>
              <dd>{formData.name}</dd>

              <dt>{lang === 'ur' ? 'کیٹیگری' : 'Category'}</dt>
              <dd>{formData.category}</dd>

              <dt>{lang === 'ur' ? 'لوکیشن' : 'Location'}</dt>
              <dd>{formData.area ? `${formData.area}, ` : ''}{formData.city}</dd>

              <dt>{lang === 'ur' ? 'رابطہ' : 'Contact'}</dt>
              <dd>{formData.phone || formData.whatsapp || 'Not provided'}</dd>

              <dt>{lang === 'ur' ? 'اوقات' : 'Hours'}</dt>
              <dd>{formData.timing}</dd>
            </dl>
          </div>
        )}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
          {currentStep > 1 ? (
            <button type="button" onClick={handlePrev} className="btn btn-ghost">
              ← {lang === 'ur' ? 'پچھلا' : 'Previous'}
            </button>
          ) : (
            <div />
          )}

          {currentStep < totalSteps ? (
            <button type="button" onClick={handleNext} className="btn btn-primary">
              {lang === 'ur' ? 'اگلا قدم' : 'Next Step'} →
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} className="btn btn-gold">
              ✓ {lang === 'ur' ? 'لسٹنگ شائع کریں' : 'Publish Business'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddBusiness;
