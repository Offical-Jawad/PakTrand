import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCookieBite, faShieldHalved, faGear, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { PageHead } from '../components/PageHead';

export const Cookies = () => {
  const { language } = useLanguage();

  return (
    <div className="wrap">
      <PageHead
        title={language === 'ur' ? 'کوکیز پالیسی' : 'Cookie Policy'}
        subtitle="How PakTrend utilizes local storage and cookies to remember city selections, Urdu preferences, and security sessions."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Cookies' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 60px' }} className="stack" style={{ gap: '20px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', lineHeight: 1.7, fontSize: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FontAwesomeIcon icon={faShieldHalved} style={{ color: 'var(--brand)', fontSize: '20px' }} />
            <h2 style={{ margin: 0, fontSize: '18px' }}>1. What Are Cookies?</h2>
          </div>
          <p className="muted" style={{ margin: 0 }}>
            Cookies and local cache entries are small text files stored on your browser when you access PakTrend. They help us remember your city selection, Urdu/English language preferences, active session, and theme modes without requiring you to re-configure them on every page visit.
          </p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', lineHeight: 1.7, fontSize: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FontAwesomeIcon icon={faGear} style={{ color: 'var(--brand)', fontSize: '20px' }} />
            <h2 style={{ margin: 0, fontSize: '18px' }}>2. Types of Cookies We Use</h2>
          </div>

          <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--chip)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FontAwesomeIcon icon={faCheck} style={{ color: 'var(--brand)' }} />
              <span>Essential & Functional Cookies</span>
            </div>
            <p className="muted" style={{ margin: 0, fontSize: '13px' }}>
              Crucial for basic platform features, such as preserving your authenticated user session, selected city (e.g., Gujranwala, Lahore), and Urdu RTL state.
            </p>
          </div>

          <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--chip)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FontAwesomeIcon icon={faCheck} style={{ color: 'var(--brand)' }} />
              <span>Performance & Anonymous Analytics</span>
            </div>
            <p className="muted" style={{ margin: 0, fontSize: '13px' }}>
              Helps us anonymously measure which business categories, city hubs, and search queries are trending in Pakistan so we can improve platform speed and relevancy.
            </p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', lineHeight: 1.7, fontSize: '15px' }}>
          <h2 style={{ margin: 0, fontSize: '18px' }}>3. Managing Your Cookies</h2>
          <p className="muted" style={{ margin: 0 }}>
            You can modify or disable cookies through your browser settings at any time. Note that blocking functional cookies may cause you to lose customized city personalization and active login credentials on PakTrend.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cookies;
