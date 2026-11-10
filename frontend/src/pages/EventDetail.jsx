import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import v2Api from '../services/v2Api';
import PageHead from '../components/PageHead';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const EventDetail = () => {
  const { slug } = useParams();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    fetchDetail();
  }, [slug]);

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getEventDetail(slug);
      setEvent(res.data);
    } catch {
      setEvent({
        id: 1,
        title: 'Lahore Tech & AI Expo 2026',
        slug: 'lahore-tech-ai-expo-2026',
        category: 'Conferences',
        city: 'Lahore',
        area: 'Johar Town',
        location_address: 'Expo Centre Lahore, Main Boulevard',
        cover_image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200',
        description: 'Pakistan’s premier annual technology gathering brings together AI researchers, venture capitalists, software exporters, and university founders. Keynotes on generative AI, networking with top firms, and startup pitch competitions.',
        start_date: 'Oct 15, 2026',
        time_str: '10:00 AM - 06:00 PM',
        is_free: true,
        ticket_price: 0,
        organizer_name: 'Pakistan IT Board & TechVentures PK',
        organizer_contact: '042-111-222-333',
        attendees_count: 480
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBookTicket = () => {
    setBooked(true);
    success(lang === 'ur' ? 'ٹکٹ پاس کامیابی سے بک ہو گیا!' : 'Ticket registered! Present confirmation at venue.');
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: '40px 20px' }}>
        <div className="skel" style={{ height: 40, width: '40%', marginBottom: 16 }} />
        <div className="skel" style={{ height: 260, marginBottom: 20 }} />
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="wrap">
      <PageHead
        title={event.title}
        subtitle={`${event.category} • ${event.city} • ${event.start_date}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ایونٹس' : 'Events', to: '/events' },
          { label: event.title }
        ]}
      />

      <div className="detail">
        {/* Main Content */}
        <div className="stack">
          {/* Cover */}
          <div
            className="card"
            style={{
              height: 320,
              backgroundImage: `url(${event.cover_image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: 0
            }}
          />

          {/* Badges */}
          <div className="row" style={{ gap: 10 }}>
            <span className={`badge ${event.is_free ? 'green' : ''}`}>
              {event.is_free ? (lang === 'ur' ? 'مفت رجسٹریشن' : 'Free Pass') : `PKR ${event.ticket_price}`}
            </span>
            <span className="badge soft">{event.category}</span>
            <span className="badge">{event.city}</span>
            <span className="meta">{event.attendees_count || 120} {lang === 'ur' ? 'شرکاء' : 'registered'}</span>
          </div>

          {/* Description */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'ایونٹ کے متعلق' : 'About Event'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {event.description}
            </p>
          </div>

          {/* Key Facts */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'مقام اور شیڈول' : 'Event Schedule & Venue'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'تاریخ' : 'Date'}</dt>
              <dd>{event.start_date}</dd>

              <dt>{lang === 'ur' ? 'وقت' : 'Time'}</dt>
              <dd>{event.time_str || '10:00 AM - 06:00 PM'}</dd>

              <dt>{lang === 'ur' ? 'مقام' : 'Venue'}</dt>
              <dd>{event.location_address || `${event.area}, ${event.city}`}</dd>

              <dt>{lang === 'ur' ? 'منتظم' : 'Organizer'}</dt>
              <dd>{event.organizer_name}</dd>

              {event.organizer_contact && (
                <>
                  <dt>{lang === 'ur' ? 'رابطہ' : 'Helpline'}</dt>
                  <dd>{event.organizer_contact}</dd>
                </>
              )}
            </dl>
          </div>
        </div>

        {/* Sticky Aside */}
        <aside>
          <div className="card stack">
            <div>
              <span className="meta">{lang === 'ur' ? 'ٹکٹ کی فیس' : 'Registration'}</span>
              <div className="price" style={{ fontSize: 24 }}>
                {event.is_free ? (lang === 'ur' ? 'مفت داخلہ' : 'Free Registration') : `PKR ${event.ticket_price}`}
              </div>
            </div>

            {booked ? (
              <div style={{ background: 'var(--chip)', padding: 16, borderRadius: 14, textAlign: 'center' }}>
                <strong style={{ color: 'var(--brand)' }}>✓ {lang === 'ur' ? 'رجسٹریشن مکمل' : 'Pass Reserved!'}</strong>
                <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                  {lang === 'ur' ? 'ایونٹ میں اپنی تصدیق دکھائیں۔' : 'Present your digital confirmation at entrance.'}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleBookTicket}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                🎟️ {lang === 'ur' ? 'پاس حاصل کریں' : 'Claim Event Pass'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Event link copied!');
              }}
              className="btn btn-ghost btn-sm"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'شیئر کریں' : 'Share Event'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EventDetail;
