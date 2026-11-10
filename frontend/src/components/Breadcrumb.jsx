import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 py-3 overflow-x-auto whitespace-nowrap">
      <Link to="/" className="flex items-center gap-1 hover:text-pakgreen-600 dark:hover:text-pakgreen-400 transition-colors">
        <FontAwesomeIcon icon={faHouse} className="text-xs" />
        <span>Home</span>
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <FontAwesomeIcon icon={faChevronRight} className="text-[9px] text-gray-300 dark:text-gray-600 rtl:rotate-180" />
            {isLast || !item.path ? (
              <span className="font-semibold text-gray-800 dark:text-gray-200">{item.label}</span>
            ) : (
              <Link to={item.path} className="hover:text-pakgreen-600 dark:hover:text-pakgreen-400 transition-colors">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
