import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark, faQrcode, faShareNodes, faDownload, faPhone, faGlobe,
  faLocationDot, faCircleCheck, faBuilding
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function DigitalCardModal({ isOpen, onClose, business }) {
  const { language } = useLanguage();
  const { showToast } = useToast();
  const cardRef = useRef(null);

  if (!business) return null;

  const currentUrl = `${window.location.origin}/business/${business.slug || business.id}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${business.name} - PakTrend Verified Business`,
          text: `Check out ${business.name} on PakTrend Pakistan:`,
          url: currentUrl
        });
      } catch (err) {
        console.warn('Share cancelled', err);
      }
    } else {
      navigator.clipboard.writeText(currentUrl);
      showToast(
        language === 'ur' ? 'کارڈ کا لنک کاپی کر لیا گیا!' : 'Digital card link copied to clipboard!',
        'success'
      );
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-700 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-navy-950 text-white flex items-center justify-between border-b border-navy-800">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faQrcode} className="text-emerald-400" />
                <h3 className="font-bold text-sm">
                  {language === 'ur' ? 'ڈیجیٹل بزنس کارڈ اور کیو آر کوڈ' : 'Digital Business Card & QR'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {/* Business Card Preview */}
            <div className="p-6 space-y-6">
              <div
                ref={cardRef}
                className="bg-gradient-to-br from-emerald-950 via-navy-900 to-navy-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/30 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Card Top */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={business.logo_url || "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=100"}
                      alt={business.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500 shadow-md bg-white"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-black text-base text-white line-clamp-1">{business.name}</h4>
                        {business.is_verified && (
                          <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-400 text-xs" />
                        )}
                      </div>
                      <span className="text-[11px] text-emerald-300 font-semibold block">
                        {business.category?.name || 'Verified Business'}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                    PAKTREND
                  </span>
                </div>

                {/* QR Code Center */}
                <div className="bg-white p-3 rounded-2xl w-36 h-36 mx-auto my-4 shadow-inner flex items-center justify-center">
                  <img src={qrUrl} alt="Business QR Code" className="w-full h-full object-contain" />
                </div>
                <p className="text-[10px] text-center text-gray-400">
                  {language === 'ur' ? 'پروفائل اور واٹس ایپ رابطے کے لیے اسکین کریں' : 'Scan to view profile & chat on WhatsApp'}
                </p>

                {/* Card Bottom Details */}
                <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5 text-xs text-gray-300">
                  {business.phone && (
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faPhone} className="text-emerald-400 text-[10px]" />
                      <span dir="ltr">{business.phone}</span>
                    </div>
                  )}
                  {business.city && (
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faLocationDot} className="text-emerald-400 text-[10px]" />
                      <span>{business.area ? `${business.area}, ` : ''}{business.city}, Pakistan</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleShare}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
                >
                  <FontAwesomeIcon icon={faShareNodes} />
                  <span>{language === 'ur' ? 'شیئر کریں' : 'Share Card'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-5 py-3 bg-gray-100 dark:bg-navy-800 hover:bg-gray-200 dark:hover:bg-navy-700 text-gray-800 dark:text-gray-200 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-gray-200 dark:border-navy-700"
                >
                  <FontAwesomeIcon icon={faDownload} />
                  <span>{language === 'ur' ? 'پرنٹ / محفوظ کریں' : 'Print / Save'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
