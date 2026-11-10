import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGear,
  faUser,
  faLock,
  faBell,
  faGlobe,
  faPalette,
  faCheck
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { Breadcrumb } from '../components/Breadcrumb';

export const Settings = () => {
  const { user } = useAuth();
  const { lang, setLang } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { success } = useToast();

  const [activeTab, setActiveTab] = useState('account');

  // Account state
  const [name, setName] = useState(user?.name || 'Muhammad Hamza');
  const [email, setEmail] = useState(user?.email || 'user@paktrend.pk');
  const [phone, setPhone] = useState(user?.phone || '03001234567');
  const [city, setCity] = useState(user?.city || 'Lahore');

  // Security state
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');

  // Notifications
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [whatsappNotifs, setWhatsappNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);

  const handleSaveAccount = (e) => {
    e.preventDefault();
    success("Account profile details updated successfully!");
  };

  const handleSaveSecurity = (e) => {
    e.preventDefault();
    setCurrentPass('');
    setNewPass('');
    success("Password changed successfully!");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Breadcrumb items={[{ label: "Settings" }]} />

      <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
        <FontAwesomeIcon icon={faGear} className="text-pakgreen-600" />
        <span>Platform Settings & Preferences</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="bg-white dark:bg-navy-900 p-4 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm h-fit space-y-1 text-xs font-semibold">
          {[
            { id: 'account', label: 'Account Profile', icon: faUser },
            { id: 'security', label: 'Security & Password', icon: faLock },
            { id: 'notifications', label: 'Notification Alerts', icon: faBell },
            { id: 'language', label: 'Language (زبان)', icon: faGlobe },
            { id: 'appearance', label: 'Appearance & Theme', icon: faPalette }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-2xl transition-colors text-left rtl:text-right cursor-pointer ${activeTab === tab.id ? 'bg-pakgreen-600 text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-navy-800'}`}
            >
              <FontAwesomeIcon icon={tab.icon} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Pane */}
        <div className="md:col-span-3 bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-sm">
          {/* Account */}
          {activeTab === 'account' && (
            <form onSubmit={handleSaveAccount} className="space-y-4 text-xs">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Account Profile</h2>
              <div>
                <label className="text-gray-500 dark:text-gray-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-500 dark:text-gray-400 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-gray-500 dark:text-gray-400 block mb-1">Mobile Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-gray-500 dark:text-gray-400 block mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white font-bold text-xs"
              >
                Save Changes
              </button>
            </form>
          )}

          {/* Security */}
          {activeTab === 'security' && (
            <form onSubmit={handleSaveSecurity} className="space-y-4 text-xs">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Change Password</h2>
              <div>
                <label className="text-gray-500 dark:text-gray-400 block mb-1">Current Password</label>
                <input
                  type="password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                />
              </div>
              <div>
                <label className="text-gray-500 dark:text-gray-400 block mb-1">New Secure Password</label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white font-bold text-xs"
              >
                Update Password
              </button>
            </form>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-4 text-xs">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Notification Preferences</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-navy-800 cursor-pointer">
                  <span>Email notifications for order receipts & messages</span>
                  <input type="checkbox" checked={emailNotifs} onChange={(e) => setEmailNotifs(e.target.checked)} className="rounded text-pakgreen-600" />
                </label>
                <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-navy-800 cursor-pointer">
                  <span>WhatsApp direct lead & inquiry alerts</span>
                  <input type="checkbox" checked={whatsappNotifs} onChange={(e) => setWhatsappNotifs(e.target.checked)} className="rounded text-pakgreen-600" />
                </label>
                <label className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-navy-800 cursor-pointer">
                  <span>SMS security login codes</span>
                  <input type="checkbox" checked={smsNotifs} onChange={(e) => setSmsNotifs(e.target.checked)} className="rounded text-pakgreen-600" />
                </label>
              </div>
            </div>
          )}

          {/* Language */}
          {activeTab === 'language' && (
            <div className="space-y-4 text-xs">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Select Display Language</h2>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-colors ${lang === 'en' ? 'border-pakgreen-600 bg-emerald-50 dark:bg-emerald-950/60 font-bold text-pakgreen-700 dark:text-emerald-400' : 'border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300'}`}
                >
                  <p className="text-sm font-bold">English (LTR)</p>
                  <p className="text-[11px] text-gray-500 mt-1">Default international layout</p>
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ur')}
                  className={`p-5 rounded-2xl border text-right cursor-pointer transition-colors ${lang === 'ur' ? 'border-pakgreen-600 bg-emerald-50 dark:bg-emerald-950/60 font-bold text-pakgreen-700 dark:text-emerald-400' : 'border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300'}`}
                >
                  <p className="text-base font-bold font-urdu">اردو (RTL)</p>
                  <p className="text-[11px] text-gray-500 mt-1 font-urdu">مکمل دائیں سے بائیں الائنمنٹ</p>
                </button>
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeTab === 'appearance' && (
            <div className="space-y-4 text-xs">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2">Color Appearance Theme</h2>
              <div className="grid grid-cols-3 gap-3">
                {['light', 'dark', 'system'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTheme(m)}
                    className={`p-4 rounded-2xl border capitalize font-bold text-xs cursor-pointer transition-colors ${theme === m ? 'border-pakgreen-600 bg-emerald-50 dark:bg-emerald-950/60 text-pakgreen-700 dark:text-emerald-400' : 'border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300'}`}
                  >
                    {m} Mode
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
