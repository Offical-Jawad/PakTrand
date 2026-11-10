import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserShield,
  faDownload,
  faTrash,
  faCircleInfo
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';
import { PageHead } from '../components/PageHead';

export const PrivacyCenter = () => {
  const { showToast } = useToast();
  const [personalization, setPersonalization] = useState(true);
  const [saveSearchHistory, setSaveSearchHistory] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleClearData = () => {
    localStorage.removeItem('paktrend_recent_searches');
    localStorage.removeItem('paktrend_viewed_listings');
    showToast?.("Personalized recommendation cache & search history cleared.", "success");
  };

  const handleExportData = async () => {
    setExporting(true);
    try {
      const res = await v2Api.exportUserData();
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `paktrend_data_export_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast?.("Data export downloaded successfully.", "success");
    } catch (err) {
      showToast?.("Error exporting account data.", "error");
    } finally {
      setExporting(false);
    }
  };

  const handleDeleteAccount = async () => {
    const reason = window.prompt("Are you sure you want to deactivate your account? Please enter a brief reason:");
    if (reason === null) return;

    setDeleting(true);
    try {
      const res = await v2Api.deleteAccount(reason);
      showToast?.(res.data.message, "info");
      setTimeout(() => {
        localStorage.clear();
        window.location.href = "/";
      }, 2000);
    } catch (err) {
      showToast?.("Error processing account deactivation.", "error");
      setDeleting(false);
    }
  };

  return (
    <div className="wrap">
      <PageHead
        title="User Privacy Center / پرائیویسی ترتیبات"
        subtitle="You are in full control of your personal information, AI recommendations, and account data retention."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Settings', to: '/settings' },
          { label: 'Privacy' }
        ]}
      />

      <div style={{ maxWidth: '70ch', margin: '20px auto 60px' }} className="stack" style={{ gap: '20px' }}>
        {/* Privacy Toggles */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', borderBottom: '1px solid var(--line)', paddingBottom: '12px' }}>
            Personalization & Activity Tracking
          </h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <strong style={{ fontSize: '15px' }}>AI Personalized Recommendations</strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Recommend relevant Pakistani businesses and products based on your chosen city and search history.
              </p>
            </div>
            <input
              type="checkbox"
              checked={personalization}
              onChange={(e) => setPersonalization(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--brand)', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <strong style={{ fontSize: '15px' }}>Save Search History</strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Keep quick access to your previous searches and viewed city listings.
              </p>
            </div>
            <input
              type="checkbox"
              checked={saveSearchHistory}
              onChange={(e) => setSaveSearchHistory(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--brand)', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <strong style={{ fontSize: '15px' }}>Approximate City Location Access</strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Automatically prioritize verified vendors and services closest to your Pakistani city.
              </p>
            </div>
            <input
              type="checkbox"
              checked={locationAccess}
              onChange={(e) => setLocationAccess(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--brand)', cursor: 'pointer' }}
            />
          </div>

          <div style={{ paddingTop: '10px' }}>
            <button
              onClick={handleClearData}
              className="btn btn-ghost btn-sm"
            >
              Clear Cache & Search Data
            </button>
          </div>
        </div>

        {/* Legal Notice Card */}
        <div className="card" style={{ background: 'var(--chip)', border: 'none', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <FontAwesomeIcon icon={faCircleInfo} style={{ color: 'var(--brand)', fontSize: '18px', marginTop: '2px' }} />
          <div style={{ fontSize: '13px', lineHeight: 1.6 }}>
            <strong style={{ display: 'block', fontSize: '14px', marginBottom: '2px' }}>Statutory Data Retention Compliance</strong>
            In compliance with Pakistani commercial and sales tax regulations, historical financial transactions, invoices, and audit logs are securely archived. Personal cookies and preferences can be modified or purged at any time.
          </div>
        </div>

        {/* Data Export & Deletion */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', borderBottom: '1px solid var(--line)', paddingBottom: '12px' }}>
            Data Portability & Account Deletion
          </h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <strong style={{ fontSize: '15px' }}>Export Account Data</strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Download a machine-readable JSON archive of your profile, orders, and reviews.
              </p>
            </div>
            <button
              onClick={handleExportData}
              disabled={exporting}
              className="btn btn-primary btn-sm"
            >
              <FontAwesomeIcon icon={faDownload} />
              <span>{exporting ? "Preparing..." : "Download My Data"}</span>
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingTop: '14px', borderTop: '1px solid var(--line)' }}>
            <div>
              <strong style={{ fontSize: '15px', color: 'var(--rose)' }}>Deactivate / Delete Account</strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Permanently revoke your active logins and anonymize your public profile.
              </p>
            </div>
            <button
              onClick={handleDeleteAccount}
              disabled={deleting}
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--rose)', borderColor: 'var(--rose)' }}
            >
              <FontAwesomeIcon icon={faTrash} />
              <span>{deleting ? "Deactivating..." : "Request Deletion"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyCenter;
