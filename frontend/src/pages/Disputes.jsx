import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTriangleExclamation,
  faShieldHalved,
  faPlus
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';
import { PageHead } from '../components/PageHead';

export const Disputes = () => {
  const [searchParams] = useSearchParams();
  const initialOrderId = searchParams.get('order_id') || '';
  const { showToast } = useToast();

  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(Boolean(initialOrderId));
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    dispute_type: 'Order',
    order_id: initialOrderId,
    reason: 'Defective Product / Service Mismatch',
    description: ''
  });

  useEffect(() => {
    fetchDisputes();
  }, []);

  const fetchDisputes = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getUserDisputes();
      setDisputes(res.data || []);
    } catch (err) {
      console.warn("Using sample disputes fallback");
      setDisputes([
        {
          id: 1,
          dispute_number: "DSP-20261003-9A21BF",
          dispute_type: "Order",
          order_id: 1,
          reason: "Item arrived broken with torn seal",
          description: "Received package yesterday but the internal headphones casing is cracked.",
          status: "Under Review",
          resolution_result: null,
          refund_amount: 0,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDispute = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await v2Api.openDispute({
        dispute_type: form.dispute_type,
        order_id: form.order_id ? parseInt(form.order_id) : null,
        reason: form.reason,
        description: form.description
      });
      showToast?.("Dispute filed! PakTrend resolution team will examine and contact the seller.", "success");
      setModalOpen(false);
      setForm({
        dispute_type: 'Order',
        order_id: '',
        reason: 'Defective Product / Service Mismatch',
        description: ''
      });
      fetchDisputes();
    } catch (err) {
      showToast?.(err.response?.data?.detail || "Error filing dispute.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="wrap">
      <PageHead
        title="Dispute Resolution Center / تنازعات کا مرکز"
        subtitle="File claims for orders, fraudulent sellers, wrong deliveries, or unfulfilled service bookings with guaranteed Buyer Protection."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Disputes' }
        ]}
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '14px 0' }}>
        <button
          onClick={() => setModalOpen(true)}
          className="btn btn-primary btn-sm"
        >
          <FontAwesomeIcon icon={faPlus} />
          <span>File New Dispute</span>
        </button>
      </div>

      {/* Disputes List */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '10px 0 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Active & Resolved Claims</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
              Track dispute progression across seller response and admin mediation.
            </p>
          </div>
          <span className="badge green">Protected</span>
        </div>

        {loading ? (
          <div className="stack" style={{ gap: '12px' }}>
            <div className="skel" style={{ height: '70px' }} />
          </div>
        ) : disputes.length > 0 ? (
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Case Reference</th>
                  <th>Type</th>
                  <th>Reason & Details</th>
                  <th>Filed Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {disputes.map((d) => (
                  <tr key={d.id}>
                    <td>
                      <strong style={{ fontFamily: 'monospace', color: 'var(--brand)' }}>{d.dispute_number}</strong>
                    </td>
                    <td><span className="badge soft">{d.dispute_type} {d.order_id ? `#${d.order_id}` : ''}</span></td>
                    <td>
                      <div style={{ fontWeight: 700 }}>{d.reason}</div>
                      <div className="muted" style={{ fontSize: '13px' }}>{d.description}</div>
                      {d.refund_amount > 0 && (
                        <span className="badge green" style={{ marginTop: '4px' }}>
                          Refund Issued: PKR {d.refund_amount?.toLocaleString()}
                        </span>
                      )}
                    </td>
                    <td className="muted">{new Date(d.created_at).toLocaleDateString('en-GB')}</td>
                    <td>
                      <span className={`badge ${d.status === 'Resolved' ? 'green' : 'soft'}`}>
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty">
            <h3 style={{ margin: '0 0 8px' }}>No Active Disputes</h3>
            <p className="muted" style={{ margin: 0 }}>
              All your marketplace orders and appointments are in good standing.
            </p>
          </div>
        )}
      </div>

      {/* File Dispute Modal */}
      {modalOpen && (
        <div className="overlay">
          <div className="modal">
            <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>Open Buyer Protection Claim</h3>
            <p className="muted" style={{ margin: '0 0 16px', fontSize: '14px' }}>
              Submit your inquiry to the PakTrend resolution team.
            </p>

            <form onSubmit={handleOpenDispute} className="stack" style={{ gap: '14px' }}>
              <div className="field">
                <label>Dispute Subject</label>
                <select
                  value={form.dispute_type}
                  onChange={(e) => setForm({ ...form, dispute_type: e.target.value })}
                  className="select"
                >
                  <option>Order</option>
                  <option>Payment</option>
                  <option>Product</option>
                  <option>Service</option>
                  <option>Booking</option>
                  <option>Seller</option>
                </select>
              </div>

              {form.dispute_type === 'Order' && (
                <div className="field">
                  <label>Order ID</label>
                  <input
                    type="number"
                    placeholder="e.g. 1"
                    value={form.order_id}
                    onChange={(e) => setForm({ ...form, order_id: e.target.value })}
                    className="input"
                  />
                </div>
              )}

              <div className="field">
                <label>Reason for Claim</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wrong item delivered / Seller unresponsive"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  className="input"
                />
              </div>

              <div className="field">
                <label>Full Description & Details</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Provide precise details of what occurred..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="textarea"
                />
              </div>

              <div className="row" style={{ justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-sm"
                >
                  {submitting ? "Filing Case..." : "Submit Dispute"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Disputes;
