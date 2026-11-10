import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuildingCheck,
  faFileContract,
  faShieldHalved,
  faXmark
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const ClaimBusinessModal = ({ isOpen, onClose, business }) => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    claimant_name: user?.name || '',
    claimant_phone: user?.phone || '',
    claimant_email: user?.email || '',
    claimant_cnic: '',
    business_registration_no: '',
    proof_document_url: '',
    notes: ''
  });

  if (!isOpen || !business) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await v2Api.submitClaim(business.id, form);
      showToast?.("Claim submitted! Our administration team will verify your ownership documents.", "success");
      onClose();
    } catch (err) {
      showToast?.(err.response?.data?.detail || "Error submitting business claim.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-navy-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-200 dark:border-navy-700 animate-fadeIn text-xs max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-navy-800 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-pakgreen-600 flex items-center justify-center text-white text-sm">
              <FontAwesomeIcon icon={faBuildingCheck} />
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white">Claim This Business</h3>
              <p className="text-gray-400 text-[11px] truncate max-w-xs">{business.name} ({business.city})</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
          Do you own or manage <strong>{business.name}</strong>? Submit your credentials to manage reviews, receive leads, upload products, and obtain the verified green checkmark.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={form.claimant_name}
                onChange={(e) => setForm({ ...form, claimant_name: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Phone / WhatsApp</label>
              <input
                type="tel"
                required
                placeholder="03001234567"
                value={form.claimant_phone}
                onChange={(e) => setForm({ ...form, claimant_phone: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Official Email</label>
              <input
                type="email"
                required
                value={form.claimant_email}
                onChange={(e) => setForm({ ...form, claimant_email: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">CNIC Number</label>
              <input
                type="text"
                placeholder="35202-XXXXXXX-X"
                value={form.claimant_cnic}
                onChange={(e) => setForm({ ...form, claimant_cnic: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">NTN / Registration No. (Optional)</label>
            <input
              type="text"
              placeholder="e.g. NTN-9821421"
              value={form.business_registration_no}
              onChange={(e) => setForm({ ...form, business_registration_no: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Proof Document URL / Utility Bill Link</label>
            <input
              type="url"
              placeholder="https://drive.google.com/... or image link"
              value={form.proof_document_url}
              onChange={(e) => setForm({ ...form, proof_document_url: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Additional Verification Notes</label>
            <textarea
              rows="2"
              placeholder="Details to speed up ownership review..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
            ></textarea>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-xl font-bold shadow transition-colors"
            >
              {submitting ? "Submitting..." : "Submit Claim for Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClaimBusinessModal;
