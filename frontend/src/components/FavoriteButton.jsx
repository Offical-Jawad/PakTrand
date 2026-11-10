import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { faShareNodes, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useToast } from '../context/ToastContext';

export const FavoriteButton = ({ item, className = "" }) => {
  const [isFav, setIsFav] = useState(false);
  const { success } = useToast();

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFav(!isFav);
    success(!isFav ? 'Added to favorites!' : 'Removed from favorites!');
  };

  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.15 }}
      onClick={handleToggle}
      className={`w-9 h-9 rounded-full flex items-center justify-center bg-white/90 dark:bg-navy-900/90 backdrop-blur shadow-md hover:bg-white dark:hover:bg-navy-800 transition-colors ${className}`}
      aria-label="Save to favorites"
    >
      <motion.div
        animate={{ scale: isFav ? [1, 1.4, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <FontAwesomeIcon
          icon={isFav ? faHeart : faHeartRegular}
          className={isFav ? 'text-red-500 text-base' : 'text-gray-400 hover:text-red-400 text-base'}
        />
      </motion.div>
    </motion.button>
  );
};

export const ShareButton = ({ title, url, className = "" }) => {
  const [copied, setCopied] = useState(false);
  const { info } = useToast();

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = url || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: title || 'PakTrend Listing', url: shareUrl });
        return;
      } catch (err) {
        // Fallback to copy clipboard if canceled or unsupported
      }
    }

    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    info('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.1 }}
      onClick={handleShare}
      className={`w-9 h-9 rounded-full flex items-center justify-center bg-white/90 dark:bg-navy-900/90 backdrop-blur shadow-md hover:bg-white dark:hover:bg-navy-800 transition-colors ${className}`}
      aria-label="Share listing"
    >
      <FontAwesomeIcon
        icon={copied ? faCheck : faShareNodes}
        className={copied ? 'text-emerald-500 text-sm' : 'text-gray-600 dark:text-gray-300 text-sm'}
      />
    </motion.button>
  );
};
