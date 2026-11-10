import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faStar, faXmark, faArrowRight, faMapLocationDot } from '@fortawesome/free-solid-svg-icons';

export const MapView = ({ listings = [], type = "business" }) => {
  const [selectedItem, setSelectedItem] = useState(listings[0] || null);

  // Mock geo-pins coordinates mapped to stylized interactive SVG map of Pakistan
  const pins = listings.slice(0, 8).map((item, index) => {
    // Generate scattered points inside Pakistan viewport (e.g. Lahore, Karachi, Islamabad positions)
    const positions = [
      { x: 65, y: 40, city: "Islamabad" },
      { x: 72, y: 48, city: "Lahore" },
      { x: 30, y: 78, city: "Karachi" },
      { x: 64, y: 44, city: "Rawalpindi" },
      { x: 68, y: 45, city: "Gujranwala" },
      { x: 58, y: 52, city: "Faisalabad" },
      { x: 50, y: 60, city: "Multan" },
      { x: 52, y: 35, city: "Peshawar" }
    ];
    const pos = positions[index % positions.length];
    return { ...item, posX: pos.x, posY: pos.y, cityName: pos.city };
  });

  return (
    <div className="relative w-full h-[550px] bg-slate-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-navy-800 shadow-xl">
      {/* Map Background Grids & Stylized Topography */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      
      {/* Pakistan Schematic Contour Hint */}
      <svg className="absolute inset-0 w-full h-full opacity-15 stroke-emerald-500 fill-emerald-950/20" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 45 10 Q 55 15 65 30 T 75 50 T 45 85 T 25 80 T 20 60 T 35 30 Z" strokeWidth="0.5" />
      </svg>

      {/* Header controls overlay */}
      <div className="absolute top-4 left-4 z-20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-gray-100 dark:border-navy-800 flex items-center gap-3">
        <FontAwesomeIcon icon={faMapLocationDot} className="text-emerald-500 text-lg" />
        <div>
          <h4 className="text-xs font-bold text-gray-900 dark:text-white">Interactive Map Discovery</h4>
          <p className="text-[10px] text-gray-500">Displaying {listings.length} locations across Pakistan</p>
        </div>
      </div>

      {/* Markers */}
      {pins.map((pin) => {
        const isSelected = selectedItem && (selectedItem.id === pin.id);
        return (
          <div
            key={pin.id}
            style={{ left: `${pin.posX}%`, top: `${pin.posY}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer"
            onClick={() => setSelectedItem(pin)}
          >
            <motion.div
              whileHover={{ scale: 1.3 }}
              animate={{ scale: isSelected ? 1.3 : 1 }}
              className={`flex items-center justify-center p-2 rounded-full shadow-lg transition-colors ${isSelected ? 'bg-red-500 text-white ring-4 ring-red-400/40' : 'bg-emerald-600 hover:bg-emerald-500 text-white ring-2 ring-white/60'}`}
            >
              <FontAwesomeIcon icon={faLocationDot} className="text-sm" />
            </motion.div>
            <div className="mt-1 bg-navy-950/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap shadow">
              {pin.name || pin.title}
            </div>
          </div>
        );
      })}

      {/* Marker Popover Detail Card */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-6 right-6 rtl:right-auto rtl:left-6 z-30 w-80 max-w-[calc(100vw-3rem)] bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-navy-800 overflow-hidden"
          >
            <div className="relative h-32 w-full bg-gray-100">
              <img
                src={selectedItem.coverImage || selectedItem.image || selectedItem.cover_image || "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=500"}
                alt={selectedItem.name || selectedItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center text-xs hover:bg-black/80"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            <div className="p-4">
              <h4 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 mb-1">
                {selectedItem.name || selectedItem.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mb-2">
                <FontAwesomeIcon icon={faLocationDot} className="text-emerald-500 text-[10px]" />
                <span>{selectedItem.city}</span>
                {selectedItem.rating && (
                  <span className="flex items-center gap-0.5 ml-2 text-amber-500 font-semibold">
                    <FontAwesomeIcon icon={faStar} className="text-[10px]" />
                    <span>{selectedItem.rating}</span>
                  </span>
                )}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-navy-800">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {selectedItem.priceFormatted || (selectedItem.price ? `PKR ${Number(selectedItem.price).toLocaleString()}` : 'Verified')}
                </span>
                <Link
                  to={`/${type}/${selectedItem.slug || selectedItem.id}`}
                  className="py-1 px-3 rounded-lg bg-pakgreen-600 hover:bg-pakgreen-700 text-white text-xs font-semibold flex items-center gap-1"
                >
                  <span>Details</span>
                  <FontAwesomeIcon icon={faArrowRight} className="rtl:rotate-180 text-[10px]" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
