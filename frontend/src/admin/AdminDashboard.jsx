import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faBuilding,
  faCartShopping,
  faSliders,
  faBriefcase,
  faHouse,
  faMoneyBillWave,
  faCheckToSlot,
  faCheck,
  faXmark,
  faTrash,
  faBan,
  faCircleCheck
} from '@fortawesome/free-solid-svg-icons';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { adminApi } from '../services/adminApi';
import { useToast } from '../context/ToastContext';

export const AdminDashboard = () => {
  const { success, error } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verification requests state
  const [verifications, setVerifications] = useState([
    {
      id: 1,
      businessName: "ABC Electronics",
      owner: "Tariq Mehmood",
      city: "Gujranwala",
      docType: "FBR NTN & Sales Tax Registration",
      docUrl: "https://example.com/ntn.pdf",
      date: "02 Oct 2026",
      status: "Pending"
    },
    {
      id: 2,
      businessName: "Haveli Restaurant Food Street",
      owner: "Sheikh Asim",
      city: "Lahore",
      docType: "Punjab Food Authority (PFA) License",
      docUrl: "https://example.com/pfa.pdf",
      date: "01 Oct 2026",
      status: "Pending"
    }
  ]);

  // User accounts
  const [users, setUsers] = useState([
    { id: 1, name: "PakTrend Administrator", email: "admin@paktrend.pk", role: "Admin", city: "Lahore", status: "Active" },
    { id: 2, name: "Tariq Mehmood", email: "owner@paktrend.pk", role: "Business Owner", city: "Gujranwala", status: "Active" },
    { id: 3, name: "Muhammad Hamza", email: "user@paktrend.pk", role: "Customer", city: "Lahore", status: "Active" },
    { id: 4, name: "Farhan Khan", email: "farhan@example.pk", role: "Auto Dealer", city: "Islamabad", status: "Active" }
  ]);

  const [confirmModal, setConfirmModal] = useState({ open: false, title: '', action: null });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getDashboardStats();
      setStats(data);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAction = (id, action) => {
    setVerifications(verifications.map(v => v.id === id ? { ...v, status: action === 'approve' ? 'Approved' : 'Rejected' } : v));
    success(`Verification status updated: Business marked as ${action === 'approve' ? 'Verified with Green Badge' : 'Rejected'}.`);
  };

  const toggleUserStatus = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
    success("User account status toggled!");
  };

  return (
    <div className="space-y-8 text-gray-100">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Platform Users", value: stats?.stats?.total_users || 1420, icon: faUsers, color: "text-blue-400" },
          { label: "Registered Businesses", value: stats?.stats?.total_businesses || 420, icon: faBuilding, color: "text-emerald-400" },
          { label: "Active Products Listed", value: stats?.stats?.total_products || 1250, icon: faCartShopping, color: "text-purple-400" },
          { label: "Total Revenue Generated", value: `PKR ${Number(stats?.stats?.total_revenue || 2840000).toLocaleString()}`, icon: faMoneyBillWave, color: "text-amber-400" }
        ].map((s, idx) => (
          <div key={idx} className="bg-navy-950 p-5 rounded-2xl border border-navy-800 shadow space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">{s.label}</span>
              <FontAwesomeIcon icon={s.icon} className={s.color} />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-white block">{s.value}</span>
          </div>
        ))}
      </div>

      {/* Revenue Growth Chart */}
      <div className="bg-navy-950 p-6 sm:p-8 rounded-3xl border border-navy-800 space-y-4">
        <h3 className="font-bold text-base text-white">Platform Growth & Revenue Analytics (Monthly)</h3>
        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats?.growth || []}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
              <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Business Verifications Queue */}
      <div className="bg-navy-950 p-6 sm:p-8 rounded-3xl border border-navy-800 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-navy-800">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <FontAwesomeIcon icon={faCheckToSlot} className="text-emerald-500" />
              <span>Pending Business Verifications</span>
            </h3>
            <p className="text-xs text-gray-400">Review official tax / NTN certificates before issuing the green badge.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-navy-900 text-gray-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Business</th>
                <th className="p-3">City</th>
                <th className="p-3">Submitted Document</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
                <th className="p-3 rounded-r-xl text-right rtl:text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-800">
              {verifications.map((v) => (
                <tr key={v.id} className="hover:bg-navy-900/50">
                  <td className="p-3 font-bold text-white">
                    {v.businessName}
                    <span className="block text-[10px] text-gray-400 font-normal">{v.owner}</span>
                  </td>
                  <td className="p-3 text-gray-300">{v.city}</td>
                  <td className="p-3 text-emerald-400 font-medium">{v.docType}</td>
                  <td className="p-3 text-gray-400">{v.date}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${v.status === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="p-3 text-right rtl:text-left space-x-2 rtl:space-x-reverse">
                    {v.status === 'Pending' ? (
                      <>
                        <button
                          onClick={() => handleVerifyAction(v.id, 'approve')}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px]"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleVerifyAction(v.id, 'reject')}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-[11px]"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-[11px] text-gray-500">Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users Management */}
      <div className="bg-navy-950 p-6 sm:p-8 rounded-3xl border border-navy-800 space-y-4">
        <h3 className="font-bold text-base text-white">Registered Users & Account Moderation</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-navy-900 text-gray-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">User Name</th>
                <th className="p-3">Email Address</th>
                <th className="p-3">Assigned Role</th>
                <th className="p-3">City</th>
                <th className="p-3">Account Status</th>
                <th className="p-3 rounded-r-xl text-right rtl:text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-navy-900/50">
                  <td className="p-3 font-bold text-white">{u.name}</td>
                  <td className="p-3 text-gray-400 font-mono">{u.email}</td>
                  <td className="p-3 text-emerald-400 font-semibold">{u.role}</td>
                  <td className="p-3 text-gray-300">{u.city}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${u.status === 'Active' ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-3 text-right rtl:text-left">
                    <button
                      onClick={() => toggleUserStatus(u.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold ${u.status === 'Active' ? 'bg-amber-950 text-amber-300 hover:bg-amber-900' : 'bg-emerald-950 text-emerald-300 hover:bg-emerald-900'}`}
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
