import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGauge,
  faBoxesStacked,
  faBox,
  faUsers,
  faMoneyBillWave,
  faArrowTrendUp,
  faRotateLeft,
  faPlus,
  faWandMagicSparkles,
  faBuilding,
  faPenToSquare,
  faCheck,
  faTriangleExclamation
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const SellerCenter = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  // AI Listing Generator Modal State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiForm, setAiForm] = useState({
    name: '',
    category: 'Electronics',
    city: 'Lahore',
    services: '',
    features: ''
  });
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  useEffect(() => {
    fetchSellerData();
  }, []);

  const fetchSellerData = async () => {
    setLoading(true);
    try {
      const [statsRes, invRes] = await Promise.all([
        v2Api.getSellerDashboardStats(),
        v2Api.getSellerInventory()
      ]);
      setStats(statsRes.data);
      setInventory(invRes.data || []);
    } catch (err) {
      console.warn("Using sample seller center data fallback");
      setStats({
        total_sales_pkr: 245000,
        total_orders: 38,
        total_products: 14,
        unique_customers: 29,
        pending_orders: 4,
        completed_orders: 31,
        refunds_count: 3,
        revenue_pkr: 245000,
        available_balance_pkr: 68500,
        pending_balance_pkr: 18200,
        platform_commission_pkr: 12250,
        withdrawn_pkr: 146050
      });
      setInventory([
        {
          id: 1,
          name: "Wireless ANC Bluetooth Headphones",
          sku: "SKU-00101",
          category: "Electronics",
          price: 3500,
          stock_quantity: 24,
          reserved_quantity: 2,
          available_quantity: 22,
          low_stock_threshold: 5,
          inventory_status: "In Stock"
        },
        {
          id: 2,
          name: "Fast Charging Braided Cable (Type-C)",
          sku: "SKU-00102",
          category: "Mobile Accessories",
          price: 800,
          stock_quantity: 3,
          reserved_quantity: 0,
          available_quantity: 3,
          low_stock_threshold: 5,
          inventory_status: "Low Stock"
        },
        {
          id: 3,
          name: "Smart Fitness Tracker Band V4",
          sku: "SKU-00103",
          category: "Wearables",
          price: 5200,
          stock_quantity: 0,
          reserved_quantity: 0,
          available_quantity: 0,
          low_stock_threshold: 3,
          inventory_status: "Out of Stock"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (prodId, newStock) => {
    try {
      await v2Api.updateProductInventory(prodId, { stock_quantity: parseInt(newStock) });
      showToast?.("Inventory stock updated.", "success");
      fetchSellerData();
    } catch (err) {
      showToast?.("Failed to update inventory", "error");
    }
  };

  const handleGenerateAIListing = async (e) => {
    e.preventDefault();
    setAiGenerating(true);
    try {
      const res = await v2Api.generateListingContent({
        name: aiForm.name,
        category: aiForm.category,
        city: aiForm.city,
        services: aiForm.services ? aiForm.services.split(',').map(s => s.trim()) : [],
        features: aiForm.features ? aiForm.features.split(',').map(f => f.trim()) : []
      });
      setAiResult(res.data);
      showToast?.("AI Listing Generated Successfully!", "success");
    } catch (err) {
      showToast?.("Error generating AI content", "error");
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
              🇵🇰 Pakistan Seller Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-1 flex items-center gap-3">
            <FontAwesomeIcon icon={faBuilding} className="text-pakgreen-600" />
            Seller Center / سیلر سینٹر
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Multi-vendor store management, real-time inventory tracking, orders, and payout disbursements.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setAiModalOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all"
          >
            <FontAwesomeIcon icon={faWandMagicSparkles} />
            <span>AI Listing Generator</span>
          </button>
          <Link
            to="/seller/orders"
            className="px-4 py-2 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
          >
            Manage Orders
          </Link>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-navy-700 mb-6 overflow-x-auto text-xs font-semibold">
        {[
          { id: 'overview', label: 'Dashboard Overview', icon: faGauge },
          { id: 'inventory', label: 'Inventory Management', icon: faBoxesStacked },
          { id: 'wallet', label: 'Earnings & Payouts', icon: faMoneyBillWave }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-pakgreen-600 text-pakgreen-600 dark:text-emerald-400 font-bold' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            <FontAwesomeIcon icon={tab.icon} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-400 text-xs font-semibold block">Total Store Sales</span>
              <span className="text-xl font-extrabold text-gray-900 dark:text-white mt-1 block">
                PKR {stats?.total_sales_pkr?.toLocaleString()}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
                +14% this month
              </span>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-400 text-xs font-semibold block">Orders Placed</span>
              <span className="text-xl font-extrabold text-gray-900 dark:text-white mt-1 block">
                {stats?.total_orders}
              </span>
              <span className="text-[11px] text-amber-600 font-semibold mt-1 block">
                {stats?.pending_orders} awaiting dispatch
              </span>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-400 text-xs font-semibold block">Available for Payout</span>
              <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 block">
                PKR {stats?.available_balance_pkr?.toLocaleString()}
              </span>
              <Link to="/seller/payouts" className="text-[11px] text-pakgreen-600 hover:underline font-semibold mt-1 block">
                Withdraw via Raast / Bank →
              </Link>
            </div>

            <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-5 shadow-sm">
              <span className="text-gray-400 text-xs font-semibold block">Active Products</span>
              <span className="text-xl font-extrabold text-gray-900 dark:text-white mt-1 block">
                {stats?.total_products}
              </span>
              <span className="text-[11px] text-gray-400 mt-1 block">
                {stats?.unique_customers} Unique buyers
              </span>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/30 rounded-2xl p-6 text-xs">
              <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">Fulfill Customer Orders</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                View your new orders, accept pending requests, print dispatch slips, and update courier tracking.
              </p>
              <Link
                to="/seller/orders"
                className="inline-block px-4 py-2 bg-pakgreen-600 text-white rounded-xl font-bold shadow"
              >
                Go to Orders ({stats?.pending_orders} Pending)
              </Link>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/30 rounded-2xl p-6 text-xs">
              <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">Automated Inventory Rules</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                SKUs with 0 available quantity are automatically paused on PakTrend to prevent stockouts and disputes.
              </p>
              <button
                onClick={() => setActiveTab('inventory')}
                className="px-4 py-2 bg-purple-600 text-white rounded-xl font-bold shadow"
              >
                Inspect Inventory Status
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/30 rounded-2xl p-6 text-xs">
              <h3 className="font-bold text-base text-gray-900 dark:text-white mb-2">Transparent Earnings</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                Withdrawn PKR {stats?.withdrawn_pkr?.toLocaleString()} to date. Platform commission is configured at only 5%.
              </p>
              <Link
                to="/seller/earnings"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-xl font-bold shadow"
              >
                View Earnings Ledger
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INVENTORY MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-gray-200 dark:border-navy-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-base text-gray-900 dark:text-white">Store Inventory & SKU Management</h2>
              <p className="text-xs text-gray-400">Manage real-time stock levels, low-stock alerts, and auto-pause rules.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-navy-800 text-gray-600 dark:text-gray-300 font-bold border-b border-gray-200 dark:border-navy-700">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Price (PKR)</th>
                  <th className="p-4">Total Stock</th>
                  <th className="p-4">Reserved</th>
                  <th className="p-4">Available</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Quick Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-navy-800/40">
                    <td className="p-4 font-semibold text-gray-900 dark:text-white max-w-xs truncate">
                      {item.name}
                    </td>
                    <td className="p-4 font-mono text-gray-500 font-semibold">{item.sku}</td>
                    <td className="p-4 font-semibold">PKR {item.price?.toLocaleString()}</td>
                    <td className="p-4 font-bold">{item.stock_quantity}</td>
                    <td className="p-4 text-amber-600 font-medium">{item.reserved_quantity || 0}</td>
                    <td className="p-4 font-extrabold text-emerald-600 dark:text-emerald-400">
                      {item.available_quantity}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${item.inventory_status === 'In Stock' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : item.inventory_status === 'Low Stock' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                        {item.inventory_status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <input
                          type="number"
                          defaultValue={item.stock_quantity}
                          id={`stock-${item.id}`}
                          className="w-16 px-2 py-1 text-center rounded-lg border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-xs font-mono"
                        />
                        <button
                          onClick={() => {
                            const val = document.getElementById(`stock-${item.id}`).value;
                            handleUpdateStock(item.id, val);
                          }}
                          className="px-2.5 py-1 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-lg text-xs font-semibold"
                        >
                          Save
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: WALLET / EARNINGS SHORTCUT */}
      {activeTab === 'wallet' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-6 shadow-sm text-xs">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">Seller Wallet Breakdown</h3>
            <p className="text-gray-400 mb-6">Real-time ledger of verified transactions and earnings.</p>

            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-navy-800">
                <span className="text-gray-500">Gross Sales Revenue:</span>
                <span className="font-bold text-gray-900 dark:text-white">PKR {stats?.total_sales_pkr?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-navy-800 text-red-600">
                <span>Platform Commission (5%):</span>
                <span className="font-bold">- PKR {stats?.platform_commission_pkr?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-navy-800 text-amber-600">
                <span>Pending Clearance (In Delivery):</span>
                <span className="font-bold">PKR {stats?.pending_balance_pkr?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-navy-800 text-emerald-600 text-sm font-bold">
                <span>Available Balance for Payout:</span>
                <span>PKR {stats?.available_balance_pkr?.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                to="/seller/payouts"
                className="flex-1 py-2.5 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-xl font-bold text-center shadow"
              >
                Request Payout (Raast / IBFT)
              </Link>
              <Link
                to="/seller/earnings"
                className="py-2.5 px-4 bg-gray-100 dark:bg-navy-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 rounded-xl font-bold text-center"
              >
                Detailed Ledger
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-6 shadow-sm text-xs">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">Supported Payout Rails 🇵🇰</h3>
            <p className="text-gray-400 mb-4">Payouts are disbursed within 24 business hours directly to Pakistani accounts.</p>

            <div className="space-y-3">
              <div className="p-3 bg-gray-50 dark:bg-navy-800/60 rounded-xl flex items-center justify-between border border-gray-100 dark:border-navy-800">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">1Link & Raast Instant Transfer</p>
                  <p className="text-gray-400 text-[11px]">Direct bank account transfer across all Pakistani banks</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Active</span>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-navy-800/60 rounded-xl flex items-center justify-between border border-gray-100 dark:border-navy-800">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">JazzCash Mobile Wallet</p>
                  <p className="text-gray-400 text-[11px]">Instant wallet credit via Jazz mobile account</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Active</span>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-navy-800/60 rounded-xl flex items-center justify-between border border-gray-100 dark:border-navy-800">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Easypaisa Mobile Wallet</p>
                  <p className="text-gray-400 text-[11px]">Instant transfer to verified Easypaisa accounts</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Active</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Listing Generator Modal */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-gray-200 dark:border-navy-700 animate-fadeIn text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-navy-800 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white text-sm">
                  <FontAwesomeIcon icon={faWandMagicSparkles} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">AI Listing & Description Generator</h3>
                  <p className="text-gray-400 text-[11px]">Generate high-converting Pakistani SEO descriptions, titles, and tags</p>
                </div>
              </div>
              <button onClick={() => setAiModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleGenerateAIListing} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Product / Business Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Al-Madina Pure Leather Shoes"
                    value={aiForm.name}
                    onChange={(e) => setAiForm({ ...aiForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">City</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lahore, Karachi, Gujranwala"
                    value={aiForm.city}
                    onChange={(e) => setAiForm({ ...aiForm, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select
                  value={aiForm.category}
                  onChange={(e) => setAiForm({ ...aiForm, category: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
                >
                  <option>Electronics</option>
                  <option>Fashion & Apparel</option>
                  <option>Health & Medical</option>
                  <option>Home & Living</option>
                  <option>Mobile Accessories</option>
                  <option>Automotive</option>
                  <option>Professional Services</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Key Features / Services (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. 100% Genuine Leather, Free Delivery, 7 Days Return"
                  value={aiForm.features}
                  onChange={(e) => setAiForm({ ...aiForm, features: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={aiGenerating}
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faWandMagicSparkles} />
                  <span>{aiGenerating ? "Generating Content..." : "Generate AI Copy"}</span>
                </button>
              </div>
            </form>

            {/* AI Results */}
            {aiResult && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-navy-700 space-y-4">
                <h4 className="font-bold text-sm text-purple-600 dark:text-purple-400">Generated AI Copy (Ready to Edit & Copy)</h4>
                
                <div className="p-3 bg-gray-50 dark:bg-navy-800 rounded-xl space-y-2">
                  <span className="font-bold text-gray-500 uppercase text-[10px]">SEO Page Title:</span>
                  <p className="font-semibold text-gray-900 dark:text-white">{aiResult.seo_title}</p>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-navy-800 rounded-xl space-y-2">
                  <span className="font-bold text-gray-500 uppercase text-[10px]">Meta Description:</span>
                  <p className="text-gray-700 dark:text-gray-300">{aiResult.meta_description}</p>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-navy-800 rounded-xl space-y-2">
                  <span className="font-bold text-gray-500 uppercase text-[10px]">Product / Business Description:</span>
                  <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    {aiResult.full_description}
                  </div>
                </div>

                <div className="p-3 bg-gray-50 dark:bg-navy-800 rounded-xl space-y-2">
                  <span className="font-bold text-gray-500 uppercase text-[10px]">Social Media & WhatsApp Promo:</span>
                  <p className="text-emerald-700 dark:text-emerald-300 font-medium">{aiResult.social_caption}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerCenter;
