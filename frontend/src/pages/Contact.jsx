import React, { useState } from 'react';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const Contact = () => {
  const { success } = useToast();
  const { lang } = useLanguage();

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    success(lang === 'ur' ? 'آپ کا پیغام موصول ہو گیا ہے!' : 'Your message has been sent to PakTrend Support!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'پاک ٹرینڈ ٹیم سے رابطہ کریں' : 'Contact PakTrend Support'}
        subtitle={
          lang === 'ur'
            ? 'کاروبار کی تصدیق، کسٹمر سروس یا عمومی سوالات کے لیے ہم سے رابطہ کریں۔'
            : 'Have an inquiry, feedback, or need help registering your business? We are here for you 24/7.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'رابطہ کریں' : 'Contact Us' }
        ]}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginBottom: 40 }}>
        {/* Contact Form */}
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ margin: '0 0 16px' }}>{lang === 'ur' ? 'ہمیں پیغام بھیجیں' : 'Send us a Message'}</h3>

          {submitted ? (
            <div style={{ background: 'var(--chip)', padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <i className="fa-solid fa-circle-check" style={{ fontSize: 36, color: '#10b981', display: 'block', marginBottom: 10 }} />
              <h4 style={{ margin: '0 0 6px' }}>{lang === 'ur' ? 'شکریہ! پیغام موصول ہو گیا' : 'Thank You! Message Received'}</h4>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
                {lang === 'ur'
                  ? 'ہماری کسٹمر سپورٹ ٹیم 24 گھنٹوں کے اندر جواب دے گی۔'
                  : 'Our local support team will get back to you within 24 hours.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                <div className="field">
                  <label htmlFor="c-name">{lang === 'ur' ? 'پورا نام *' : 'Your Name *'}</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    className="input"
                    placeholder="e.g. Adeel Ahmad"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">{lang === 'ur' ? 'موبائل نمبر (0300...)' : 'Phone Number'}</label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    className="input"
                    placeholder="0300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-email">{lang === 'ur' ? 'ای میل ایڈریس *' : 'Email Address *'}</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  className="input"
                  placeholder="adeel@example.pk"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="field">
                <label htmlFor="c-msg">{lang === 'ur' ? 'پیغام یا تفصیل *' : 'Your Message *'}</label>
                <textarea
                  id="c-msg"
                  required
                  className="textarea"
                  placeholder={lang === 'ur' ? 'اپنا سوال یا مسئلہ لکھیں...' : 'How can we help your business thrive?'}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: 8 }}>
                {lang === 'ur' ? 'پیغام ارسال کریں' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        {/* Corporate Contact Info */}
        <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'مرکزی دفتر' : 'Corporate Headquarters'}</h3>
            <p className="meta" style={{ margin: 0, lineHeight: 1.7 }}>
              Arfa Software Technology Park, Level 12, Ferozepur Road, Lahore, Pakistan.
            </p>
          </div>

          <dl className="kv">
            <dt>{lang === 'ur' ? 'ڈائریکٹ فون' : 'Direct Phone'}</dt>
            <dd>
              <a href="tel:03288630600" style={{ color: 'var(--brand)', fontWeight: 700 }}>
                03288630600
              </a>
            </dd>

            <dt>{lang === 'ur' ? 'واٹس ایپ' : 'WhatsApp'}</dt>
            <dd>
              <a href="https://wa.me/923288630600" target="_blank" rel="noopener noreferrer" style={{ color: '#1FA855', fontWeight: 700 }}>
                +92 328 8630600
              </a>
            </dd>

            <dt>{lang === 'ur' ? 'ای میل' : 'Email'}</dt>
            <dd>
              <a href="mailto:jawadaslam425@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                jawadaslam425@gmail.com
              </a>
            </dd>

            <dt>{lang === 'ur' ? 'اوقات' : 'Hours'}</dt>
            <dd>Mon - Sun: 09:00 AM - 10:00 PM</dd>
          </dl>

          <div style={{ marginTop: 'auto', background: 'var(--chip)', padding: 14, borderRadius: 14 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <i className="fa-solid fa-flag" style={{ color: '#10b981' }} /> 100% Pakistani Support
            </strong>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
              Dedicated Urdu and English customer representatives for swift dispute resolution and listing onboarding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
