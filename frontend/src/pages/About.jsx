import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShieldHalved, faUsers, faCity, faCircleCheck,
  faArrowRight, faEnvelope, faPhone, faGlobe
} from '@fortawesome/free-solid-svg-icons';
import {
  faWhatsapp, faGithub, faLinkedin, faFacebook, faInstagram
} from '@fortawesome/free-brands-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { PageHead } from '../components/PageHead';

export const About = () => {
  const { language } = useLanguage();

  return (
    <div className="wrap">
      <PageHead
        title={language === 'ur' ? 'ہمارے متعلق' : 'About PakTrend'}
        subtitle={language === 'ur' ? '"پاکستان میں جو کچھ Trend میں ہے، سب ایک جگہ"' : 'Empowering Local Pakistani Commerce, Businesses & Discovery'}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: language === 'ur' ? 'ہمارے متعلق' : 'About Us' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 50px' }} className="stack">
        {/* Founder Spotlight Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img
                src="/jawad_founder.jpg"
                alt="Muhammad Jawad - Founder PakTrend"
                style={{ width: '120px', height: '140px', borderRadius: '18px', objectFit: 'cover', objectPosition: 'top', border: '3px solid var(--gold)' }}
              />
              <span className="badge green" style={{ position: 'absolute', bottom: '-8px', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                <FontAwesomeIcon icon={faCircleCheck} />
                <span>Founder</span>
              </span>
            </div>

            <div style={{ flex: 1, minWidth: '220px' }}>
              <span className="badge" style={{ marginBottom: '6px' }}>Leadership</span>
              <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>Muhammad Jawad</h2>
              <p className="muted" style={{ margin: '4px 0 10px', fontSize: '14px', fontWeight: 600 }}>
                Founder & Full-Stack Architect, PakTrend
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 6 }}>
                <Link to="/about-owner" className="btn btn-primary btn-sm">
                  <span>Meet Founder</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
                <a href="https://personal-website-yk6d.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="Portfolio">
                  <FontAwesomeIcon icon={faGlobe} />
                  <span>Portfolio</span>
                </a>
                <a href="mailto:jawadaslam425@gmail.com" className="btn btn-ghost btn-sm" title="Email">
                  <FontAwesomeIcon icon={faEnvelope} />
                  <span>jawadaslam425@gmail.com</span>
                </a>
                <a href="tel:03288630600" className="btn btn-ghost btn-sm" title="Call">
                  <FontAwesomeIcon icon={faPhone} />
                  <span>03288630600</span>
                </a>
                <a href="https://github.com/Offical-Jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="GitHub">
                  <FontAwesomeIcon icon={faGithub} />
                </a>
                <a href="https://www.linkedin.com/in/jawad-devlp" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="LinkedIn">
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>
                <a href="https://www.facebook.com/Offical.Jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="Facebook">
                  <FontAwesomeIcon icon={faFacebook} />
                </a>
                <a href="https://www.instagram.com/Offical_.jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="Instagram">
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a href="https://wa.me/923288630600" target="_blank" rel="noreferrer" className="btn btn-wa btn-sm" title="WhatsApp">
                  <FontAwesomeIcon icon={faWhatsapp} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7 }}>
            {language === 'ur'
              ? 'پاک ٹرینڈ کا وژن محمد جواد کی قیادت میں تشکیل دیا گیا تاکہ پورے پاکستان کے شہریوں کو اپنے شہر اور محلے کی بنیاد پر مصدقہ کاروبار، سروسز، نوکریاں اور ڈیلز ایک ہی جدید پلیٹ فارم پر میسر آئیں۔'
              : 'PakTrend was conceptualized and engineered by Muhammad Jawad to provide a unified, authentic discovery platform connecting millions of citizens with verified local businesses, restaurants, services, and opportunities across Pakistan.'}
          </p>
        </div>

        {/* Mission Statement Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>
            {language === 'ur' ? 'ہمارا مشن' : 'Our Mission'}
          </h2>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7 }}>
            {language === 'ur'
              ? 'پاک ٹرینڈ کا مقصد پاکستان کے مقامی بازاروں، کاریگروں، ریٹیلرز اور کاروباری برادری کو جدید ڈیجیٹل ٹیکنالوجی کے ذریعے بااختیار بنانا ہے۔ گوجرانوالہ کی الیکٹرانکس مارکیٹ سے لے کر کراچی کے تجارتی مراکز اور اسلام آباد کے کارپوریٹ سیکٹر تک، ہم شہریوں کو بلاواسطہ براہِ راست رابطے کی سہولت فراہم کرتے ہیں۔'
              : 'PakTrend was created to modernize how Pakistanis discover local businesses, services, products, automotive deals, and real estate. From Gujranwala’s industrial electronics to Karachi’s bustling markets, Lahore’s cultural hubs, and Islamabad’s premier dining, we connect consumers with verified businesses directly with zero friction.'}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid c3" style={{ marginTop: '10px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FontAwesomeIcon icon={faShieldHalved} style={{ color: 'var(--brand)', fontSize: '24px', alignSelf: 'flex-start' }} />
            <h3 style={{ margin: 0, fontSize: '16px' }}>{language === 'ur' ? 'مصدقہ اعتماد' : 'Verified Trust'}</h3>
            <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
              {language === 'ur' ? 'ہر کاروبار کو اس کی سرکاری اسناد اور رجسٹریشن کی بنیاد پر جانچا جاتا ہے۔' : 'Every business badge is verified against official Pakistani credentials & NTN records.'}
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FontAwesomeIcon icon={faUsers} style={{ color: 'var(--brand)', fontSize: '24px', alignSelf: 'flex-start' }} />
            <h3 style={{ margin: 0, fontSize: '16px' }}>{language === 'ur' ? 'براہِ راست رابطہ' : 'Direct Communication'}</h3>
            <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
              {language === 'ur' ? 'دکانداروں اور ہنرمندوں سے بغیر کسی کمیشن یا درمیانی فیس کے براہ راست واٹس ایپ اور کال کریں۔' : 'Call or chat on WhatsApp directly with shop owners without middleman hidden markups.'}
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FontAwesomeIcon icon={faCity} style={{ color: 'var(--brand)', fontSize: '24px', alignSelf: 'flex-start' }} />
            <h3 style={{ margin: 0, fontSize: '16px' }}>{language === 'ur' ? 'ملک گیر رسائی' : 'Nationwide Coverage'}</h3>
            <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
              {language === 'ur' ? 'تمام 7 صوبوں اور خطوں کے شہروں میں سرگرم مارکیٹ پلیس۔' : 'Active marketplace across all major cities of Punjab, Sindh, KPK, Balochistan, and ICT.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
