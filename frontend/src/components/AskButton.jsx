import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const AskButton = () => {
  const { lang } = useLanguage();

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent('open_ask_paktrend'));
  };

  return (
    <button
      type="button"
      className="ask btn-shimmer btn-press anim-float"
      onClick={handleClick}
      aria-label={lang === 'ur' ? 'پاک ٹرینڈ سے پوچھیں' : 'Ask PakTrend'}
    >
      <i className="fa-solid fa-wand-magic-sparkles icon-wobble-hover" style={{ marginInlineEnd: 6, color: '#F2A900' }} />
      {lang === 'ur' ? 'پاک ٹرینڈ سے پوچھیں' : 'Ask PakTrend'}
    </button>
  );
};

export default AskButton;
