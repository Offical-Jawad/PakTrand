import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapLocationDot, faCity, faBuilding, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';

export default function PakistanSVGMap({ selectedProvinceSlug, onSelectProvince }) {
  const { lang, isRTL } = useLanguage();
  const [hoveredRegion, setHoveredRegion] = useState(null);

  // SVG representation of Pakistan's 7 administrative regions
  // Styled as modern polygon/path shapes approximating geographical layout
  const regions = [
    {
      slug: 'punjab',
      code: 'PB',
      nameEn: 'Punjab',
      nameUr: 'پنجاب',
      capital: 'Lahore',
      cities: '36+ Cities',
      color: '#059669',
      fill: 'rgba(5, 150, 105, 0.25)',
      activeFill: 'rgba(5, 150, 105, 0.75)',
      path: 'M 280 150 L 360 170 L 390 230 L 340 310 L 290 320 L 250 260 L 260 180 Z',
      labelX: 310,
      labelY: 230
    },
    {
      slug: 'sindh',
      code: 'SD',
      nameEn: 'Sindh',
      nameUr: 'سندھ',
      capital: 'Karachi',
      cities: '29+ Cities',
      color: '#3b82f6',
      fill: 'rgba(59, 130, 246, 0.25)',
      activeFill: 'rgba(59, 130, 246, 0.75)',
      path: 'M 250 260 L 290 320 L 270 410 L 220 420 L 190 340 L 220 280 Z',
      labelX: 240,
      labelY: 350
    },
    {
      slug: 'kpk',
      code: 'KP',
      nameEn: 'Khyber Pakhtunkhwa',
      nameUr: 'خیبر پختونخوا',
      capital: 'Peshawar',
      cities: '25+ Cities',
      color: '#10b981',
      fill: 'rgba(16, 185, 129, 0.25)',
      activeFill: 'rgba(16, 185, 129, 0.75)',
      path: 'M 220 100 L 270 90 L 280 150 L 240 190 L 200 170 L 205 130 Z',
      labelX: 235,
      labelY: 140
    },
    {
      slug: 'balochistan',
      code: 'BA',
      nameEn: 'Balochistan',
      nameUr: 'بلوچستان',
      capital: 'Quetta',
      cities: '30+ Cities',
      color: '#f59e0b',
      fill: 'rgba(245, 158, 11, 0.25)',
      activeFill: 'rgba(245, 158, 11, 0.75)',
      path: 'M 140 210 L 220 190 L 250 260 L 220 280 L 190 340 L 110 330 L 90 280 L 110 230 Z',
      labelX: 165,
      labelY: 270
    },
    {
      slug: 'islamabad',
      code: 'ICT',
      nameEn: 'Islamabad Capital Territory',
      nameUr: 'اسلام آباد',
      capital: 'Islamabad',
      cities: 'Capital',
      color: '#8b5cf6',
      fill: 'rgba(139, 92, 246, 0.35)',
      activeFill: 'rgba(139, 92, 246, 0.85)',
      path: 'M 278 138 L 292 138 L 292 152 L 278 152 Z',
      labelX: 295,
      labelY: 145
    },
    {
      slug: 'ajk',
      code: 'AJK',
      nameEn: 'Azad Jammu & Kashmir',
      nameUr: 'آزاد کشمیر',
      capital: 'Muzaffarabad',
      cities: '10+ Cities',
      color: '#06b6d4',
      fill: 'rgba(6, 182, 212, 0.25)',
      activeFill: 'rgba(6, 182, 212, 0.75)',
      path: 'M 292 110 L 330 115 L 325 155 L 290 145 Z',
      labelX: 310,
      labelY: 130
    },
    {
      slug: 'gb',
      code: 'GB',
      nameEn: 'Gilgit-Baltistan',
      nameUr: 'گلگت بلتستان',
      capital: 'Gilgit',
      cities: '8+ Cities',
      color: '#0284c7',
      fill: 'rgba(2, 132, 199, 0.25)',
      activeFill: 'rgba(2, 132, 199, 0.75)',
      path: 'M 270 50 L 350 45 L 380 90 L 330 115 L 290 100 L 270 90 Z',
      labelX: 325,
      labelY: 75
    }
  ];

  const activeRegion = hoveredRegion || regions.find(r => r.slug === selectedProvinceSlug);

  return (
    <div className="relative bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-gray-100 dark:border-navy-800 shadow-xl overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Info Panel */}
        <div className="lg:w-1/2 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
            <FontAwesomeIcon icon={faMapLocationDot} />
            <span>{lang === 'ur' ? 'انٹرایکٹو نقشہ پاکستان' : 'Interactive Map of Pakistan'}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
            {lang === 'ur' ? 'صوبے پر کلک کر کے شہر فلٹر کریں' : 'Click Any Province to Explore Cities'}
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {lang === 'ur'
              ? 'پاکستان کے 7 انتظامی خطوں اور 50+ شہروں میں پھیلا ہوا سب سے بڑا ڈسکوری نیٹ ورک۔ نقشے پر ہوور کریں یا اپنے مطلوبہ خطے کا انتخاب کریں۔'
              : "Pakistan's most extensive local discovery network across all 7 provinces, divisions, and 50+ vibrant cities. Hover over any region on the vector map to filter listings below."}
          </p>

          {/* Region details card */}
          {activeRegion ? (
            <motion.div
              key={activeRegion.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-gray-50 dark:bg-navy-800/80 border border-gray-200/80 dark:border-navy-700 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: activeRegion.color }}
                  />
                  <h4 className="font-extrabold text-base text-gray-900 dark:text-white">
                    {lang === 'ur' ? activeRegion.nameUr : activeRegion.nameEn}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-200 dark:bg-navy-700 text-gray-700 dark:text-gray-300">
                    {activeRegion.code}
                  </span>
                </div>
                <button
                  onClick={() => onSelectProvince(activeRegion.slug)}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>{lang === 'ur' ? 'شہر دکھائیں' : 'Filter Below'}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-[10px] rtl:rotate-180" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400 pt-1 border-t border-gray-200/60 dark:border-navy-700">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">
                    {lang === 'ur' ? 'دارالحکومت' : 'Capital'}
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {activeRegion.capital}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block">
                    {lang === 'ur' ? 'شہروں کی تعداد' : 'Major Cities'}
                  </span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {activeRegion.cities}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-navy-800/50 border border-dashed border-gray-200 dark:border-navy-700 text-xs text-gray-400">
              {lang === 'ur' ? 'نقشے پر کسی بھی صوبے پر ماؤس لائیں...' : 'Hover over any province on the map to view details...'}
            </div>
          )}

          {/* Quick Region Selector Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            <button
              onClick={() => onSelectProvince('all')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                selectedProvinceSlug === 'all'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {lang === 'ur' ? 'تمام پاکستان (All)' : 'All Pakistan'}
            </button>
            {regions.map(r => (
              <button
                key={r.slug}
                onClick={() => onSelectProvince(r.slug)}
                onMouseEnter={() => setHoveredRegion(r)}
                onMouseLeave={() => setHoveredRegion(null)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  selectedProvinceSlug === r.slug
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-navy-700'
                }`}
              >
                {lang === 'ur' ? r.nameUr : r.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Right SVG Map Visualization */}
        <div className="lg:w-1/2 w-full flex items-center justify-center p-2">
          <div className="relative w-full max-w-[420px] aspect-[450/460]">
            <svg
              viewBox="60 30 350 420"
              className="w-full h-full filter drop-shadow-md select-none"
            >
              {/* Regional Paths */}
              {regions.map(reg => {
                const isSelected = selectedProvinceSlug === reg.slug;
                const isHovered = hoveredRegion?.slug === reg.slug;

                return (
                  <g
                    key={reg.slug}
                    onClick={() => onSelectProvince(reg.slug)}
                    onMouseEnter={() => setHoveredRegion(reg)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className="cursor-pointer transition-all"
                  >
                    <motion.path
                      d={reg.path}
                      fill={isSelected || isHovered ? reg.activeFill : reg.fill}
                      stroke={reg.color}
                      strokeWidth={isSelected || isHovered ? 2.5 : 1.5}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    />
                    {/* Region Label Badge */}
                    <text
                      x={reg.labelX}
                      y={reg.labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`text-[11px] font-bold pointer-events-none transition-colors ${
                        isSelected || isHovered ? 'fill-gray-900 dark:fill-white font-extrabold' : 'fill-gray-600 dark:fill-gray-300'
                      }`}
                    >
                      {reg.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
