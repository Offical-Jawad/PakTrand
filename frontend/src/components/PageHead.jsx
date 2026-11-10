import React from 'react';
import { Link } from 'react-router-dom';

export const PageHead = ({ title, subtitle, crumbs = [] }) => {
  return (
    <div className="page-head">
      {crumbs && crumbs.length > 0 && (
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true" style={{ opacity: 0.5 }}>/</span>}
                {isLast || !crumb.to ? (
                  <span aria-current="page">{crumb.label}</span>
                ) : (
                  <Link to={crumb.to}>{crumb.label}</Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      )}

      {title && <h1>{title}</h1>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default PageHead;
