import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const DealCard = ({ deal }) => {
  const { success } = useToast();
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  if (!deal) return null;

  const img = deal.image || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600';

  const handleCopy = (e) => {
    e.preventDefault();
    if (deal.coupon) {
      navigator.clipboard.writeText(deal.coupon);
      setCopied(true);
      success(lang === 'ur' ? `کوپن کوڈ ${deal.coupon} کاپی ہو گیا!` : `Coupon code ${deal.coupon} copied!`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${img})` }}>
        <span className="badge rose">{deal.discount || 'Special Offer'}</span>
      </div>

      <div className="body">
        <div className="meta">
          <strong>{deal.business}</strong>
        </div>

        <h3>{deal.title}</h3>

        <div className="price">
          PKR {Number(deal.newPrice || deal.discounted_price || 999).toLocaleString()}
          {(deal.originalPrice || deal.original_price) && (
            <span style={{ fontSize: 13, textDecoration: 'line-through', opacity: 0.6, marginInlineStart: 8, fontWeight: 500 }}>
              PKR {Number(deal.originalPrice || deal.original_price).toLocaleString()}
            </span>
          )}
        </div>

        {deal.coupon && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', background: 'var(--chip)', borderRadius: 10, margin: '6px 0' }}>
            <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>{deal.coupon}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="btn btn-ghost btn-sm"
              style={{ minHeight: 28, padding: '2px 10px', fontSize: 12 }}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        )}

        <div className="actions">
          <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'ڈیل حاصل کریں' : 'Claim Deal'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default DealCard;
