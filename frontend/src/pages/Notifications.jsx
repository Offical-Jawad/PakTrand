import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell,
  faCircleCheck,
  faTag,
  faBriefcase,
  faMoneyBillWave,
  faMessage,
  faCheck
} from '@fortawesome/free-solid-svg-icons';
import { Breadcrumb } from '../components/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';

export const Notifications = () => {
  const { lang } = useLanguage();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title_en: "New Verification Status",
      title_ur: "کاروبار کی تصدیق کی کیفیت",
      message_en: "ABC Electronics verification request has been queued for document review.",
      message_ur: "اے بی سی الیکٹرانکس کی تصدیقی درخواست دستاویزات کے جائزے کے مرحلے میں ہے۔",
      type: "verification",
      time_en: "10 mins ago",
      time_ur: "10 منٹ پہلے",
      isRead: false,
      link: "/business-dashboard"
    },
    {
      id: 2,
      title_en: "Special Charcoal BBQ Deal Live!",
      title_ur: "خصوصی باربی کیو ڈیل شروع ہو گئی!",
      message_en: "City Bites announced 30% off on their signature Charcoal Platter in Islamabad.",
      message_ur: "سٹی بائٹس نے اسلام آباد میں اپنے چارکول پلیٹر پر 30 فیصد رعایت کا اعلان کیا ہے۔",
      type: "deal",
      time_en: "2 hours ago",
      time_ur: "2 گھنٹے پہلے",
      isRead: false,
      link: "/deals"
    },
    {
      id: 3,
      title_en: "New Inquiry Received",
      title_ur: "نئی گاہک انکوائری موصول ہوئی",
      message_en: "Muhammad Hamza sent an inquiry regarding your Solar Inverter listing.",
      message_ur: "محمد حمزہ نے آپ کے سولر انورٹر کے بارے میں رابطہ کیا ہے۔",
      type: "message",
      time_en: "1 day ago",
      time_ur: "1 دن پہلے",
      isRead: true,
      link: "/messages"
    },
    {
      id: 4,
      title_en: "Welcome to PakTrend",
      title_ur: "پاک ٹرینڈ میں خوش آمدید",
      message_en: "Your profile is active. Discover top trending businesses across Pakistan now.",
      message_ur: "آپ کا اکاؤنٹ فعال ہے۔ اب پورے پاکستان کے بہترین کاروباری ادارے تلاش کریں۔",
      type: "system",
      time_en: "2 days ago",
      time_ur: "2 دن پہلے",
      isRead: true,
      link: "/"
    }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'deal': return <FontAwesomeIcon icon={faTag} className="text-amber-500" />;
      case 'message': return <FontAwesomeIcon icon={faMessage} className="text-blue-500" />;
      case 'verification': return <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500" />;
      default: return <FontAwesomeIcon icon={faBell} className="text-pakgreen-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Breadcrumb items={[{ label: lang === 'ur' ? "اطلاعات" : "Notifications" }]} />

      <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-navy-800">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <FontAwesomeIcon icon={faBell} className="text-pakgreen-600" />
            <span>{lang === 'ur' ? "سرگرمی کی اطلاعات" : "Activity Notifications"}</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {lang === 'ur' ? "گاہکوں کی انکوائریز، ڈیل الرٹس اور اکاؤنٹ کی تمام تازہ ترین معلومات سے باخبر رہیں" : "Stay updated with customer inquiries, deal alerts, and account changes"}
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 cursor-pointer"
        >
          <FontAwesomeIcon icon={faCheck} />
          <span>{lang === 'ur' ? "تمام پڑھ لیں" : "Mark all as read"}</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <Link
            key={n.id}
            to={n.link}
            className={`block p-4 sm:p-5 rounded-2xl border transition-all ${n.isRead ? 'bg-white dark:bg-navy-900 border-gray-100 dark:border-navy-800' : 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50 shadow-sm'}`}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-800 flex items-center justify-center text-base shadow-sm shrink-0 border border-gray-100 dark:border-navy-700">
                {getIcon(n.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white">{lang === 'ur' ? n.title_ur : n.title_en}</h3>
                  <span className="text-[11px] text-gray-400">{lang === 'ur' ? n.time_ur : n.time_en}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{lang === 'ur' ? n.message_ur : n.message_en}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
