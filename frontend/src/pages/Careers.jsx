import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBriefcase, faLocationDot, faClock, faMoneyBillWave, faArrowRight,
  faPaperPlane, faLaptopCode, faHeart
} from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { PageHead } from '../components/PageHead';

export const Careers = () => {
  const { language } = useLanguage();
  const { showToast } = useToast();

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Lahore',
    experience: '2-4 years',
    portfolio: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openPositions = [
    {
      id: 1,
      title_en: "Senior Full-Stack Engineer (React + FastAPI)",
      title_ur: "سینئر فل اسٹیک انجینئر (ری ایکٹ + پائتھن)",
      department_en: "Engineering",
      department_ur: "انجینئرنگ",
      location_en: "Remote / Lahore",
      location_ur: "ریموٹ / لاہور",
      type_en: "Full-Time",
      type_ur: "فل ٹائم",
      salary_pkr: "Rs. 250,000 - 400,000 / mo",
      desc_en: "Architect scalable microservices, optimize PostgreSQL relational databases, and build fluid interactive React frontend interfaces with modern CSS systems.",
      desc_ur: "اسکیل ایبل مائیکرو سروسز، ری ایکٹ یوزر انٹرفیسز، اور فاسٹ اے پی آئی سسٹمز کی تیاری اور اصلاح۔"
    },
    {
      id: 2,
      title_en: "UI/UX Product Designer",
      title_ur: "پراڈکٹ ڈیزائنر (UI/UX)",
      department_en: "Product & Design",
      department_ur: "ڈیزائن",
      location_en: "Remote / Islamabad",
      location_ur: "ریموٹ / اسلام آباد",
      type_en: "Full-Time",
      type_ur: "فل ٹائم",
      salary_pkr: "Rs. 180,000 - 280,000 / mo",
      desc_en: "Design bilingual LTR/RTL experiences, create high-fidelity design systems for Pakistani consumers and merchants, and run usability interviews.",
      desc_ur: "اردو اور انگلش کے لیے پرکشش یوزر انٹرفیسز اور جدید ڈیزائن سسٹمز کی تیاری۔"
    },
    {
      id: 3,
      title_en: "Regional City Growth Lead (Gujranwala & Sialkot)",
      title_ur: "ریجنل سٹی گروتھ لیڈ (گوجرانوالہ و سیالکوٹ)",
      department_en: "Growth & Partnerships",
      department_ur: "توسیع و پارٹنرشپ",
      location_en: "Gujranwala, Punjab",
      location_ur: "گوجرانوالہ، پنجاب",
      type_en: "Full-Time",
      type_ur: "فل ٹائم",
      salary_pkr: "Rs. 120,000 - 180,000 + Comm",
      desc_en: "Drive merchant onboarding, verify local retailers, partner with trade associations and chamber of commerce in the industrial hub of Gujranwala.",
      desc_ur: "گوجرانوالہ اور سیالکوٹ کی مارکیٹوں میں تاجروں کی رجسٹریشن اور پارٹنرشپ کا قیام۔"
    },
    {
      id: 4,
      title_en: "Regional City Growth Lead (Karachi & Hyderabad)",
      title_ur: "ریجنل سٹی گروتھ لیڈ (کراچی و حیدرآباد)",
      department_en: "Growth & Partnerships",
      department_ur: "توسیع و پارٹنرشپ",
      location_en: "Karachi, Sindh",
      location_ur: "کراچی، سندھ",
      type_en: "Full-Time",
      type_ur: "فل ٹائم",
      salary_pkr: "Rs. 140,000 - 220,000 + Comm",
      desc_en: "Lead merchant engagement in Karachi's largest commercial districts (Saddar, Clifton, Tariq Road) and coordinate retail verifications.",
      desc_ur: "کراچی اور سندھ کے بڑے تجارتی مراکز میں کاروباری شمولیت اور فیلڈ تصدیق کی نگرانی۔"
    },
    {
      id: 5,
      title_en: "Customer Experience & Merchant Support Executive",
      title_ur: "کسٹمر سپورٹ و مرچنٹ کوآرڈینیٹر",
      department_en: "Operations",
      department_ur: "آپریشنز",
      location_en: "Lahore / Hybrid",
      location_ur: "لاہور / ہائبرڈ",
      type_en: "Full-Time",
      type_ur: "فل ٹائم",
      salary_pkr: "Rs. 80,000 - 120,000 / mo",
      desc_en: "Assist business owners with WhatsApp inquiries, verify NTN credentials, and resolve listing queries with warmth and efficiency.",
      desc_ur: "واٹس ایپ، فون اور ای میل پر دکانداروں اور صارفین کی رہنمائی اور پروفائل تصدیق۔"
    }
  ];

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(
        language === 'ur'
          ? `شکریہ ${applicant.name}! آپ کی درخواست ${selectedJob?.title_ur} کے لیے موصول ہو گئی ہے۔`
          : `Thank you ${applicant.name}! Your application for ${selectedJob?.title_en} was received.`,
        'success'
      );
      setSelectedJob(null);
      setApplicant({
        name: '',
        email: '',
        phone: '',
        city: 'Lahore',
        experience: '2-4 years',
        portfolio: '',
        notes: ''
      });
    }, 700);
  };

  return (
    <div className="wrap">
      <PageHead
        title={language === 'ur' ? 'کیریئرز — پاک ٹرینڈ' : "Careers at PakTrend"}
        subtitle={language === 'ur' ? 'پاکستان کے ڈیجیٹل مستقبل کی تعمیر میں ہمارا ساتھ دیں' : "Build Pakistan's Digital Local Discovery Infrastructure"}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Careers' }
        ]}
      />

      {/* Perks Grid */}
      <div className="grid c3" style={{ margin: '20px 0 36px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <FontAwesomeIcon icon={faLaptopCode} style={{ color: 'var(--brand)', fontSize: '24px', alignSelf: 'flex-start' }} />
          <h3 style={{ margin: 0, fontSize: '17px' }}>{language === 'ur' ? 'ریموٹ و ہائبرڈ لچک' : 'Remote & Hybrid Flexibility'}</h3>
          <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
            Work from our hubs in Lahore & Gujranwala or remotely anywhere across Pakistan.
          </p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <FontAwesomeIcon icon={faMoneyBillWave} style={{ color: 'var(--brand)', fontSize: '24px', alignSelf: 'flex-start' }} />
          <h3 style={{ margin: 0, fontSize: '17px' }}>{language === 'ur' ? 'پرکشش مشاہرہ' : 'Competitive Salaries & Growth'}</h3>
          <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
            Above-market PKR packages, performance bonuses, and health coverage.
          </p>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <FontAwesomeIcon icon={faHeart} style={{ color: 'var(--rose)', fontSize: '24px', alignSelf: 'flex-start' }} />
          <h3 style={{ margin: 0, fontSize: '17px' }}>{language === 'ur' ? 'حقیقی ملکی اثر' : 'Real Nationwide Impact'}</h3>
          <p className="muted" style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
            Every line of code directly empowers Pakistani local merchants and citizens.
          </p>
        </div>
      </div>

      {/* Open Positions */}
      <div style={{ marginBottom: '50px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '24px' }}>
            {language === 'ur' ? 'موجودہ اسامیاں (Open Roles)' : 'Current Openings'}
          </h2>
          <span className="muted" style={{ fontSize: '14px' }}>{openPositions.length} positions available</span>
        </div>

        <div className="stack" style={{ gap: '16px' }}>
          {openPositions.map((job) => (
            <div key={job.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ flex: 1, minWidth: '240px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span className="badge green">{language === 'ur' ? job.department_ur : job.department_en}</span>
                    <span className="badge soft">
                      <FontAwesomeIcon icon={faLocationDot} style={{ marginRight: '4px' }} />
                      {language === 'ur' ? job.location_ur : job.location_en}
                    </span>
                    <span className="badge soft">
                      <FontAwesomeIcon icon={faClock} style={{ marginRight: '4px' }} />
                      {language === 'ur' ? job.type_ur : job.type_en}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 6px', fontSize: '19px' }}>
                    {language === 'ur' ? job.title_ur : job.title_en}
                  </h3>

                  <p className="muted" style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: 1.6 }}>
                    {language === 'ur' ? job.desc_ur : job.desc_en}
                  </p>

                  <div style={{ fontWeight: 800, fontSize: '14px', color: 'var(--brand)' }}>
                    {job.salary_pkr}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedJob(job)}
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  <span>{language === 'ur' ? 'درخواست دیں' : 'Apply Now'}</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="overlay">
          <div className="modal">
            <h3 style={{ margin: '0 0 4px', fontSize: '20px' }}>
              {language === 'ur' ? selectedJob.title_ur : selectedJob.title_en}
            </h3>
            <p className="muted" style={{ margin: '0 0 16px', fontSize: '13px' }}>
              {selectedJob.location_en} • {selectedJob.type_en}
            </p>

            <form onSubmit={handleApplySubmit} className="stack" style={{ gap: '14px' }}>
              <div className="field">
                <label>{language === 'ur' ? 'مکمل نام' : 'Full Name'} *</label>
                <input
                  type="text"
                  required
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                  placeholder="Muhammad Bilal"
                  className="input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                <div className="field">
                  <label>{language === 'ur' ? 'ای میل' : 'Email'} *</label>
                  <input
                    type="email"
                    required
                    value={applicant.email}
                    onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                    placeholder="bilal@example.com"
                    className="input"
                  />
                </div>
                <div className="field">
                  <label>{language === 'ur' ? 'فون نمبر' : 'Phone'} *</label>
                  <input
                    type="text"
                    required
                    value={applicant.phone}
                    onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                    placeholder="0300 1234567"
                    className="input"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                <div className="field">
                  <label>{language === 'ur' ? 'شہر' : 'City in Pakistan'} *</label>
                  <input
                    type="text"
                    required
                    value={applicant.city}
                    onChange={(e) => setApplicant({ ...applicant, city: e.target.value })}
                    placeholder="Lahore / Gujranwala"
                    className="input"
                  />
                </div>
                <div className="field">
                  <label>{language === 'ur' ? 'تجربہ' : 'Experience'}</label>
                  <input
                    type="text"
                    value={applicant.experience}
                    onChange={(e) => setApplicant({ ...applicant, experience: e.target.value })}
                    placeholder="3 Years"
                    className="input"
                  />
                </div>
              </div>

              <div className="field">
                <label>LinkedIn / GitHub / CV Link *</label>
                <input
                  type="url"
                  required
                  value={applicant.portfolio}
                  onChange={(e) => setApplicant({ ...applicant, portfolio: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="input"
                />
              </div>

              <div className="field">
                <label>{language === 'ur' ? 'مختصر تعارف' : 'Why are you a good fit?'}</label>
                <textarea
                  rows={3}
                  value={applicant.notes}
                  onChange={(e) => setApplicant({ ...applicant, notes: e.target.value })}
                  placeholder="Brief summary of your skills and projects..."
                  className="textarea"
                />
              </div>

              <div className="row" style={{ justifyContent: 'flex-end', marginTop: '6px' }}>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-sm"
                >
                  <FontAwesomeIcon icon={faPaperPlane} />
                  <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Careers;
