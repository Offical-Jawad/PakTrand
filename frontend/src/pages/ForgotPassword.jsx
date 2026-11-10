import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { success } = useToast();
  const { lang } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    success(lang === 'ur' ? 'پاس ورڈ ری سیٹ لنک ای میل پر بھیج دیا گیا ہے!' : 'Password reset link sent to your email!');
  };

  return (
    <div className="wrap" style={{ maxWidth: 460, margin: '40px auto' }}>
      <PageHead
        title={lang === 'ur' ? 'پاس ورڈ دوبارہ حاصل کریں' : 'Reset Password'}
        subtitle={
          lang === 'ur'
            ? 'اپنا رجسٹرڈ ای میل درج کریں تاکہ ری سیٹ ہدایات بھیجی جا سکیں'
            : 'Enter your registered email and we will send you a password reset link.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'لاگ ان' : 'Login', to: '/login' },
          { label: lang === 'ur' ? 'ری سیٹ پاس ورڈ' : 'Reset Password' }
        ]}
      />

      <div className="card" style={{ padding: 28 }}>
        {submitted ? (
          <div style={{ background: 'var(--chip)', padding: 20, borderRadius: 16, textAlign: 'center' }}>
            <span style={{ fontSize: 32, display: 'block', marginBottom: 8 }}>✉️</span>
            <h3 style={{ margin: '0 0 6px' }}>{lang === 'ur' ? 'ہدایات بھیج دی گئیں' : 'Instructions Sent'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
              {lang === 'ur'
                ? 'براہِ کرم اپنا ان باکس یا اسپیم فولڈر چیک کریں۔'
                : 'Please check your email inbox or spam folder.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fp-email">{lang === 'ur' ? 'ای میل ایڈریس' : 'Email Address'}</label>
              <input
                id="fp-email"
                type="email"
                required
                className="input"
                placeholder="name@example.pk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
              {lang === 'ur' ? 'ری سیٹ لنک بھیجیں' : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="meta" style={{ textAlign: 'center', marginTop: 18, marginBottom: 0 }}>
          <Link to="/login" style={{ color: 'var(--brand)', fontWeight: 700 }}>
            ← {lang === 'ur' ? 'لاگ ان پر واپس جائیں' : 'Back to Login'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
