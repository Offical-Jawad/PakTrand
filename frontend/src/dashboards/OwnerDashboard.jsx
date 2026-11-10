import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGauge, faCity, faBuilding, faUsers, faEnvelope, faChartLine,
  faGear, faCircleCheck, faPlus, faTrash, faPen, faSave,
  faLocationDot, faFlag, faMoneyBillWave, faBullhorn
} from '@fortawesome/free-solid-svg-icons';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import ownerApi from '../services/ownerApi';
import locationApi from '../services/locationApi';

export default function OwnerDashboard() {
  const { language } = useLanguage();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [messages, setMessages] = useState([]);
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // New City Modal State
  const [newCity, setNewCity] = useState({
    name_en: '',
    name_ur: '',
    province: 'Punjab',
    tagline_en: '',
    tagline_ur: '',
    is_popular: false
  });
  const [isAddingCity, setIsAddingCity] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [dash, prof, msgs, cList] = await Promise.all([
          ownerApi.getDashboardData().catch(() => null),
          ownerApi.getProfile().catch(() => null),
          ownerApi.getMessages().catch(() => []),
          locationApi.getCities().catch(() => [])
        ]);

        setDashboardData(dash);
        setProfileData(prof);
        setMessages(msgs || []);
        setCities(cList || []);
      } catch (err) {
        console.error('Error fetching owner dashboard data', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      await ownerApi.updateProfile(profileData);
      showToast(
        language === 'ur' ? 'بانی کا پروفائل کامیابی سے محفوظ ہو گیا' : 'Founder profile updated successfully!',
        'success'
      );
    } catch (err) {
      showToast(
        language === 'ur' ? 'محفوظ کرنے میں خرابی ہوئی' : 'Failed to update profile',
        'error'
      );
    }
  };

  const handleAddCity = async (e) => {
    e.preventDefault();
    if (!newCity.name_en) return;
    try {
      await locationApi.adminCreateCity(newCity);
      showToast(`City ${newCity.name_en} added successfully!`, 'success');
      const updated = await locationApi.getCities();
      setCities(updated);
      setIsAddingCity(false);
      setNewCity({ name_en: '', name_ur: '', province: 'Punjab', tagline_en: '', tagline_ur: '', is_popular: false });
    } catch (err) {
      showToast('Failed to add city', 'error');
    }
  };

  const handleDeleteCity = async (id) => {
    if (!window.confirm('Are you sure you want to delete this city?')) return;
    try {
      await locationApi.adminDeleteCity(id);
      showToast('City deleted successfully', 'info');
      setCities(cities.filter(c => c.id !== id));
    } catch (err) {
      showToast('Failed to delete city', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const overview = dashboardData?.overview || {
    total_users: 120,
    total_businesses: 45,
    total_cities: cities.length || 30,
    total_listings: 180,
    total_leads: 64,
    total_messages: messages.length,
    active_advertisements: 8,
    estimated_revenue_pkr: 145000
  };

  const growthData = dashboardData?.growth_chart || [
    { month: 'May', users: 120, businesses: 30, revenue: 25000 },
    { month: 'Jun', users: 280, businesses: 65, revenue: 55000 },
    { month: 'Jul', users: 490, businesses: 110, revenue: 82000 },
    { month: 'Aug', users: 780, businesses: 175, revenue: 115000 },
    { month: 'Sep', users: 1150, businesses: 260, revenue: 145000 }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-navy-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-6 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-2">
              <FontAwesomeIcon icon={faCircleCheck} />
              <span>{language === 'ur' ? 'تصدیق شدہ بانی کنٹرول پینل' : 'Verified Founder Control Room'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
              {language === 'ur' ? 'اونر ڈیش بورڈ' : 'Founder & Owner Dashboard'}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Muhammad Jawad • PakTrend Platform Administrator
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'overview' ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {language === 'ur' ? 'جائزہ و تجزیات' : 'Overview & Analytics'}
            </button>
            <button
              onClick={() => setActiveTab('cities')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'cities' ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {language === 'ur' ? 'شہروں کی فہرست' : 'Cities Management'}
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeTab === 'profile' ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {language === 'ur' ? 'پروفائل تدوین' : 'Founder Profile'}
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors relative ${
                activeTab === 'messages' ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              <span>{language === 'ur' ? 'پیغامات' : 'Messages'}</span>
              {messages.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 bg-emerald-500 text-white rounded-full text-[10px]">
                  {messages.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* 8 Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'کل صارفین' : 'Total Users'}</div>
                <div className="text-2xl font-black text-gray-900 dark:text-white mt-1">{overview.total_users}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'رجسٹرڈ کاروبار' : 'Businesses'}</div>
                <div className="text-2xl font-black text-emerald-600 mt-1">{overview.total_businesses}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'فعال شہر' : 'Cities Active'}</div>
                <div className="text-2xl font-black text-blue-600 mt-1">{overview.total_cities}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'تمام لسٹنگز' : 'Total Listings'}</div>
                <div className="text-2xl font-black text-purple-600 mt-1">{overview.total_listings}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'کسٹمر لیڈز' : 'Total Leads'}</div>
                <div className="text-2xl font-black text-amber-600 mt-1">{overview.total_leads}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'موصولہ پیغامات' : 'Messages'}</div>
                <div className="text-2xl font-black text-indigo-600 mt-1">{overview.total_messages}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'فعال اشتہارات' : 'Active Ads'}</div>
                <div className="text-2xl font-black text-rose-600 mt-1">{overview.active_advertisements}</div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-gray-100 dark:border-navy-800">
                <div className="text-gray-400 text-xs font-medium">{language === 'ur' ? 'آمدنی (روپے)' : 'Revenue (PKR)'}</div>
                <div className="text-2xl font-black text-emerald-600 mt-1">Rs {overview.estimated_revenue_pkr.toLocaleString()}</div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm">
                <h3 className="font-bold text-base text-gray-900 dark:text-white mb-4">
                  {language === 'ur' ? 'صارفین اور کاروبار میں اضافہ' : 'Monthly User & Business Growth'}
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growthData}>
                      <defs>
                        <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#888888" fontSize={12} />
                      <YAxis stroke="#888888" fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="users" stroke="#059669" fillOpacity={1} fill="url(#userGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm">
                <h3 className="font-bold text-base text-gray-900 dark:text-white mb-4">
                  {language === 'ur' ? 'ماہانہ آمدنی (روپے)' : 'Monthly Revenue (PKR)'}
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#888888" fontSize={12} />
                      <YAxis stroke="#888888" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Cities Management */}
        {activeTab === 'cities' && (
          <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {language === 'ur' ? 'پاکستانی شہروں کا انتظام' : 'Pakistani Cities Directory Management'}
                </h2>
                <p className="text-xs text-gray-400">
                  {cities.length} {language === 'ur' ? 'شہر سسٹم میں موجود ہیں' : 'cities configured'}
                </p>
              </div>

              <button
                onClick={() => setIsAddingCity(!isAddingCity)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <FontAwesomeIcon icon={faPlus} />
                <span>{language === 'ur' ? 'نیا شہر شامل کریں' : 'Add New City'}</span>
              </button>
            </div>

            {/* Add City Form Drawer */}
            {isAddingCity && (
              <form onSubmit={handleAddCity} className="p-5 bg-gray-50 dark:bg-navy-800 rounded-2xl space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">City Name (English)</label>
                    <input
                      type="text"
                      required
                      value={newCity.name_en}
                      onChange={(e) => setNewCity({ ...newCity, name_en: e.target.value })}
                      placeholder="e.g. Kasur"
                      className="w-full px-3 py-2 bg-white dark:bg-navy-900 border rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">City Name (Urdu)</label>
                    <input
                      type="text"
                      required
                      value={newCity.name_ur}
                      onChange={(e) => setNewCity({ ...newCity, name_ur: e.target.value })}
                      placeholder="قصور"
                      className="w-full px-3 py-2 bg-white dark:bg-navy-900 border rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Province</label>
                    <select
                      value={newCity.province}
                      onChange={(e) => setNewCity({ ...newCity, province: e.target.value })}
                      className="w-full px-3 py-2 bg-white dark:bg-navy-900 border rounded-xl text-xs"
                    >
                      <option value="Punjab">Punjab</option>
                      <option value="Sindh">Sindh</option>
                      <option value="Khyber Pakhtunkhwa">KPK</option>
                      <option value="Balochistan">Balochistan</option>
                      <option value="Islamabad Capital Territory">Islamabad</option>
                      <option value="Azad Jammu & Kashmir">AJK</option>
                      <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingCity(false)}
                    className="px-4 py-2 bg-gray-200 dark:bg-navy-700 text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                  >
                    Save City
                  </button>
                </div>
              </form>
            )}

            {/* Cities Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-600 dark:text-gray-300">
                <thead className="bg-gray-50 dark:bg-navy-800 text-gray-700 dark:text-gray-300 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3">City (En)</th>
                    <th className="p-3">شہر (اردو)</th>
                    <th className="p-3">Province</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                  {cities.map(c => (
                    <tr key={c.id || c.slug} className="hover:bg-gray-50/50 dark:hover:bg-navy-850">
                      <td className="p-3 font-semibold text-gray-900 dark:text-white">{c.name_en}</td>
                      <td className="p-3">{c.name_ur}</td>
                      <td className="p-3">{c.province}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          c.is_popular ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {c.is_popular ? 'Popular' : 'Active'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteCity(c.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                          title="Delete city"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Founder Profile Settings */}
        {activeTab === 'profile' && profileData && (
          <form onSubmit={handleProfileSave} className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {language === 'ur' ? 'بانی کا پروفائل اور بیانیہ ایڈٹ کریں' : 'Founder Profile & Public Vision Editor'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Founder Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Title (English)</label>
                <input
                  type="text"
                  value={profileData.title_en}
                  onChange={(e) => setProfileData({ ...profileData, title_en: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Public Bio (English)</label>
              <textarea
                rows={2}
                value={profileData.bio_en}
                onChange={(e) => setProfileData({ ...profileData, bio_en: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Founder Vision Statement (English)</label>
              <textarea
                rows={3}
                value={profileData.vision_en}
                onChange={(e) => setProfileData({ ...profileData, vision_en: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">Phone</label>
                <input
                  type="text"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">WhatsApp</label>
                <input
                  type="text"
                  value={profileData.whatsapp}
                  onChange={(e) => setProfileData({ ...profileData, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-navy-800 border rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-md shadow-emerald-600/30 flex items-center gap-1.5"
              >
                <FontAwesomeIcon icon={faSave} />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 4: Messages */}
        {activeTab === 'messages' && (
          <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {language === 'ur' ? 'شہریوں اور تاجروں کے پیغامات' : 'Inquiries & Messages to Founder'}
            </h2>

            {messages.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-navy-800">
                {messages.map(m => (
                  <div key={m.id} className="py-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-900 dark:text-white">{m.name} ({m.email})</span>
                      <span className="text-gray-400">{m.phone || 'No phone'}</span>
                    </div>
                    <div className="text-xs font-semibold text-emerald-600">{m.subject}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-navy-800 p-3 rounded-xl">
                      "{m.message}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 py-8 text-center">
                No inquiries received yet.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
