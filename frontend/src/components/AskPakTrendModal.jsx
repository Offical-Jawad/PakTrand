import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRobot, faXmark, faPaperPlane, faLocationDot,
  faArrowRight, faPhone
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useLocationContext } from '../context/LocationContext';
import api from '../services/api';

export default function AskPakTrendModal() {
  const { lang, language } = useLanguage();
  const { currentCity } = useLocationContext();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const cityName = currentCity?.name_en || 'Gujranwala';
  const cityNameUr = currentCity?.name_ur || 'گوجرانوالہ';

  // Listen for custom event from BottomNav, Header or AskButton
  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener('open_ask_paktrend', handleOpenEvent);
    return () => window.removeEventListener('open_ask_paktrend', handleOpenEvent);
  }, []);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: lang === 'ur'
        ? `السلام علیکم! میں پاک ٹرینڈ کا اسمارٹ اے آئی اسسٹنٹ ہوں۔ آپ ${cityNameUr} میں کاروبار، ریسٹورنٹس، جابز، سروسز یا ڈیلز کے متعلق مجھ سے اردو، انگلش یا رومن اردو میں پوچھ سکتے ہیں۔`
        : `Assalam-o-Alaikum! I am your PakTrend AI Assistant. Ask me anything in English, Urdu, or Roman Urdu about businesses, restaurants, jobs, services, or properties in ${cityName}!`,
      suggestions: [
        '20 ہزار تک اچھا ریسٹورنٹ',
        `${cityName} mein family restaurants?`,
        `Solar inverter shops in ${cityName}`,
        `Best AC technician in ${cityName}?`
      ],
      cards: []
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const parseNaturalLanguageQuery = (query) => {
    const q = query.toLowerCase();
    let budget = null;
    if (q.includes('20 ہزار') || q.includes('20 hazar') || q.includes('20000') || q.includes('20k')) {
      budget = 'Rs. 20,000';
    } else if (q.includes('10 ہزار') || q.includes('10 hazar') || q.includes('10000') || q.includes('10k')) {
      budget = 'Rs. 10,000';
    } else if (q.includes('50 ہزار') || q.includes('50 hazar') || q.includes('50000') || q.includes('50k')) {
      budget = 'Rs. 50,000';
    }

    let city = cityName;
    let cityUr = cityNameUr;
    if (q.includes('گوجرانوالہ') || q.includes('gujranwala')) {
      city = 'Gujranwala';
      cityUr = 'گوجرانوالہ';
    } else if (q.includes('لاہور') || q.includes('lahore')) {
      city = 'Lahore';
      cityUr = 'لاہور';
    } else if (q.includes('کراچی') || q.includes('karachi')) {
      city = 'Karachi';
      cityUr = 'کراچی';
    } else if (q.includes('اسلام آباد') || q.includes('islamabad')) {
      city = 'Islamabad';
      cityUr = 'اسلام آباد';
    }

    let category = 'general';
    if (q.includes('ریسٹورنٹ') || q.includes('کھانا') || q.includes('restaurant') || q.includes('karahi') || q.includes('bbq') || q.includes('food')) {
      category = 'restaurant';
    } else if (q.includes('الیکٹریشن') || q.includes('electrician') || q.includes('ac mechanic') || q.includes('plumber') || q.includes('service')) {
      category = 'service';
    } else if (q.includes('سولر') || q.includes('solar') || q.includes('inverter') || q.includes('mobile') || q.includes('product')) {
      category = 'product';
    } else if (q.includes('جاب') || q.includes('ملازمت') || q.includes('job') || q.includes('career')) {
      category = 'job';
    } else if (q.includes('پراپرٹی') || q.includes('گھر') || q.includes('مکان') || q.includes('property') || q.includes('house')) {
      category = 'property';
    }

    return { budget, city, cityUr, category };
  };

  const handleSend = async (textToSend) => {
    const query = textToSend || inputMessage;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      cards: []
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    const intent = parseNaturalLanguageQuery(query);

    setTimeout(async () => {
      let aiText = '';
      let cards = [];

      if (intent.category === 'restaurant') {
        const budgetNote = intent.budget ? ` (${intent.budget} بجٹ کے اندر)` : '';
        aiText = lang === 'ur'
          ? `${intent.cityUr} میں آپ کی تلاش کے مطابق بہترین ریسٹورنٹس${budgetNote}:`
          : `Top family dining restaurants and BBQ spots in ${intent.city}${intent.budget ? ` within ${intent.budget}` : ''}:`;

        cards = [
          {
            type: 'restaurant',
            id: 'r-1',
            name: `${intent.city} Shinwari Dera & Karahi`,
            category: 'Traditional Karahi & BBQ',
            city: intent.city,
            rating: 4.9,
            price: intent.budget ? `Platters from Rs. 3,500` : 'Rs. 2,500/head',
            link: '/restaurants',
            phone: '03001234567',
            whatsapp: '923001234567'
          }
        ];
      } else if (intent.category === 'service') {
        aiText = lang === 'ur'
          ? `${intent.cityUr} میں تصدیق شدہ ٹیکنیشنز کی فہرست:`
          : `Verified technicians and service providers in ${intent.city}:`;

        cards = [
          {
            type: 'service',
            id: 's-1',
            name: 'Master Electrician & Solar Installer',
            category: 'Electrical & Inverters',
            city: intent.city,
            rating: 4.9,
            price: 'Visiting Rs. 1,000',
            link: '/services',
            phone: '03335551122',
            whatsapp: '923335551122'
          }
        ];
      } else {
        try {
          const res = await api.get('/search', { params: { q: query, city: intent.city } });
          const data = res.data;
          if (data?.businesses && data.businesses.length > 0) {
            cards = data.businesses.slice(0, 2).map(b => ({
              type: 'business',
              id: b.id,
              name: b.name,
              category: b.category?.name || 'Verified Business',
              city: b.city || intent.city,
              rating: b.rating || 4.8,
              link: `/business/${b.slug || b.id}`,
              phone: b.phone,
              whatsapp: b.whatsapp || '923001234567'
            }));
          }
        } catch {}

        aiText = lang === 'ur'
          ? `آپ کی تلاش کے مطابق ${intent.cityUr} میں تجاویز:`
          : `Recommendations based on "${query}" in ${intent.city}:`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: aiText,
          cards,
          suggestions: [
            `${intent.city} mein aur behtareen spots?`,
            `Direct WhatsApp connect`
          ]
        }
      ]);
      setIsTyping(false);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={() => setIsOpen(false)}>
      <div
        className="modal"
        style={{ width: 'min(500px, 100%)', height: '80vh', display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: '16px 20px', background: 'var(--brand)', color: 'var(--on-brand)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.15)', display: 'grid', placeItems: 'center', color: 'var(--gold)' }}>
              <FontAwesomeIcon icon={faRobot} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px' }}>Ask PakTrend AI</h3>
              <span style={{ fontSize: '12px', opacity: 0.85 }}>{cityName}, Pakistan</span>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--on-brand)', border: 0, padding: '4px 10px' }}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Messages Body */}
        <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', background: 'var(--bg)' }}>
          {messages.map(msg => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                gap: '6px'
              }}
            >
              <div
                style={{
                  maxWidth: '85%',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  fontSize: '14px',
                  lineHeight: 1.5,
                  background: msg.sender === 'user' ? 'var(--brand)' : 'var(--surface)',
                  color: msg.sender === 'user' ? 'var(--on-brand)' : 'var(--ink)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--line)'
                }}
              >
                {msg.text}
              </div>

              {/* Recommendation Cards */}
              {msg.cards && msg.cards.length > 0 && (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {msg.cards.map((card, idx) => (
                    <div
                      key={`${card.id}-${idx}`}
                      className="card"
                      style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}
                    >
                      <div>
                        <span className="badge soft" style={{ fontSize: '10px' }}>{card.category}</span>
                        <h4 style={{ margin: '4px 0 2px', fontSize: '14px' }}>{card.name}</h4>
                        <div className="muted" style={{ fontSize: '12px' }}>★ {card.rating} • {card.city}</div>
                      </div>

                      <div style={{ display: 'flex', gap: '6px' }}>
                        {card.whatsapp && (
                          <a
                            href={`https://wa.me/${card.whatsapp}?text=Hi`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-wa btn-sm"
                            style={{ padding: '6px 10px' }}
                          >
                            <FontAwesomeIcon icon={faWhatsapp} />
                          </a>
                        )}
                        <Link
                          to={card.link}
                          onClick={() => setIsOpen(false)}
                          className="btn btn-primary btn-sm"
                          style={{ padding: '6px 12px' }}
                        >
                          {lang === 'ur' ? 'دیکھیں' : 'View'}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Suggestions */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="chip-row" style={{ marginTop: '6px' }}>
                  {msg.suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(sug)}
                      className="chip"
                      style={{ fontSize: '12px', padding: '5px 12px' }}
                    >
                      💬 {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ padding: '8px 14px', borderRadius: '12px', background: 'var(--chip)', width: 'fit-content', fontSize: '13px' }}>
              {lang === 'ur' ? 'جواب لکھا جا رہا ہے...' : 'Writing response...'}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ padding: '12px', borderTop: '1px solid var(--line)', background: 'var(--surface)', display: 'flex', gap: '8px' }}
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={lang === 'ur' ? 'اردو، انگلش یا رومن اردو میں پوچھیں...' : 'Ask in English, Urdu or Roman Urdu...'}
            className="input"
            style={{ padding: '10px 14px', fontSize: '14px' }}
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="btn btn-primary btn-sm"
            style={{ padding: '10px 16px' }}
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </form>
      </div>
    </div>
  );
}
