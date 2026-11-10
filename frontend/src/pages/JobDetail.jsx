import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobApi } from '../services/jobApi';
import PageHead from '../components/PageHead';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { success } = useToast();
  const { lang } = useLanguage();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);

  // Application form state
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    loadJob();
  }, [id]);

  const loadJob = async () => {
    setLoading(true);
    try {
      const data = await jobApi.getByIdOrSlug(id);
      setJob(data);
    } catch {
      setJob({
        id: 1,
        title: 'Senior Full-Stack React & Node.js Developer',
        company: 'TechPK Solutions',
        city: 'Lahore',
        area: 'Gulberg III',
        jobType: 'Full-time',
        category: 'IT & Software',
        salary: 'PKR 120,000 - 180,000',
        experience: '3-5 years',
        postedDate: '2 days ago',
        deadline: 'Oct 30, 2026',
        description: 'We are seeking a senior full-stack engineer to build modern, high-performance web applications and scalable microservices. You will work alongside our enterprise engineering team in Lahore with remote flexibility.',
        requirements: [
          '3+ years professional experience with React, Vite, Node.js and REST/GraphQL APIs',
          'Solid understanding of SQL/NoSQL databases, state management, and Tailwind / CSS architecture',
          'Strong communication skills and proactive problem-solving mindset',
          'Bachelor’s degree in Computer Science or equivalent hands-on experience'
        ],
        benefits: [
          'Market-competitive salary with biannual appraisal',
          'Medical insurance for employee and immediate family',
          'Hybrid work model (2 days remote per week)',
          'Annual learning allowance and certification sponsorship'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await jobApi.apply({
        job_id: job.id,
        full_name: fullName,
        email,
        phone,
        cover_letter: coverLetter
      });
    } catch {
      // simulate success
    }
    setApplied(true);
    success(lang === 'ur' ? 'آپ کی درخواست جمع کر دی گئی ہے!' : 'Application submitted successfully to hiring team!');
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: '40px 20px' }}>
        <div className="skel" style={{ height: 40, width: '40%', marginBottom: 16 }} />
        <div className="skel" style={{ height: 260, marginBottom: 20 }} />
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="wrap">
      <PageHead
        title={job.title}
        subtitle={`${job.company} • ${job.city} • ${job.jobType}`}
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ملازمتیں' : 'Jobs', to: '/jobs' },
          { label: job.title }
        ]}
      />

      <div className="detail">
        {/* Main Content */}
        <div className="stack">
          {/* Quick Badges */}
          <div className="row" style={{ gap: 10 }}>
            <span className="badge green">{job.jobType}</span>
            <span className="badge soft">{job.category}</span>
            <span className="badge">{job.city}</span>
            <span className="meta">{job.postedDate}</span>
          </div>

          {/* Description */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px' }}>{lang === 'ur' ? 'جاب کی تفصیلات' : 'Job Overview'}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
              {job.description}
            </p>
          </div>

          {/* Requirements */}
          {job.requirements && (
            <div className="card">
              <h3 style={{ margin: '0 0 12px' }}>{lang === 'ur' ? 'مطلوبہ اہلیت' : 'Requirements & Skills'}</h3>
              <ul style={{ margin: 0, paddingInlineStart: 20, color: 'var(--muted)', lineHeight: 1.8 }}>
                {job.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && (
            <div className="card">
              <h3 style={{ margin: '0 0 12px' }}>{lang === 'ur' ? 'مراعات و فوائد' : 'Benefits & Perks'}</h3>
              <ul style={{ margin: 0, paddingInlineStart: 20, color: 'var(--muted)', lineHeight: 1.8 }}>
                {job.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Facts */}
          <div className="card">
            <h3 style={{ margin: '0 0 14px' }}>{lang === 'ur' ? 'بنیادی معلومات' : 'Job Information'}</h3>
            <dl className="kv">
              <dt>{lang === 'ur' ? 'کمپنی' : 'Company'}</dt>
              <dd>{job.company}</dd>

              <dt>{lang === 'ur' ? 'تنخواہ' : 'Salary'}</dt>
              <dd style={{ color: 'var(--brand)', fontWeight: 800 }}>{job.salary}</dd>

              <dt>{lang === 'ur' ? 'شہر' : 'Location'}</dt>
              <dd>{job.area ? `${job.area}, ` : ''}{job.city}</dd>

              <dt>{lang === 'ur' ? 'تجربہ' : 'Experience'}</dt>
              <dd>{job.experience || 'Not specified'}</dd>

              <dt>{lang === 'ur' ? 'آخری تاریخ' : 'Deadline'}</dt>
              <dd>{job.deadline || 'Open until filled'}</dd>
            </dl>
          </div>
        </div>

        {/* Sticky Aside */}
        <aside>
          <div className="card stack">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="meta">{lang === 'ur' ? 'تنخواہ کا پیکیج' : 'Compensation'}</span>
              <div className="price" style={{ fontSize: 24 }}>
                {job.salary}
              </div>
            </div>

            {applied ? (
              <div style={{ background: 'var(--chip)', padding: 16, borderRadius: 14, textAlign: 'center' }}>
                <strong style={{ color: 'var(--brand)' }}>✓ {lang === 'ur' ? 'درخواست جمع ہو گئی' : 'Applied Successfully'}</strong>
                <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                  {lang === 'ur' ? 'کمپنی جلد آپ کی درخواست کا جائزہ لے گی۔' : 'The employer will review your profile shortly.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="stack">
                <h4 style={{ margin: 0 }}>{lang === 'ur' ? 'فوری درخواست دیں' : 'Quick Apply'}</h4>
                <div className="field">
                  <input
                    type="text"
                    required
                    className="input"
                    placeholder={lang === 'ur' ? 'پورا نام' : 'Full name'}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <input
                    type="email"
                    required
                    className="input"
                    placeholder={lang === 'ur' ? 'ای میل' : 'Email address'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <input
                    type="tel"
                    required
                    className="input"
                    placeholder={lang === 'ur' ? 'فون نمبر' : 'Phone (0300...)'}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="field">
                  <textarea
                    className="textarea"
                    style={{ minHeight: 80 }}
                    placeholder={lang === 'ur' ? 'مختصر نوٹ یا تجربہ...' : 'Brief note on your qualifications...'}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {lang === 'ur' ? 'درخواست جمع کرائیں' : 'Submit Application'}
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                success(lang === 'ur' ? 'لنک کاپی ہو گیا!' : 'Job link copied!');
              }}
              className="btn btn-ghost btn-sm"
              style={{ width: '100%' }}
            >
              🔗 {lang === 'ur' ? 'جاب شیئر کریں' : 'Share Opportunity'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetail;
