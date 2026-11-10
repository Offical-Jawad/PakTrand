import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { CITIES } from '../data/cities';

export const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const { success, error } = useToast();
  const { lang } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    city: 'Lahore',
    role: 'customer'
  });

  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!formData.name || !formData.email || !formData.password) {
      setFormError(lang === 'ur' ? 'براہِ کرم تمام لازمی خانے پر کریں۔' : 'Please fill all required fields.');
      return;
    }

    try {
      const res = await register(formData);
      if (res.success) {
        success(lang === 'ur' ? 'اکاؤنٹ کامیابی سے بن گیا!' : 'Registration successful! Welcome to PakTrend.');
        navigate('/dashboard');
      }
    } catch {
      setFormError(lang === 'ur' ? 'اکاؤنٹ بنانے میں مسئلہ پیش آیا۔' : 'Could not create account. Please check your details.');
      error('Registration failed');
    }
  };

  return (
    <div className="wrap" style={{ maxWidth: 540, margin: '40px auto' }}>
      <PageHead
        title={lang === 'ur' ? 'نیا اکاؤنٹ بنائیں' : 'Create Free Account'}
        subtitle={
          lang === 'ur'
            ? 'پاکستان کے جدید ترین لوکل ڈسکوری نیٹ ورک میں شمولیت اختیار کریں'
            : 'Join Pakistan’s premier local marketplace as a buyer, seller, or service artisan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'رجسٹریشن' : 'Register' }
        ]}
      />

      <div className="card" style={{ padding: 28 }}>
        <form onSubmit={handleSubmit}>
          <div className={`field ${formError && !formData.name ? 'error' : ''}`}>
            <label htmlFor="reg-name">{lang === 'ur' ? 'پورا نام *' : 'Full Name *'}</label>
            <input
              id="reg-name"
              type="text"
              required
              className="input"
              placeholder="e.g. Tariq Mehmood"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div className={`field ${formError && !formData.email ? 'error' : ''}`}>
              <label htmlFor="reg-email">{lang === 'ur' ? 'ای میل ایڈریس *' : 'Email Address *'}</label>
              <input
                id="reg-email"
                type="email"
                required
                className="input"
                placeholder="name@example.pk"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="reg-phone">{lang === 'ur' ? 'موبائل نمبر (0300...)' : 'Phone Number'}</label>
              <input
                id="reg-phone"
                type="tel"
                className="input"
                placeholder="0300 1234567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div className="field">
              <label htmlFor="reg-city">{lang === 'ur' ? 'شہر' : 'City'}</label>
              <select
                id="reg-city"
                className="select"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              >
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.nameEn}>
                    {lang === 'ur' ? c.nameUr : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="reg-role">{lang === 'ur' ? 'اکاؤنٹ کی قسم' : 'I want to join as'}</label>
              <select
                id="reg-role"
                className="select"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="customer">{lang === 'ur' ? 'خریدار / عام صارف' : 'Buyer / Customer'}</option>
                <option value="business_owner">{lang === 'ur' ? 'دکان یا کاروبار کا مالک' : 'Business Owner'}</option>
                <option value="service_provider">{lang === 'ur' ? 'ماہر کاریگر / سروس پرووائیڈر' : 'Service Technician'}</option>
                <option value="seller">{lang === 'ur' ? 'سیلر / وینڈر' : 'Product Seller'}</option>
              </select>
            </div>
          </div>

          <div className={`field ${formError && !formData.password ? 'error' : ''}`}>
            <label htmlFor="reg-pass">{lang === 'ur' ? 'پاس ورڈ *' : 'Password *'}</label>
            <input
              id="reg-pass"
              type="password"
              required
              className="input"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            {formError && <span className="err">{formError}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 8 }}
          >
            {loading ? (lang === 'ur' ? 'اکاؤنٹ بنایا جا رہا ہے...' : 'Creating Account...') : (lang === 'ur' ? 'رجسٹر کریں' : 'Create Free Account')}
          </button>
        </form>

        <p className="meta" style={{ textAlign: 'center', marginTop: 18, marginBottom: 0 }}>
          {lang === 'ur' ? 'پہلے سے اکاؤنٹ موجود ہے؟ ' : 'Already have an account? '}
          <Link to="/login" style={{ color: 'var(--brand)', fontWeight: 700 }}>
            {lang === 'ur' ? 'لاگ ان کریں' : 'Sign in here'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
