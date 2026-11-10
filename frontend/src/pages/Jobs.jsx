import React, { useState } from 'react';
import { JobCard } from '../components/JobCard';
import PageHead from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';

const JOB_CATEGORIES = [
  { id: 'all', en: 'All Jobs', ur: 'تمام' },
  { id: 'it', en: 'IT & Software', ur: 'آئی ٹی و سافٹ ویئر' },
  { id: 'engineering', en: 'Engineering', ur: 'انجینئرنگ' },
  { id: 'healthcare', en: 'Healthcare', ur: 'طبی و صحت' },
  { id: 'sales', en: 'Sales & Marketing', ur: 'مارکیٹنگ و سیلز' },
  { id: 'education', en: 'Education', ur: 'تعلیم و تدریس' },
  { id: 'remote', en: 'Remote / Freelance', ur: 'ریموٹ' }
];

const SAMPLE_JOBS = [
  { id: 1, title: 'Senior React / Full-Stack Engineer', company: 'TechPK Solutions', city: 'Lahore', salary: 'PKR 120,000 - 180,000', jobType: 'Full-time', category: 'it', postedDate: '2 days ago', experience: '3+ yrs', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100' },
  { id: 2, title: 'Laravel & Node.js Backend Dev', company: 'WebBridge Pvt Ltd', city: 'Remote', salary: 'PKR 90,000 - 140,000', jobType: 'Remote', category: 'it', postedDate: '1 day ago', experience: '2+ yrs', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100' },
  { id: 3, title: 'Solar Project Electrical Engineer', company: 'Pak Power Energy', city: 'Islamabad', salary: 'PKR 80,000 - 120,000', jobType: 'Full-time', category: 'engineering', postedDate: '3 days ago', experience: '2-4 yrs', logo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=100' },
  { id: 4, title: 'Medical Officer / General Physician', company: 'Shifa Health Clinic', city: 'Rawalpindi', salary: 'PKR 130,000 - 190,000', jobType: 'Full-time', category: 'healthcare', postedDate: 'Today', experience: 'MBBS', logo: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=100' },
  { id: 5, title: 'Regional Corporate Sales Lead', company: 'M&M Distribution Corp', city: 'Karachi', salary: 'PKR 75,000 + Comm', jobType: 'Full-time', category: 'sales', postedDate: 'Today', experience: '2+ yrs', logo: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=100' },
  { id: 6, title: 'Senior UI/UX & Brand Designer', company: 'Pixel Studio Pakistan', city: 'Lahore', salary: 'PKR 85,000 - 130,000', jobType: 'Full-time', category: 'it', postedDate: '2 days ago', experience: '3+ yrs', logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100' }
];

export const Jobs = () => {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [jobType, setJobType] = useState('all');

  const filtered = SAMPLE_JOBS.filter((j) => {
    const matchCat = activeCategory === 'all' || j.category === activeCategory;
    const matchCity = selectedCity === 'all' || j.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchType = jobType === 'all' || j.jobType.toLowerCase() === jobType.toLowerCase();
    const matchQ =
      !searchQ ||
      j.title.toLowerCase().includes(searchQ.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQ.toLowerCase());
    return matchCat && matchCity && matchType && matchQ;
  });

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Remote'];

  return (
    <div className="wrap">
      <PageHead
        title={lang === 'ur' ? 'پاکستان میں ملازمتیں' : 'Jobs & Careers in Pakistan'}
        subtitle={
          lang === 'ur'
            ? 'آئی ٹی، انجینئرنگ، صحت، سیلز اور ریموٹ جابز کے تصدیق شدہ اشتہارات'
            : 'Explore verified corporate, software, engineering, and remote career opportunities across Pakistan.'
        }
        crumbs={[
          { label: lang === 'ur' ? 'ہوم' : 'Home', to: '/' },
          { label: lang === 'ur' ? 'ملازمتیں' : 'Jobs' }
        ]}
      />

      <div className="listing-layout">
        {/* Filters */}
        <aside className="filters">
          <div className="card" style={{ padding: 18 }}>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="j-search">{lang === 'ur' ? 'جاب یا کمپنی تلاش کریں' : 'Search Jobs'}</label>
              <input
                id="j-search"
                type="text"
                className="input"
                placeholder={lang === 'ur' ? 'ٹائٹل یا کمپنی...' : 'Title or company...'}
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <h4>{lang === 'ur' ? 'شعبہ' : 'Field / Category'}</h4>
              <div className="chip-row">
                {JOB_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={activeCategory === c.id}
                    onClick={() => setActiveCategory(c.id)}
                  >
                    {lang === 'ur' ? c.ur : c.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'شہر' : 'City / Mode'}</h4>
              <div className="chip-row">
                {cities.map((ct) => (
                  <button
                    key={ct}
                    type="button"
                    className="chip"
                    aria-pressed={selectedCity.toLowerCase() === ct.toLowerCase()}
                    onClick={() => setSelectedCity(ct)}
                  >
                    {ct === 'all' ? (lang === 'ur' ? 'تمام' : 'All') : ct}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group" style={{ marginTop: 14 }}>
              <h4>{lang === 'ur' ? 'ملازمت کی قسم' : 'Job Type'}</h4>
              <div className="chip-row">
                {['all', 'Full-time', 'Remote', 'Freelance'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="chip"
                    aria-pressed={jobType === t}
                    onClick={() => setJobType(t)}
                  >
                    {t === 'all' ? (lang === 'ur' ? 'تمام اقسام' : 'All Types') : t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveCategory('all');
                  setSelectedCity('all');
                  setJobType('all');
                }}
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
              >
                {lang === 'ur' ? 'ری سیٹ فلٹرز' : 'Reset Filters'}
              </button>
            </div>
          </div>
        </aside>

        {/* Results */}
        <section style={{ padding: 0 }}>
          <div className="results-bar">
            <div>
              <strong>{filtered.length}</strong> {lang === 'ur' ? 'اسامیاں دستیاب' : 'job openings found'}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>{lang === 'ur' ? 'کوئی جاب نہیں ملی' : 'No jobs found'}</h3>
              <p style={{ margin: '6px 0 16px', color: 'var(--muted)' }}>
                {lang === 'ur' ? 'اپنے فلٹرز تبدیل کر کے کوشش کریں۔' : 'Try searching another role or location.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQ('');
                  setActiveCategory('all');
                  setSelectedCity('all');
                  setJobType('all');
                }}
                className="btn btn-primary btn-sm"
              >
                {lang === 'ur' ? 'تمام جابز دیکھیں' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid c3">
              {filtered.map((j) => (
                <JobCard key={j.id} job={j} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Jobs;
