import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="bg-white dark:bg-navy-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-navy-800 animate-pulse">
      <div className="h-44 bg-gray-200 dark:bg-navy-800 w-full"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 dark:bg-navy-800 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 dark:bg-navy-800 rounded w-1/2"></div>
        <div className="pt-2 flex justify-between">
          <div className="h-3 bg-gray-200 dark:bg-navy-800 rounded w-1/4"></div>
          <div className="h-3 bg-gray-200 dark:bg-navy-800 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};
