import React from 'react';
import { PageHead } from '../components/PageHead';

export const TermsPrivacy = () => {
  return (
    <div className="wrap">
      <PageHead
        title="Terms of Service & Privacy Policy"
        subtitle="Governing policies for buyers, merchants, and platform interactions across Pakistan."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Terms & Privacy' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 60px' }} className="stack" style={{ gap: '18px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px', lineHeight: 1.7, fontSize: '15px' }}>
          <span className="badge soft" style={{ alignSelf: 'flex-start' }}>Last updated: October 2026</span>

          <h2 style={{ margin: '10px 0 0', fontSize: '18px' }}>1. Acceptance of Terms</h2>
          <p className="muted" style={{ margin: 0 }}>
            By accessing or using PakTrend, you agree to comply with and be bound by the Terms and Conditions of Pakistan e-commerce regulations, consumer protection ordinances, and local commerce laws.
          </p>

          <h2 style={{ margin: '10px 0 0', fontSize: '18px' }}>2. Business Verification & Accuracy</h2>
          <p className="muted" style={{ margin: 0 }}>
            Listing owners represent that all business details, pricing, warranties, and contact information provided are genuine and compliant with FBR and consumer protection directives.
          </p>

          <h2 style={{ margin: '10px 0 0', fontSize: '18px' }}>3. User Data Privacy</h2>
          <p className="muted" style={{ margin: 0 }}>
            We respect user privacy and adhere to modern data encryption practices. Personal identifiers such as phone numbers are shared strictly for facilitating marketplace transactions and customer inquiries.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPrivacy;
