import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShieldHalved,
  faTriangleExclamation,
  faCheck,
  faRotateLeft,
  faFilter
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';

export const AdminDisputes = () => {
  const { showToast } = useToast();
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resolveModal, setResolveModal] = useState(false);
  const [selectedDispute, setSelectedDispute] = useState(null);

  const [resolveForm, setResolveForm] = useState({
    admin_decision: '',
    resolution_result: 'Full Refund',
    refund_amount: 0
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
      console.warn("Using sample admin disputes fallback");
      setDisputes([
        {
          id: 1,
          dispute_number: "DSP-20261003-9A21BF",
          dispute_type: "Order",
          order_id: 1,
          reason: "Item arrived broken with torn seal",
          description: "Received package yesterday but the internal headphones casing is cracked.",
          status: "Open",
          resolution_result: null,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleResolveSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDispute) return;

    try {
      await v2Api.adminResolveDispute(selectedDispute.id, {
        admin_decision: resolveForm.admin_decision,
        resolution_result: resolveForm.resolution_result,
        refund_amount: parseFloat(resolveForm.refund_amount || 0)
      });
      showToast?.(`Dispute marked as resolved (${resolveForm.resolution_result})`, "success");
      setResolveModal(false);
      fetchDisputes();
    } catch (err) {
      showToast?.("Error resolving dispute", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white text-base">
              <FontAwesomeIcon icon={faShieldHalved} />
            </span>
            Dispute & Arbitration Center
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Impartial administration for customer claims, seller responses, and refund adjudications.
          </p>
        </div>
      </div>

      {/* Disputes Table */}
      <div className="bg-navy-950 border border-navy-800 rounded-xl overflow-hidden text-xs">
        <table className="w-full text-left">
          <thead className="bg-navy-900 text-gray-400 font-bold border-b border-navy-800">
            <tr>
              <th className="p-4">Case #</th>
              <th className="p-4">Type</th>
              <th className="p-4">Reason</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-800 text-gray-300">
            {disputes.map((d) => (
              <tr key={d.id} className="hover:bg-navy-900/50">
                <td className="p-4 font-mono font-bold text-orange-400">{d.dispute_number}</td>
                <td className="p-4 font-semibold text-white">{d.dispute_type}</td>
                <td className="p-4 max-w-sm">
                  <p className="font-semibold text-white truncate">{d.reason}</p>
                  <p className="text-gray-400 text-[11px] truncate">{d.description}</p>
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${d.status === 'Resolved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-orange-950 text-orange-400 border border-orange-800'}`}>
                    {d.status}
                  </span>
                </td>
                <td className="p-4 text-gray-400">
                  {new Date(d.created_at).toLocaleDateString('en-GB')}
                </td>
                <td className="p-4 text-right">
                  {d.status !== "Resolved" ? (
                    <button
                      onClick={() => {
                        setSelectedDispute(d);
                        setResolveForm({
                          admin_decision: 'Verified defect in product packaging.',
                          resolution_result: 'Full Refund',
                          refund_amount: 4500
                        });
                        setResolveModal(true);
                      }}
                      className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-bold"
                    >
                      Arbitrate Case
                    </button>
                  ) : (
                    <span className="text-gray-500 font-semibold">{d.resolution_result}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Resolve Modal */}
      {resolveModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-950 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-navy-800 text-xs">
            <h3 className="text-base font-bold text-white mb-2">Arbitrate Dispute #{selectedDispute?.dispute_number}</h3>
            <p className="text-gray-400 mb-4">Adjudicate claim outcome and issue customer refund.</p>

            <form onSubmit={handleResolveSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">Arbitration Decision</label>
                <select
                  value={resolveForm.resolution_result}
                  onChange={(e) => setResolveForm({ ...resolveForm, resolution_result: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-navy-700 bg-navy-900 text-white"
                >
                  <option>Full Refund</option>
                  <option>Partial Refund</option>
                  <option>Approved</option>
                  <option>Rejected</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Refund Amount (PKR)</label>
                <input
                  type="number"
                  value={resolveForm.refund_amount}
                  onChange={(e) => setResolveForm({ ...resolveForm, refund_amount: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-navy-700 bg-navy-900 text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Official Finding / Reason</label>
                <textarea
                  rows="3"
                  required
                  value={resolveForm.admin_decision}
                  onChange={(e) => setResolveForm({ ...resolveForm, admin_decision: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-navy-700 bg-navy-900 text-white"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setResolveModal(false)}
                  className="px-4 py-2 rounded-xl text-gray-400 hover:bg-navy-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow"
                >
                  Confirm Decision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDisputes;
