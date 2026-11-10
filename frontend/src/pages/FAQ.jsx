import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

export const FAQ = () => {
  const { lang } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      qEn: "What is PakTrend?",
      qUr: "پاک ٹرینڈ کیا ہے؟",
      aEn: "PakTrend is Pakistan's premier modern discovery platform and local marketplace where users can discover businesses, products, certified home services, restaurants, jobs, property, vehicles, and exclusive deals across Pakistan.",
      aUr: "پاک ٹرینڈ پاکستان کا جدید ترین لوکل ڈسکوری اور مارکیٹ پلیس پلیٹ فارم ہے جہاں صارف پورے پاکستان میں کاروبار، پراڈکٹس، ماہر ہوم سروسز، ریسٹورنٹس، نوکریاں، پراپرٹی، گاڑیاں اور خصوصی ڈیلز تلاش کر سکتے ہیں۔"
    },
    {
      qEn: "How can I register my business or shop on PakTrend?",
      qUr: "میں پاک ٹرینڈ پر اپنا کاروبار یا دکان کیسے رجسٹر کر سکتا ہوں؟",
      aEn: "You can click the '+ Add Business' button in the top navigation bar. It opens a guided wizard where you can submit your basic info, store address, WhatsApp contact, operating hours, and media.",
      aUr: "آپ اوپر نیویگیشن بار میں '+ کاروبار شامل کریں' بٹن پر کلک کر سکتے ہیں۔ اس سے ایک آسان فارم کھلتا ہے جہاں آپ بنیادی معلومات، دکان کا پتہ، واٹس ایپ نمبر، اوقاتِ کار اور تصاویر درج کر سکتے ہیں۔"
    },
    {
      qEn: "How does business verification work?",
      qUr: "کاروبار کی تصدیق کا عمل کیسے کام کرتا ہے؟",
      aEn: "Business owners can submit their FBR NTN registration certificate, business letterhead, or CNIC. Our administration team verifies the credentials and awards the verified green badge to your profile.",
      aUr: "کاروباری مالکان اپنا FBR NTN رجسٹریشن سرٹیفکیٹ، کاروباری لیٹر ہیڈ یا شناختی کارڈ جمع کرا سکتے ہیں۔ ہماری ایڈمن ٹیم تصدیق کے بعد آپ کی پروفائل پر سبز تصدیقی بیج جاری کرتی ہے۔"
    },
    {
      qEn: "Is PakTrend available in both English and Urdu?",
      qUr: "کیا پاک ٹرینڈ اردو اور انگلش دونوں زبانوں میں دستیاب ہے؟",
      aEn: "Yes! PakTrend features full bilingual support. You can switch between English and Urdu with automatic Right-to-Left (RTL) alignment with a single click.",
      aUr: "جی ہاں! پاک ٹرینڈ مکمل دو لسانی سپورٹ فراہم کرتا ہے۔ آپ ایک ہی کلک سے انگلش اور اردو کے درمیان تبدیل ہو سکتے ہیں، جس سے ٹیکسٹ اور ڈسپلے خودکار طور پر اردو فارم میں بدل جاتا ہے۔"
    },
    {
      qEn: "Are the phone numbers and WhatsApp buttons direct?",
      qUr: "کیا فون نمبرز اور واٹس ایپ بٹنز براہِ راست ہیں؟",
      aEn: "Yes, all contact buttons initiate direct phone calls or WhatsApp chats with the actual business owner or seller without any middleman charges.",
      aUr: "جی ہاں، تمام رابطہ بٹنز بغیر کسی درمیانی فیس یا کمیشن کے براہ راست اصل کاروباری مالک یا فروخت کنندہ کے ساتھ فون کال یا واٹس ایپ چیٹ شروع کرتے ہیں۔"
    }
  ];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'مدد اور اکثر پوچھے گئے سوالات' : 'Help & Frequently Asked Questions'}
        subtitle={
          lang === 'ur'
            ? 'پاک ٹرینڈ کے استعمال، خریداری اور کاروبار لسٹ کرنے سے متعلق تمام تفصیلات۔'
            : 'Everything you need to know about browsing, buying, and listing on PakTrend.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'اکثر پوچھے گئے سوالات' : 'FAQ' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 60px' }} className="stack">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="card"
            style={{ padding: '16px 20px', cursor: 'pointer' }}
            onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <strong style={{ fontSize: '16px' }}>{lang === 'ur' ? faq.qUr : faq.qEn}</strong>
              <FontAwesomeIcon
                icon={faChevronDown}
                style={{
                  color: 'var(--muted)',
                  transform: openIdx === idx ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s'
                }}
              />
            </div>
            {openIdx === idx && (
              <p className="muted" style={{ margin: '12px 0 0', fontSize: '14px', lineHeight: 1.7, borderTop: '1px solid var(--line)', paddingTop: '10px' }}>
                {lang === 'ur' ? faq.aUr : faq.aEn}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
