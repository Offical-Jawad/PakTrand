import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import PageHead from '../components/PageHead';
import { CITIES } from '../data/cities';

export const Checkout = () => {
  const { cart, total, subtotal, delivery, clearCart } = useCart();
  const { user } = useAuth();
  const { success } = useToast();
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    city: 'Lahore',
    area: 'Gulberg III',
    address: '',
    paymentMethod: 'COD'
  });

  const [orderTrackingId, setOrderTrackingId] = useState('');

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert(lang === 'ur' ? 'براہِ کرم نام، فون نمبر اور مکمل پتہ درج کریں۔' : 'Please fill your name, phone, and complete delivery address.');
      return;
    }
    const trackingId = `PKT-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderTrackingId(trackingId);
    clearCart();
    setStep(2);
    success(lang === 'ur' ? 'آپ کا آرڈر کامیابی سے بک ہو گیا ہے!' : 'Order placed successfully! Tracking sent to your phone.');
  };

  if (step === 2) {
    return (
      <div className="wrap" style={{ maxWidth: 600, margin: '40px auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <span style={{ fontSize: 48, display: 'block', marginBottom: 12 }}>🎉</span>
          <h2 style={{ margin: '0 0 8px' }}>
            {lang === 'ur' ? 'آرڈر کامیابی سے بک ہو گیا!' : 'Order Confirmed!'}
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>
            {lang === 'ur' ? 'آپ کا ٹریکنگ کوڈ ہے:' : 'Your PakTrend tracking code is:'}
          </p>
          <div style={{ background: 'var(--chip)', padding: '12px 20px', borderRadius: 14, display: 'inline-block', fontWeight: 800, fontSize: 20, letterSpacing: 1, color: 'var(--brand)', marginBottom: 20 }}>
            {orderTrackingId}
          </div>
          <p style={{ margin: '0 0 24px', fontSize: 14, color: 'var(--muted)' }}>
            Payment Method: <strong>{formData.paymentMethod}</strong> • Destination: <strong>{formData.city}</strong>
          </p>
          <button type="button" onClick={() => navigate('/')} className="btn btn-primary">
            {lang === 'ur' ? 'ہوم پیج پر جائیں' : 'Back to Home'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'چیک آؤٹ اور ادائیگی' : 'Checkout & Secure Payment'}
        subtitle={
          lang === 'ur'
            ? 'ڈلیوری ایڈریس اور ادائیگی کا طریقہ منتخب کریں'
            : 'Enter delivery details and select your preferred payment mode.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'کارٹ' : 'Cart', to: '/cart' },
          { label: lang === 'ur' ? 'چیک آؤٹ' : 'Checkout' }
        ]}
      />

      <form onSubmit={handlePlaceOrder} className="detail">
        {/* Left Column: Form Fields */}
        <div className="stack">
          {/* Shipping Info Card */}
          <div className="card">
            <h3 style={{ margin: '0 0 16px' }}>1. {lang === 'ur' ? 'ڈلیوری ایڈریس' : 'Shipping Address'}</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              <div className="field">
                <label>{lang === 'ur' ? 'پورا نام *' : 'Full Name *'}</label>
                <input
                  type="text"
                  required
                  className="input"
                  placeholder="e.g. Asad Mehmood"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className="field">
                <label>{lang === 'ur' ? 'موبائل نمبر (WhatsApp/SMS) *' : 'Phone / WhatsApp *'}</label>
                <input
                  type="tel"
                  required
                  className="input"
                  placeholder="0300 1234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              <div className="field">
                <label>{lang === 'ur' ? 'شہر' : 'City'}</label>
                <select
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
                <label>{lang === 'ur' ? 'علاقہ / سیکٹر' : 'Area / Sector'}</label>
                <input
                  type="text"
                  className="input"
                  placeholder="e.g. Gulberg III, DHA Phase 6"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label>{lang === 'ur' ? 'مکمل پتہ (مکان نمبر، گلی)' : 'Street Address'}</label>
              <input
                type="text"
                required
                className="input"
                placeholder="House 12, Street 4, Near Mosque..."
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
          </div>

          {/* Payment Method Card */}
          <div className="card">
            <h3 style={{ margin: '0 0 16px' }}>2. {lang === 'ur' ? 'طریقۂ ادائیگی' : 'Payment Method'}</h3>
            <div className="chip-row">
              {[
                { id: 'COD', label: lang === 'ur' ? 'کیش آن ڈلیوری (COD)' : 'Cash on Delivery (COD)' },
                { id: 'Easypaisa', label: 'Easypaisa' },
                { id: 'JazzCash', label: 'JazzCash' },
                { id: 'BankTransfer', label: lang === 'ur' ? 'آن لائن بینکنگ' : 'Bank Transfer' }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="chip"
                  aria-pressed={formData.paymentMethod === p.id}
                  onClick={() => setFormData({ ...formData, paymentMethod: p.id })}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary Aside */}
        <aside>
          <div className="card stack">
            <h3 style={{ margin: 0 }}>{lang === 'ur' ? 'خلاصۂ ادائیگی' : 'Total Payable'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'سب ٹوٹل' : 'Subtotal'}</dt>
              <dd>PKR {subtotal.toLocaleString()}</dd>

              <dt>{lang === 'ur' ? 'ڈلیوری' : 'Delivery'}</dt>
              <dd>{delivery === 0 ? 'FREE' : `PKR ${delivery.toLocaleString()}`}</dd>

              <dt style={{ fontWeight: 800, color: 'var(--ink)' }}>{lang === 'ur' ? 'کل رقم' : 'Grand Total'}</dt>
              <dd>
                <strong className="price" style={{ fontSize: 24 }}>PKR {total.toLocaleString()}</strong>
              </dd>
            </dl>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
              ✓ {lang === 'ur' ? 'آرڈر مکمل کریں' : 'Confirm Order'}
            </button>

            <div style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'center', marginTop: 4 }}>
              🛡️ Verified sellers & Pakistani warranties
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
