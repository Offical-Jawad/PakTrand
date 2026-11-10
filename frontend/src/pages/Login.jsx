import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const { success, error } = useToast();
  const { lang } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      const res = await login(email, password);
      if (res.success) {
        success(lang === 'ur' ? `خوش آمدید، ${res.user.name}!` : `Welcome back, ${res.user.name}!`);
        if (res.user.role_id === 6 || res.user.role?.name === 'admin') {
          navigate('/admin');
        } else if (res.user.role_id === 2 || res.user.role?.name === 'business_owner') {
          navigate('/business-dashboard');
        } else {
          navigate('/dashboard');
        }
      }
    } catch {
      setFormError(lang === 'ur' ? 'ای میل یا پاس ورڈ درست نہیں ہے۔' : 'Invalid email or password.');
      error(lang === 'ur' ? 'لاگ ان ناکام رہا' : 'Login failed');
    }
  };

  const handleQuickDemoLogin = async (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setFormError('');
    try {
      const res = await login(demoEmail, demoPass);
      if (res.success) {
        success(lang === 'ur' ? `${demoEmail} سے لاگ ان ہو گئے` : `Signed in as ${demoEmail}`);
        if (demoEmail.includes('admin')) navigate('/admin');
        else if (demoEmail.includes('owner')) navigate('/business-dashboard');
        else navigate('/dashboard');
      }
    } catch {
      setFormError('Demo login failed');
    }
  };

  return (
    <div className="wrap" style={{ maxWidth: 480, margin: '40px auto' }}>
      <PageHead
        title={lang === 'ur' ? 'اکاؤنٹ میں لاگ ان کریں' : 'Sign in to PakTrend'}
        subtitle={
          lang === 'ur'
            ? 'اپنے کاروبار، آرڈرز اور لسٹنگز کا انتظام کرنے کے لیے لاگ ان کریں'
            : 'Access your verified business dashboard, orders, and inquiries.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'لاگ ان' : 'Login' }
        ]}
      />

      <div className="card" style={{ padding: 28 }}>
        {/* Quick Demo Acccess */}
        <div style={{ background: 'var(--chip)', padding: 14, borderRadius: 14, marginBottom: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 8, color: 'var(--brand)' }}>
            ⚡ {lang === 'ur' ? 'ایک کلک ڈیمو لاگ ان' : '1-Click Demo Accounts'}
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ flex: 1, minHeight: 34, fontSize: 13 }}
              onClick={() => handleQuickDemoLogin('admin@paktrend.pk', 'admin123')}
            >
              Admin
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ flex: 1, minHeight: 34, fontSize: 13 }}
              onClick={() => handleQuickDemoLogin('owner@paktrend.pk', 'owner123')}
            >
              Owner
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ flex: 1, minHeight: 34, fontSize: 13 }}
              onClick={() => handleQuickDemoLogin('user@paktrend.pk', 'user123')}
            >
              Buyer
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={`field ${formError ? 'error' : ''}`}>
            <label htmlFor="login-email">{lang === 'ur' ? 'ای میل ایڈریس' : 'Email Address'}</label>
            <input
              id="login-email"
              type="email"
              required
              className="input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={`field ${formError ? 'error' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label htmlFor="login-password">{lang === 'ur' ? 'پاس ورڈ' : 'Password'}</label>
              <Link to="/forgot-password" style={{ fontSize: 13, color: 'var(--brand)', fontWeight: 600 }}>
                {lang === 'ur' ? 'پاس ورڈ بھول گئے؟' : 'Forgot Password?'}
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {formError && <span className="err">{formError}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 8 }}
          >
            {loading ? (lang === 'ur' ? 'تصدیق ہو رہی ہے...' : 'Signing in...') : (lang === 'ur' ? 'لاگ ان کریں' : 'Sign In')}
          </button>
        </form>

        <p className="meta" style={{ textAlign: 'center', marginTop: 18, marginBottom: 0 }}>
          {lang === 'ur' ? 'نیا اکاؤنٹ بنانا چاہتے ہیں؟ ' : "Don't have an account yet? "}
          <Link to="/register" style={{ color: 'var(--brand)', fontWeight: 700 }}>
            {lang === 'ur' ? 'رجسٹر کریں' : 'Create Free Account'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
