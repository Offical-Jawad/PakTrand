import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const JobCard = ({ job }) => {
  const { lang } = useLanguage();
  if (!job) return null;

  const slug = job.slug || job.id;
  const logo = job.logo || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100';

  return (
    <article className="card listing hover">
      <div className="media" style={{ backgroundImage: `url(${logo})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundColor: 'var(--chip)' }}>
        <span className="badge green">{job.jobType || 'Full-time'}</span>
      </div>

      <div className="body">
        <div className="meta">
          <strong>{job.company}</strong> • {job.city || 'Pakistan'}
        </div>

        <h3>
          <Link to={`/job/${slug}`}>{job.title}</Link>
        </h3>

        <div className="meta">
          {job.experience ? `${job.experience} exp • ` : ''}{job.postedDate || 'Recently posted'}
        </div>

        <div className="price" style={{ fontSize: 18 }}>
          {job.salary || 'Market Competitive'}
        </div>

        <div className="actions">
          <Link to={`/job/${slug}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
            {lang === 'ur' ? 'ابھی اپلائی کریں' : 'Apply Now'}
          </Link>
          <Link to={`/job/${slug}`} className="btn btn-ghost btn-sm">
            {lang === 'ur' ? 'تفصیلات' : 'Details'}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default JobCard;
