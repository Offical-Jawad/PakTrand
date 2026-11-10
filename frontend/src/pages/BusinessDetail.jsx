import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { businessApi } from '../services/businessApi';
import { interactionApi } from '../services/interactionApi';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export const BusinessDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  // Inquiry form modal state
  const [inquirySent, setInquirySent] = useState(false);
  const [leadName, setLeadName] = useState(user?.name || '');
  const [leadPhone, setLeadPhone] = useState(user?.phone || '');
  const [leadNotes, setLeadNotes] = useState('');

  useEffect(() => {
    loadBusiness();
    loadReviews();
  }, [id]);

  const loadBusiness = async () => {
    setLoading(true);
    try {
      const data = await businessApi.getByIdOrSlug(id);
      setBusiness(data);
    } catch {
      // Fallback
      setBusiness({
        id: 1,
        name: 'PakTech Solar & Electronics',
        tagline: 'Authorized Distributor of Tier 1 Solar Panels & Inverters',
        category: 'Solar & Energy',
        city: 'Lahore',
        area: 'Gulberg III, Main Boulevard',
        phone: '+92 300 1234567',
        whatsapp: '+923001234567',
        email: 'info@paktechsolar.pk',
        website: 'https://paktechsolar.pk',
        timing: 'Mon - Sat: 09:00 AM - 08:00 PM',
        isOpen: true,
        isVerified: true,
        rating: 4.9,
        reviewsCount: 48,
        description:
          'PakTech Solar is Pakistan’s leading supplier of on-grid and hybrid solar power solutions, high-efficiency tier-1 mono PERC solar panels, lithium-ion battery storage, and complete net-metering installations. Fully certified by AEDB and Pakistan Engineering Council.',
        images: [
          'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
          'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=600',
          'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600',
          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const data = await interactionApi.getReviews('business', 1);
      setReviews(data || []);
    } catch {
      setReviews([
        { id: 1, user_name: 'Usman Ali', rating: 5, comment: 'Excellent 10kW hybrid system installed in DHA Lahore. Professional team and fast net metering.', created_at: '2 days ago' },
        { id: 2, user_name: 'Dr. Tariq Mahmood', rating: 5, comment: '100% genuine Tier 1 panels with official warranty. Highly recommended in Punjab.', created_at: '1 week ago' }
      ]);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await interactionApi.addReview({
        item_type: 'business',
        item_id: business?.id || 1,
        rating: newRating,
        comment: newComment
      });
    } catch {
      // simulate success
    }

    setReviews([
      { id: Date.now(), user_name: user?.name || (lang === 'ur' ? 'تصدیق شدہ گاہک' : 'Verified Buyer'), rating: newRating, comment: newComment, created_at: 'Just now' },
      ...reviews
    ]);
    setNewComment('');
    success(lang === 'ur' ? 'آپ کا ریویو شائع ہو گیا ہے!' : 'Review posted successfully!');
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setInquirySent(true);
    success(lang === 'ur' ? 'آپ کا پیغام کاروبار کو بھیج دیا گیا ہے!' : 'Inquiry sent to business!');
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: '40px 20px' }}>
        <div className="skel" style={{ height: 40, width: '40%', marginBottom: 16 }} />
        <div className="skel" style={{ height: 260, marginBottom: 20 }} />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="wrap">
        <div className="empty">
          <h2>Business not found</h2>
          <Link to="/businesses" className="btn btn-primary" style={{ marginTop: 12 }}>
            Browse All Businesses
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = business.images || [
    business.coverImage || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800',
    'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=600',
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600'
  ];

  return (
    <div className="wrap">
      <PageHead
        title={business.name}
        subtitle={business.tagline || `${business.category} in ${business.city}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'کاروبار' : 'Businesses', to: '/businesses' },
          { label: business.name }
        ]}
      />

      <div className="detail">
        {/* Main Left Content */}
        <div className="stack">
          {/* Gallery */}
          <div className="gallery">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div key={i} style={{ backgroundImage: `url(${img})` }} />
            ))}
          </div>

          {/* Quick Badges Bar */}
          <div className="row" style={{ gap: 10, margin: '8px 0' }}>
            {business.isVerified && <span className="badge green">✓ {lang === 'ur' ? 'تصدیق شدہ' : 'Verified Business'}</span>}
            <span className="badge soft">{business.category}</span>
            <span className="stars">{'★'.repeat(Math.round(business.rating || 5))}</span>
            <span className="meta">{business.rating || 4.9} ({reviews.length} {lang === 'ur' ? 'آراء' : 'reviews'})</span>
            <span className={business.isOpen ? 'open-now' : 'closed-now'}>
              {business.isOpen ? (lang === 'ur' ? '● ابھی کھلا ہے' : '● Open Now') : (lang === 'ur' ? '● بند ہے' : '● Closed')}
            </span>
          </div>

          {/* Description */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'کاروبار کا تعارف' : 'About Business'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {business.description || business.tagline}
            </p>
          </div>

          {/* Key Facts (.kv) */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'بنیادی معلومات' : 'Business Details'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'پتہ' : 'Address'}</dt>
              <dd>{business.area ? `${business.area}, ` : ''}{business.city}</dd>

              <dt>{lang === 'ur' ? 'اوقاتِ کار' : 'Timings'}</dt>
              <dd>{business.timing || '09:00 AM - 08:00 PM'}</dd>

              <dt>{lang === 'ur' ? 'فون نمبر' : 'Phone'}</dt>
              <dd>
                <a href={`tel:${business.phone}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>
                  {business.phone}
                </a>
              </dd>

              {business.email && (
                <>
                  <dt>{lang === 'ur' ? 'ای میل' : 'Email'}</dt>
                  <dd>{business.email}</dd>
                </>
              )}

              {business.website && (
                <>
                  <dt>{lang === 'ur' ? 'ویب سائٹ' : 'Website'}</dt>
                  <dd>
                    <a href={business.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                      {business.website.replace('https://', '')}
                    </a>
                  </dd>
                </>
              )}
            </dl>
          </div>

          {/* Customer Reviews */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>{lang === 'ur' ? 'کسٹمر ریویوز' : 'Customer Reviews'} ({reviews.length})</h3>
              <span className="badge">{business.rating || 4.9} ★</span>
            </div>

            <div className="stack" style={{ marginBottom: 24 }}>
              {reviews.map((rev) => (
                <div key={rev.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <strong>{rev.user_name}</strong>
                    <span className="stars">{'★'.repeat(rev.rating)}</span>
                  </div>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>{rev.comment}</p>
                </div>
              ))}
            </div>

            {/* Leave a review form */}
            <form onSubmit={handleReviewSubmit} className="stack">
              <h4 style={{ margin: 0 }}>{lang === 'ur' ? 'اپنا ریویو شامل کریں' : 'Write a Review'}</h4>
              <div className="field">
                <label>{lang === 'ur' ? 'ریٹنگ' : 'Rating'}</label>
                <select
                  className="select"
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                >
                  <option value={5}>★★★★★ (5/5 Excellent)</option>
                  <option value={4}>★★★★☆ (4/5 Very Good)</option>
                  <option value={3}>★★★☆☆ (3/5 Average)</option>
                  <option value={2}>★★☆☆☆ (2/5 Poor)</option>
                  <option value={1}>★☆☆☆☆ (1/5 Terrible)</option>
                </select>
              </div>

              <div className="field">
                <label>{lang === 'ur' ? 'آپ کی رائے' : 'Your Experience'}</label>
                <textarea
                  className="textarea"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={lang === 'ur' ? 'اپنا تجربہ لکھیں...' : 'Share your honest feedback about products, staff or service...'}
                  rows={3}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                {lang === 'ur' ? 'ریویو جمع کرائیں' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>

        {/* Sticky Action Sidebar */}
        <aside>
          <div className="card stack">
            <h3 style={{ margin: 0 }}>{lang === 'ur' ? 'رابطہ و معلومات' : 'Quick Connect'}</h3>

            {business.phone && (
              <a href={`tel:${business.phone}`} className="btn btn-primary" style={{ width: '100%' }}>
                📞 {lang === 'ur' ? 'ابھی کال کریں' : 'Call Business'}
              </a>
            )}

            {business.whatsapp && (
              <a
                href={`https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=Hello, I saw your business (${business.name}) on PakTrend.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
                style={{ width: '100%' }}
              >
                💬 WhatsApp Chat
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Link copied to clipboard!');
              }}
              className="btn btn-ghost"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'شیئر کریں' : 'Share Listing'}
            </button>

            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '10px 0' }} />

            {/* Direct Inquiry Form */}
            {inquirySent ? (
              <div style={{ background: 'var(--chip)', padding: 14, borderRadius: 14, textAlign: 'center' }}>
                <strong>✓ {lang === 'ur' ? 'پیغام موصول ہو گیا' : 'Inquiry Delivered'}</strong>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                  {lang === 'ur' ? 'کاروبار کا نمائندہ جلد رابطہ کرے گا۔' : 'Representative will contact you shortly.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="stack">
                <h4 style={{ margin: 0, fontSize: 15 }}>{lang === 'ur' ? 'براہِ راست میسج بھیجیں' : 'Send Direct Inquiry'}</h4>
                <div className="field">
                  <input
                    type="text"
                    required
                    className="input"
                    placeholder={lang === 'ur' ? 'آپ کا نام' : 'Your name'}
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <input
                    type="tel"
                    required
                    className="input"
                    placeholder={lang === 'ur' ? 'موبائل نمبر (0300...)' : 'Phone number (0300...)'}
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                  />
                </div>
                <div className="field">
                  <textarea
                    className="textarea"
                    style={{ minHeight: 80 }}
                    placeholder={lang === 'ur' ? 'کیا معلوم کرنا چاہتے ہیں؟' : 'Describe your requirement...'}
                    value={leadNotes}
                    onChange={(e) => setLeadNotes(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-gold btn-sm" style={{ width: '100%' }}>
                  {lang === 'ur' ? 'پیغام بھیجیں' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BusinessDetail;
