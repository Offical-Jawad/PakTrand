import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfStroke } from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarRegular } from '@fortawesome/free-regular-svg-icons';

export const RatingStars = ({ rating = 5, size = 'sm', showNumber = true, reviewCount = null }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<FontAwesomeIcon key={i} icon={faStar} className="text-amber-400" />);
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push(<FontAwesomeIcon key={i} icon={faStarHalfStroke} className="text-amber-400" />);
    } else {
      stars.push(<FontAwesomeIcon key={i} icon={faStarRegular} className="text-gray-300 dark:text-gray-600" />);
    }
  }

  const sizeClass = size === 'lg' ? 'text-lg gap-1' : size === 'xs' ? 'text-xs gap-0.5' : 'text-sm gap-1';

  return (
    <div className={`inline-flex items-center ${sizeClass}`}>
      <div className="flex items-center gap-0.5">{stars}</div>
      {showNumber && (
        <span className="font-semibold text-gray-700 dark:text-gray-200 ml-1.5 rtl:mr-1.5 rtl:ml-0 text-xs">
          {Number(rating).toFixed(1)}
        </span>
      )}
      {reviewCount !== null && (
        <span className="text-gray-400 dark:text-gray-500 text-xs ml-1 rtl:mr-1 rtl:ml-0">
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

export const VerifiedBadge = ({ size = 'sm', label = true }) => {
  return (
    <span className={`inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/40 ${size === 'xs' ? 'text-[11px]' : 'text-xs'}`}>
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      {label && <span>Verified</span>}
    </span>
  );
};
