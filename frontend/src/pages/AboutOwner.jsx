import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserTie, faLocationDot, faEnvelope, faCircleCheck, faPaperPlane,
  faLightbulb, faCompass, faCode, faRocket, faFlag, faPhone, faGlobe
} from '@fortawesome/free-solid-svg-icons';
import {
  faLinkedin, faGithub, faFacebook, faInstagram, faWhatsapp
} from '@fortawesome/free-brands-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import ownerApi from '../services/ownerApi';
import { PageHead } from '../components/PageHead';

export default function AboutOwner() {
  const { language } = useLanguage();
  const { showToast } = useToast();

  const [profile, setProfile] = useState(null);
  const [statistics, setStatistics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Collaboration / Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadOwnerData = async () => {
      try {
        const data = await ownerApi.getProfile();
        setProfile(data);
        if (data.statistics) {
          setStatistics(data.statistics);
        }
      } catch (err) {
        console.error('Failed to load founder profile', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadOwnerData();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast(
        language === 'ur' ? 'براہ کرم تمام ضروری خانے پر کریں' : 'Please fill all required fields',
        'warning'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await ownerApi.sendMessage(formData);
      showToast(
        language === 'ur'
          ? 'آپ کا پیغام بانی کو کامیابی سے بھیج دیا گیا ہے!'
          : 'Your message has been delivered to the founder successfully!',
        'success'
      );
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Collaboration / Inquiry',
        message: ''
      });
    } catch (err) {
      showToast(
        language === 'ur' ? 'پیغام بھیجنے میں خرابی ہوئی' : 'Failed to send message. Please try again.',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const journeySteps = [
    {
      num: "01",
      title_en: "Idea & Vision",
      title_ur: "خیال اور وژن",
      desc_en: "Recognizing that Pakistani local markets lacked a unified, modern discovery platform covering businesses, jobs, and services.",
      desc_ur: "اس ضرورت کو محسوس کرنا کہ پاکستانی مقامی مارکیٹوں میں ایک متحد، جدید دریافت پلیٹ فارم کا فقدان تھا۔",
      icon: faLightbulb
    },
    {
      num: "02",
      title_en: "Ground Research",
      title_ur: "مارکیٹ ریسرچ",
      desc_en: "Surveying retailers, service providers, and citizens across Gujranwala, Lahore, and Karachi to understand everyday discovery challenges.",
      desc_ur: "گوجرانوالہ، لاہور اور کراچی کے دکانداروں اور شہریوں کے مسائل سمجھنے کے لیے تفصیلی سروے۔",
      icon: faCompass
    },
    {
      num: "03",
      title_en: "Product Engineering",
      title_ur: "پراڈکٹ ڈیولپمنٹ",
      desc_en: "Architecting a high-performance React + FastAPI full-stack system with bilingual Urdu RTL/LTR and AI-ready search.",
      desc_ur: "اعلیٰ کارکردگی کا حامل سسٹم تیار کرنا جس میں اردو اور انگلش دونوں کے لیے مکمل سپورٹ ہو۔",
      icon: faCode
    },
    {
      num: "04",
      title_en: "Launch & Pilot",
      title_ur: "پائلٹ لانچ",
      desc_en: "Deploying PakTrend starting with key Pakistani industrial and commercial hubs: Gujranwala, Lahore, Islamabad, and Karachi.",
      desc_ur: "گوجرانوالہ، لاہور، اسلام آباد اور کراچی سے پاک ٹرینڈ کا باضابطہ آغاز۔",
      icon: faRocket
    },
    {
      num: "05",
      title_en: "Pakistan Expansion",
      title_ur: "ملک گیر توسیع",
      desc_en: "Scaling coverage to all 7 provinces and administrative regions, empowering millions of Pakistani citizens.",
      desc_ur: "تمام صوبوں اور خطوں تک رسائی بڑھا کر لاکھوں پاکستانیوں کو بااختیار بنانا۔",
      icon: faFlag
    }
  ];

  if (isLoading || !profile) {
    return (
      <div className="wrap" style={{ padding: '60px 0' }}>
        <div className="skel" style={{ height: '300px' }} />
      </div>
    );
  }

  return (
    <div className="wrap">
      <PageHead
        title={language === 'ur' ? 'بانی پاک ٹرینڈ' : 'Meet the Founder'}
        subtitle={language === 'ur' ? 'محمد جواد — آرکیٹیکٹ و بانی پاک ٹرینڈ' : 'Muhammad Jawad — Architect & Founder of PakTrend'}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Founder' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 60px' }} className="stack" style={{ gap: '26px' }}>
        {/* Profile Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '22px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img
                src="/jawad_founder.jpg"
                alt="Muhammad Jawad - Founder PakTrend"
                style={{ width: '130px', height: '150px', borderRadius: '20px', objectFit: 'cover', objectPosition: 'top', border: '3px solid var(--gold)' }}
              />
              {profile.is_verified && (
                <span className="badge green" style={{ position: 'absolute', bottom: '-8px', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                  <FontAwesomeIcon icon={faCircleCheck} />
                  <span>Verified Founder</span>
                </span>
              )}
            </div>

            <div style={{ flex: 1, minWidth: '220px' }}>
              <span className="badge" style={{ marginBottom: '6px' }}>
                <FontAwesomeIcon icon={faUserTie} />
                <span>Leadership</span>
              </span>
              <h2 style={{ margin: 0, fontSize: '26px', fontWeight: 800 }}>{profile.name}</h2>
              <div style={{ color: 'var(--brand)', fontWeight: 700, margin: '4px 0 10px', fontSize: '15px' }}>
                {language === 'ur' ? profile.title_ur : profile.title_en}
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '13px' }} className="muted">
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FontAwesomeIcon icon={faLocationDot} style={{ color: 'var(--brand)' }} />
                  <span>{language === 'ur' ? profile.location_ur : profile.location_en}</span>
                </span>
                <a href={`mailto:${profile.email || 'jawadaslam425@gmail.com'}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none' }} title="Send Email">
                  <FontAwesomeIcon icon={faEnvelope} style={{ color: 'var(--brand)' }} />
                  <span>{profile.email || 'jawadaslam425@gmail.com'}</span>
                </a>
                <a href={`tel:${profile.phone || '03288630600'}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none' }} title="Call Founder">
                  <FontAwesomeIcon icon={faPhone} style={{ color: 'var(--brand)' }} />
                  <span>{profile.phone || '03288630600'}</span>
                </a>
              </div>

              {/* Social icons & Portfolio */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
                <a
                  href="https://personal-website-yk6d.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ padding: '6px 14px', fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  title="Portfolio Website"
                >
                  <FontAwesomeIcon icon={faGlobe} />
                  <span>Portfolio</span>
                </a>
                <a
                  href="https://github.com/Offical-Jawad"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '6px 12px' }}
                  title="GitHub: Offical-Jawad"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                <a
                  href="https://www.linkedin.com/in/jawad-devlp"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '6px 12px' }}
                  title="LinkedIn: jawad-devlp"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
                <a
                  href="https://www.facebook.com/Offical.Jawad"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '6px 12px' }}
                  title="Facebook: Offical.Jawad"
                >
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
                <a
                  href="https://www.instagram.com/Offical_.jawad"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '6px 12px' }}
                  title="Instagram: Offical_.jawad"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a
                  href="https://wa.me/923288630600"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-wa btn-sm"
                  style={{ padding: '6px 12px', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  title="WhatsApp: 03288630600"
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7 }}>
            {language === 'ur' ? profile.bio_ur : profile.bio_en}
          </p>
        </div>

        {/* Vision Statement Card */}
        <div className="card" style={{ background: 'var(--brand)', color: 'var(--on-brand)', border: 'none' }}>
          <span className="badge" style={{ marginBottom: '8px' }}>Vision</span>
          <h3 style={{ margin: '0 0 10px', fontSize: '22px' }}>{language === 'ur' ? 'پاک ٹرینڈ کا وژن' : 'Vision for PakTrend'}</h3>
          <blockquote style={{ margin: '0 0 12px', fontSize: '16px', lineHeight: 1.7, fontStyle: 'italic', opacity: 0.9 }}>
            "{language === 'ur' ? profile.vision_ur : profile.vision_en}"
          </blockquote>
          <span style={{ fontSize: '13px', opacity: 0.8 }}>— {profile.name}</span>
        </div>

        {/* Journey Timeline */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ margin: 0, fontSize: '20px' }}>{language === 'ur' ? 'بانی کا سفر' : 'Founder Journey'}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {journeySteps.map((step) => (
              <div
                key={step.num}
                style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', paddingBottom: '14px', borderBottom: '1px solid var(--line)' }}
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--chip)', display: 'grid', placeItems: 'center', color: 'var(--brand)', fontWeight: 800, fontSize: '13px', shrink: 0 }}>
                  {step.num}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 4px', fontSize: '16px' }}>{language === 'ur' ? step.title_ur : step.title_en}</h4>
                  <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>{language === 'ur' ? step.desc_ur : step.desc_en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Milestones */}
        {statistics.length > 0 && (
          <div className="grid c4">
            {statistics.map((st, i) => (
              <div key={st.key || i} className="card center" style={{ padding: '16px 12px' }}>
                <span style={{ fontSize: '26px', fontWeight: 800, color: 'var(--brand)', display: 'block' }}>{st.value || '0+'}</span>
                <span className="muted" style={{ fontSize: '12px', fontWeight: 600 }}>{language === 'ur' ? st.label_ur : st.label_en}</span>
              </div>
            ))}
          </div>
        )}

        {/* Direct Contact Form */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: '20px' }}>
              {language === 'ur' ? 'بانی سے رابطہ کریں' : 'Contact the Founder'}
            </h3>
            <p className="muted" style={{ margin: 0, fontSize: '13px' }}>
              Send your inquiries, partnership proposals or feedback directly.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="stack" style={{ gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              <div className="field">
                <label>{language === 'ur' ? 'آپ کا نام' : 'Your Name'} *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Muhammad Ali"
                  className="input"
                />
              </div>

              <div className="field">
                <label>{language === 'ur' ? 'ای میل' : 'Email Address'} *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ali@example.com"
                  className="input"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              <div className="field">
                <label>{language === 'ur' ? 'فون نمبر' : 'Phone / WhatsApp'}</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0300 1234567"
                  className="input"
                />
              </div>

              <div className="field">
                <label>{language === 'ur' ? 'موضوع' : 'Subject'}</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Partnership, Listing, or Feedback"
                  className="input"
                />
              </div>
            </div>

            <div className="field">
              <label>{language === 'ur' ? 'آپ کا پیغام' : 'Message'} *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={language === 'ur' ? 'تفصیلی پیغام لکھیں...' : 'Write your message here...'}
                className="textarea"
              />
            </div>

            <div className="row" style={{ marginTop: '6px' }}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
              >
                <FontAwesomeIcon icon={faPaperPlane} />
                <span>{isSubmitting ? (language === 'ur' ? 'بھیجا جا رہا ہے...' : 'Sending...') : (language === 'ur' ? 'پیغام بھیجیں' : 'Send Message')}</span>
              </button>

              <a
                href={`https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, '') || '923288630600'}?text=Assalam-o-Alaikum%20Muhammad%20Jawad`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-wa"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
