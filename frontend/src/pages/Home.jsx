import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLocationContext } from '../context/LocationContext'
import { useLanguage } from '../context/LanguageContext'
import { CITIES as allPakistanCities } from '../data/cities'
import useScrollReveal from '../hooks/useScrollReveal'

/* ------------------------------------------------------------------
   PakTrend — Home (v2 with FontAwesome Icons & Full Urdu/English Bilingual)
   Needs: src/styles/paktrend-v2.css  +  public/jawad_founder.jpg
------------------------------------------------------------------- */

const ROTATING_EN = [
  'AC Technician & Repair',
  'Karahi & BBQ',
  'Electricians',
  'Flats for rent',
  'Used cars',
  'Jobs near you',
]

const ROTATING_UR = [
  'اے سی ٹیکنیشن و ریپیئر',
  'کڑاہی اور باربی کیو',
  'الیکٹریشن و وائرنگ',
  'کرایہ کے فلیٹس و مکانات',
  'استعمال شدہ گاڑیاں',
  'قریبی ملازمتیں و نوکریاں',
]

const QUICK_EN = [
  ['AC technician', 'AC technician'],
  ['Karahi', 'karahi'],
  ['Solar', 'solar'],
  ['Flats for rent', 'flat for rent'],
  ['Electrician', 'electrician'],
]

const QUICK_UR = [
  ['اے سی ٹیکنیشن', 'AC technician'],
  ['کڑاہی و باربی کیو', 'karahi'],
  ['سولر انورٹر', 'solar'],
  ['کرایہ کے فلیٹ', 'flat for rent'],
  ['الیکٹریشن', 'electrician'],
]

const MOSAIC = [
  { to: '/restaurants', fa: 'fa-solid fa-utensils', tEn: 'Food & Dining', tUr: 'کھانا و ریسٹورنٹس', sEn: 'Karahi, cafes & menus', sUr: 'کڑاہی، کیفے اور مینو', c: '#F2A900', tall: true },
  { to: '/services', fa: 'fa-solid fa-bolt', tEn: 'Services', tUr: 'سروسز و کاریگر', sEn: 'AC, solar, plumbers', sUr: 'اے سی، سولر، پلمبرز', c: '#1E7A57' },
  { to: '/jobs', fa: 'fa-solid fa-briefcase', tEn: 'Jobs', tUr: 'ملازمتیں و کیریئر', sEn: 'Full-time & walk-in', sUr: 'فل ٹائم اور واک ان', c: '#3B82F6' },
  { to: '/property', fa: 'fa-solid fa-house', tEn: 'Property', tUr: 'پراپرٹی و رئیل اسٹیٹ', sEn: 'Buy, rent, plots', sUr: 'خریداری، کرایہ، پلاٹس', c: '#D9436B' },
  { to: '/vehicles', fa: 'fa-solid fa-car', tEn: 'Cars & Bikes', tUr: 'گاڑیاں اور بائیکس', sEn: 'Verified listings', sUr: 'تصدیق شدہ لسٹنگز', c: '#8B5CF6' },
]

const CATS = [
  { to: '/businesses', fa: 'fa-solid fa-building', tEn: 'Verified Businesses', tUr: 'تصدیق شدہ کاروبار', dEn: 'Retail, wholesale, agencies & manufacturers', dUr: 'ریٹیل، ہول سیل، ایجنسیاں اور مینوفیکچررز', c: '#1E7A57' },
  { to: '/restaurants', fa: 'fa-solid fa-utensils', tEn: 'Food & Restaurants', tUr: 'کھانا اور ریسٹورنٹس', dEn: 'Desi karahi, cafes, fast food & menus', dUr: 'دیسی کڑاہی، کیفے، فاسٹ فوڈ اور مینو', c: '#F97316' },
  { to: '/services', fa: 'fa-solid fa-bolt', tEn: 'Skilled Services', tUr: 'ہنر مند کاریگر و سروسز', dEn: 'Electricians, plumbers, AC & solar experts', dUr: 'الیکٹریشن، پلمبر، اے سی اور سولر ایکسپرٹس', c: '#F2A900' },
  { to: '/jobs', fa: 'fa-solid fa-briefcase', tEn: 'Jobs & Careers', tUr: 'ملازمتیں اور کیریئر', dEn: 'Full-time, remote & walk-in vacancies', dUr: 'فل ٹائم، ریموٹ اور واک ان آسامیاں', c: '#3B82F6' },
  { to: '/property', fa: 'fa-solid fa-house', tEn: 'Real Estate', tUr: 'پراپرٹی اور رئیل اسٹیٹ', dEn: 'Homes, plots, commercial & rental spaces', dUr: 'گھر، پلاٹ، کمرشل اور کرایہ کی جگہیں', c: '#D9436B' },
  { to: '/vehicles', fa: 'fa-solid fa-car', tEn: 'Cars & Bikes', tUr: 'گاڑیاں اور بائیکس', dEn: 'Verified certified cars, sedans & motorbikes', dUr: 'تصدیق شدہ سرٹیفائیڈ کاریں، سیڈان اور موٹر سائیکلز', c: '#8B5CF6' },
  { to: '/deals', fa: 'fa-solid fa-tag', tEn: 'Deals & Discounts', tUr: 'ڈیلز اور ڈسکاؤنٹ', dEn: 'Flash sales, bundle offers & local discounts', dUr: 'فلیش سیلز، بنڈل آفرز اور لوکل ڈسکاؤنٹس', c: '#0EA5A5' },
  { to: '/events', fa: 'fa-solid fa-calendar-days', tEn: 'Events & Expos', tUr: 'ایونٹس اور نمائشیں', dEn: 'Trade fairs, conferences & festivals', dUr: 'ٹریڈ فیر، کانفرنسز اور فیسٹیولز', c: '#EC4899' },
]

const PROVINCES = [
  { tab: 'Punjab', code: 'PK-PB', en: 'Punjab', ur: 'پنجاب', big: true,
    dEn: "Pakistan's economic heartland featuring Lahore, Gujranwala, Faisalabad, and Rawalpindi. Over 110M+ citizens and rich industry.",
    dUr: "لاہور، گوجرانوالہ، فیصل آباد اور راولپنڈی سمیت پاکستان کا سب سے بڑا معاشی مرکز۔ ۱۱۰ ملین سے زائد آبادی اور مضبوط صنعت۔",
    capEn: 'Capital: Lahore • Population: 110M+',
    capUr: 'دارالحکومت: لاہور • آبادی: ۱۱۰ ملین+',
    hubs: ['Lahore', 'Gujranwala', 'Faisalabad', 'Rawalpindi', 'Sialkot', 'Multan'],
    hubsUr: ['لاہور', 'گوجرانوالہ', 'فیصل آباد', 'راولپنڈی', 'سیالکوٹ', 'ملتان'] },
  { tab: 'Sindh', code: 'PK-SD', en: 'Sindh', ur: 'سندھ',
    dEn: 'Financial capital and port city Karachi, historic Hyderabad, and industrial corridors.',
    dUr: 'مالیاتی دارالحکومت اور پورٹ سٹی کراچی، تاریخی حیدرآباد اور صنعتی راہداری۔',
    capEn: 'Capital: Karachi',
    capUr: 'دارالحکومت: کراچی' },
  { tab: 'KPK', code: 'PK-KP', en: 'Khyber Pakhtunkhwa', ur: 'خیبر پختونخوا',
    dEn: 'Gateway to Central Asia with Peshawar, Swat, Abbottabad, and vibrant tourism trade.',
    dUr: 'وسطی ایشیا کا گیٹ وے، پشاور، سوات، ایبٹ آباد اور متحرک سیاحتی تجارت۔',
    capEn: 'Capital: Peshawar',
    capUr: 'دارالحکومت: پشاور' },
  { tab: 'Balochistan', code: 'PK-BA', en: 'Balochistan', ur: 'بلوچستان',
    dEn: 'Deep-sea Gwadar Port, mineral wealth, and regional trade through Quetta and coastal corridors.',
    dUr: 'گوادر ڈیپ سی پورٹ، معدنی دولت اور کوئٹہ کے ذریعے علاقائی تجارت۔',
    capEn: 'Capital: Quetta',
    capUr: 'دارالحکومت: کوئٹہ' },
  { tab: 'Islamabad', code: 'PK-IS', en: 'Islamabad', ur: 'اسلام آباد',
    dEn: 'Federal capital, diplomatic enclave, IT startups, and modern commercial sectors.',
    dUr: 'وفاقی دارالحکومت، سفارتی علاقہ، آئی ٹی اسٹارٹ اپس اور جدید سیکٹرز۔',
    capEn: 'Federal Capital Territory',
    capUr: 'وفاقی دارالحکومت کا علاقہ' },
  { tab: 'Gilgit-Baltistan', code: 'PK-GB', en: 'Gilgit-Baltistan', ur: 'گلگت بلتستان', wide: true,
    dEn: 'Karakoram Highway trade, world-renowned tourism, Hunza, Skardu, and gem markets.',
    dUr: 'شاہراہ قراقرم کی تجارت، عالمی شہرت یافتہ سیاحت، ہنزہ، سکردو اور جواہرات کی مارکیٹ۔',
    capEn: 'Center: Gilgit',
    capUr: 'مرکز: گلگت' },
  { tab: 'AJK', code: 'PK-JK', en: 'Azad Kashmir', ur: 'آزاد کشمیر', wide: true,
    dEn: 'Muzaffarabad, Mirpur diaspora trade, handicraft heritage, and pristine mountain markets.',
    dUr: 'مظفرآباد، میرپور، کشمیری دستکاری اور خوبصورت پہاڑی مارکیٹس۔',
    capEn: 'Capital: Muzaffarabad',
    capUr: 'دارالحکومت: مظفرآباد' },
]

const TABS = [
  { id: 'All Pakistan', en: 'All Pakistan', ur: 'تمام پاکستان' },
  { id: 'Punjab', en: 'Punjab', ur: 'پنجاب' },
  { id: 'Sindh', en: 'Sindh', ur: 'سندھ' },
  { id: 'KPK', en: 'KPK', ur: 'خیبر پختونخوا' },
  { id: 'Balochistan', en: 'Balochistan', ur: 'بلوچستان' },
  { id: 'Islamabad', en: 'Islamabad', ur: 'اسلام آباد' },
  { id: 'AJK', en: 'AJK', ur: 'آزاد کشمیر' },
  { id: 'Gilgit-Baltistan', en: 'Gilgit-Baltistan', ur: 'گلگت بلتستان' }
]

const mapProvinceToTab = (province) => {
  if (!province) return 'Punjab'
  if (province.includes('Khyber') || province.includes('KPK')) return 'KPK'
  if (province.includes('Islamabad')) return 'Islamabad'
  if (province.includes('Azad') || province.includes('AJK') || province.includes('Kashmir')) return 'AJK'
  if (province.includes('Gilgit') || province.includes('GB')) return 'Gilgit-Baltistan'
  if (province.includes('Sindh')) return 'Sindh'
  if (province.includes('Balochistan')) return 'Balochistan'
  return 'Punjab'
}

// All 300+ small, medium, and large cities & tehsils across Pakistan
const CITIES = allPakistanCities.map((c) => ({
  slug: c.slug,
  en: c.nameEn || c.name_en,
  ur: c.nameUr || c.name_ur,
  tab: mapProvinceToTab(c.province),
  label: c.province,
  tagline: c.tagline_en || 'Commercial Hub',
  tagline_ur: c.tagline_ur || '',
  count: c.count || 50,
  featured: !!c.featured,
}))

/* SAMPLE DATA — replace with your API / DB results */
const LISTING_TABS = [
  { id: 'All', en: 'All', ur: 'تمام' },
  { id: 'Food', en: 'Food', ur: 'کھانا' },
  { id: 'Services', en: 'Services', ur: 'سروسز' },
  { id: 'Property', en: 'Property', ur: 'پراپرٹی' },
  { id: 'Cars', en: 'Cars', ur: 'گاڑیاں' },
  { id: 'Jobs', en: 'Jobs', ur: 'ملازمتیں' }
]

const LISTINGS = [
  { id: 1, cat: 'Food', fa: 'fa-solid fa-bowl-food', tEn: 'Shinwari Karahi House', tUr: 'شنواری کڑاہی ہاؤس', mEn: 'Food & Dining • Gujranwala', mUr: 'کھانا و ڈائننگ • گوجرانوالہ', r: 4.8, n: 126, bEn: 'Verified', bUr: 'تصدیق شدہ', c: '#F97316' },
  { id: 2, cat: 'Services', fa: 'fa-solid fa-snowflake', tEn: 'Cool Breeze AC Services', tUr: 'کول بریز اے سی سروسز', mEn: 'AC repair & install • Gujranwala', mUr: 'اے سی ریپیئر اور انسٹال • گوجرانوالہ', r: 4.7, n: 89, bEn: 'Top rated', bUr: 'ٹاپ ریٹڈ', c: '#0EA5A5' },
  { id: 3, cat: 'Property', fa: 'fa-solid fa-house-chimney', tEn: 'Green Valley Homes', tUr: 'گرین ویلی ہومز', mEn: 'Houses & plots • Lahore', mUr: 'مکانات اور پلاٹس • لاہور', r: 4.6, n: 54, bEn: 'Featured', bUr: 'نمایاں', c: '#D9436B' },
  { id: 4, cat: 'Cars', fa: 'fa-solid fa-car-side', tEn: 'City Motors', tUr: 'سٹی موٹرز', mEn: 'Used cars • Sialkot', mUr: 'استعمال شدہ گاڑیاں • سیالکوٹ', r: 4.5, n: 71, bEn: 'Verified', bUr: 'تصدیق شدہ', c: '#8B5CF6' },
  { id: 5, cat: 'Services', fa: 'fa-solid fa-lightbulb', tEn: 'Al-Noor Electricals', tUr: 'النوور الیکٹریکلز', mEn: 'Electricians • Faisalabad', mUr: 'الیکٹریشنز • فیصل آباد', r: 4.9, n: 203, bEn: 'Top rated', bUr: 'ٹاپ ریٹڈ', c: '#F2A900' },
  { id: 6, cat: 'Jobs', fa: 'fa-solid fa-laptop-code', tEn: 'Junior React Developer', tUr: 'جونیئر ری ایکٹ ڈویلپر', mEn: 'Walk-in interview • Islamabad', mUr: 'واک ان انٹرویو • اسلام آباد', r: 4.4, n: 18, bEn: 'New', bUr: 'نیا', c: '#3B82F6' },
]

const FAQ_ITEMS = [
  {
    qEn: 'What is PakTrend?',
    qUr: 'پاک ٹرینڈ کیا ہے؟',
    aEn: 'PakTrend is a local discovery platform for Pakistan. You can find businesses, services, food, jobs, property and vehicles in your city and contact them directly.',
    aUr: 'پاک ٹرینڈ پاکستان کا لوکل ڈسکوری اور مارکیٹ پلیس پلیٹ فارم ہے۔ آپ اپنے شہر میں کاروبار، سروسز، کھانا، نوکریاں، پراپرٹی اور گاڑیاں تلاش کر کے ان سے بلاواسطہ براہِ راست رابطہ کر سکتے ہیں۔'
  },
  {
    qEn: 'How do I add my business?',
    qUr: 'میں اپنا کاروبار کیسے شامل کروں؟',
    aEn: 'Log in, tap “Add business”, fill in your business details and submit. Your listing then appears in its city and category.',
    aUr: 'لاگ ان کریں، "+ کاروبار شامل کریں" بٹن دبائیں، اپنے کاروبار کی معلومات درج کریں اور سبمٹ کریں۔ آپ کی لسٹنگ فوراً متعلقہ شہر اور کیٹیگری میں لائیو ہو جائے گی۔'
  },
  {
    qEn: 'Which cities are covered?',
    qUr: 'کن شہروں کا احاطہ کیا گیا ہے؟',
    aEn: 'PakTrend covers all 300+ cities, districts, tehsils and towns across Pakistan — from major metropolises (Lahore, Karachi, Islamabad, Faisalabad, Rawalpindi) to medium commercial hubs (Gujranwala, Sialkot, Multan, Hyderabad, Peshawar, Quetta) and every small tehsil and valley across Punjab, Sindh, KPK, Balochistan, Islamabad, AJK, and Gilgit-Baltistan.',
    aUr: 'پاک ٹرینڈ پاکستان کے تمام ۳۰۰+ شہروں، اضلاع اور تحصیلوں کا احاطہ کرتا ہے — بڑے میٹروپولیٹن شہروں (لاہور، کراچی، اسلام آباد، فیصل آباد، راولپنڈی) سے لے کر درمیانے تجارتی مراکز (گوجرانوالہ، سیالکوٹ، ملتان، پشاور، کوئٹہ) اور پنجاب، سندھ، کے پی کے، بلوچستان، آزاد کشمیر اور گلگت بلتستان کی ہر تحصیل تک۔'
  },
  {
    qEn: 'How do I contact a business?',
    qUr: 'میں کسی کاروبار سے کیسے رابطہ کروں؟',
    aEn: 'Open any listing and use the call or WhatsApp button. You talk to the business directly.',
    aUr: 'کوئی بھی لسٹنگ کھولیں اور کال یا واٹس ایپ کا بٹن دبائیں۔ آپ بغیر کسی تیسرے فریق یا کمیشن کے براہ راست دکاندار یا سروس پرووائیڈر سے بات کریں گے۔'
  }
]

const STEPS = [
  {
    n: '01',
    nUr: '۰۱',
    tEn: 'Search or browse',
    tUr: 'تلاش کریں یا براؤز کریں',
    dEn: 'Type what you need or pick a category — businesses, services, food, jobs, property and more, filtered to your city.',
    dUr: 'اپنی ضرورت لکھیں یا کیٹیگری منتخب کریں — کاروبار، سروسز، کھانا، نوکریاں، پراپرٹی اور مزید، اپنے شہر کے فلٹر کے ساتھ۔'
  },
  {
    n: '02',
    nUr: '۰۲',
    tEn: 'Check the details',
    tUr: 'تفصیلات دیکھیں',
    dEn: 'Open a profile to see contact info, location, photos and ratings before you decide who to call.',
    dUr: 'رابطہ کرنے سے پہلے پروفائل کھول کر فون نمبر، واٹس ایپ، پتہ، تصاویر اور گاہکوں کی ریٹنگز چیک کریں۔'
  },
  {
    n: '03',
    nUr: '۰۳',
    tEn: 'Contact directly',
    tUr: 'براہِ راست رابطہ کریں',
    dEn: 'Call or WhatsApp the business straight from its listing. No middleman, no waiting.',
    dUr: 'لسٹنگ سے براہ راست کال یا واٹس ایپ کریں۔ کوئی درمیانی آدمی نہیں، کوئی اضافی فیس نہیں، فوری رابطہ۔'
  }
]

/* fade-up on scroll, uses the existing .rv / .rv.in classes */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const Arrow = () => (
  <i className="fa-solid fa-arrow-right" aria-hidden="true" style={{ fontSize: '0.85em', marginInlineStart: 5 }} />
)

export function Home() {
  const navigate = useNavigate()
  useReveal()
  useScrollReveal()

  const { lang, isRTL } = useLanguage()
  const { currentCity, setCurrentCity } = useLocationContext?.() || {}

  const [word, setWord] = useState(0)
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('All Pakistan')
  const [find, setFind] = useState('')
  const [top, setTop] = useState(false)
  const [lt, setLt] = useState('All')
  const [active, setActive] = useState(() => currentCity?.slug || 'gujranwala')

  const rotatingList = lang === 'ur' ? ROTATING_UR : ROTATING_EN
  const quickList = lang === 'ur' ? QUICK_UR : QUICK_EN

  useEffect(() => {
    if (currentCity?.slug) {
      setActive(currentCity.slug)
    }
  }, [currentCity])

  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % rotatingList.length), 2600)
    return () => clearInterval(id)
  }, [rotatingList.length])

  useEffect(() => {
    const on = () => setTop(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const tabCounts = useMemo(() => {
    const counts = { 'All Pakistan': CITIES.length }
    TABS.forEach((t) => {
      if (t.id !== 'All Pakistan') {
        counts[t.id] = CITIES.filter((c) => c.tab === t.id).length
      }
    })
    return counts
  }, [])

  const cities = useMemo(() => {
    const f = find.trim().toLowerCase()
    return CITIES.filter(
      (c) => (tab === 'All Pakistan' || c.tab === tab) &&
        (!f || c.en.toLowerCase().includes(f) || c.ur.includes(find.trim()) || (c.tagline && c.tagline.toLowerCase().includes(f))),
    )
  }, [tab, find])

  const shown = LISTINGS.filter((l) => lt === 'All' || l.cat === lt)

  const submit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  const pickProvince = (t) => {
    setTab(t)
    setFind('')
    document.getElementById('cities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectCity = (c) => {
    setActive(c.slug)
    if (setCurrentCity) {
      setCurrentCity({
        name_en: c.en,
        name_ur: c.ur,
        slug: c.slug,
        province: c.label || c.tab,
      })
    }
  }

  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow anim-fade-down">
              <span className="live-beacon" style={{ display: 'inline-flex', width: 9, height: 9, borderRadius: '50%', background: '#1FA855', marginInlineEnd: 6 }} />
              {lang === 'ur'
                ? `پاکستان کے تمام ${CITIES.length} شہروں اور تحصیلوں میں لائیو`
                : `Live in all ${CITIES.length} cities & tehsils across Pakistan`}
            </span>
            <h1 className="anim-fade-up">
              {lang === 'ur' ? (
                <>
                  <span><em>پاکستان</em></span>
                  <span><em className="anim-gradient-text">دریافت کریں</em></span>
                </>
              ) : (
                <>
                  <span><em>Discover</em></span>
                  <span><em className="anim-gradient-text">Pakistan</em></span>
                </>
              )}
            </h1>
            <p className="anim-fade-up delay-150">
              {lang === 'ur'
                ? 'پاکستان کی جدید ترین لوکل مارکیٹ پلیس۔ تصدیق شدہ کاروبار، ہنر مند کاریگر، بہترین ریسٹورنٹس، نوکریاں، گاڑیاں اور پراپرٹی حاصل کریں۔'
                : 'The modern marketplace for Pakistan. Find verified businesses, skilled technicians, top dining, jobs, cars, and prime real estate across every province.'}
            </p>

            <div className="board anim-fade-up delay-250">
              <small>
                {lang === 'ur' ? (
                  <>پاکستان میں <b className="tick anim-pop-in" key={word}>{rotatingList[word % rotatingList.length]}</b> تلاش کریں</>
                ) : (
                  <>Discover <b className="tick anim-pop-in" key={word}>{rotatingList[word % rotatingList.length]}</b> in Pakistan</>
                )}
              </small>
              <form className="srow" onSubmit={submit} role="search">
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={
                    lang === 'ur'
                      ? 'آپ کیا تلاش کر رہے ہیں؟ (مثلاً شنواری، اے سی ٹیکنیشن، نوکریاں)...'
                      : 'What are you looking for? (e.g. Shinwari, AC technician, jobs)...'
                  }
                  aria-label="Search PakTrend"
                />
                <button type="submit" className="btn-shimmer btn-press">
                  <i className="fa-solid fa-magnifying-glass" style={{ marginInlineEnd: 6 }} />{' '}
                  {lang === 'ur' ? 'تلاش کریں' : 'Search'}
                </button>
              </form>
            </div>

            <div className="quick anim-fade-up delay-350">
              <span>{lang === 'ur' ? 'مقبول تلاش:' : 'Popular:'}</span>
              {quickList.map(([label, term]) => (
                <Link key={term} to={`/search?q=${encodeURIComponent(term)}`} className="chip-bounce">{label}</Link>
              ))}
            </div>
          </div>

          <div className="mosaic anim-fade-left delay-200" aria-label="Popular categories">
            {MOSAIC.map((m) => (
              <Link key={m.to} to={m.to} className={`${m.tall ? 'tall' : ''} card-lift-tilt`} style={{ '--t': m.c }}>
                <span className="arr" aria-hidden="true">
                  <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '12px' }} />
                </span>
                <span className="em" aria-hidden="true">
                  <i className={m.fa} />
                </span>
                <span>
                  <strong>{lang === 'ur' ? m.tUr : m.tEn}</strong>
                  <small>{lang === 'ur' ? m.sUr : m.sEn}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="wrap">
          <div className="stats rv card-lift">
            <div className="icon-wobble-hover">
              <b>7</b>
              <span>{lang === 'ur' ? 'صوبے اور خطے' : 'Provinces & territories'}</span>
            </div>
            <div className="icon-wobble-hover">
              <b>{CITIES.length}</b>
              <span>{lang === 'ur' ? 'فعال شہر و تحصیلیں' : 'Active cities'}</span>
            </div>
            <div className="icon-wobble-hover">
              <b>{CATS.length}</b>
              <span>{lang === 'ur' ? 'اہم کیٹیگریز' : 'Categories to explore'}</span>
            </div>
            <div className="icon-wobble-hover">
              <b>100<em>%</em></b>
              <span>
                {lang === 'ur' ? 'پاکستانی اور لوکل' : 'Pakistani & local'}{' '}
                <i className="fa-solid fa-flag anim-heartbeat" style={{ color: '#1FA855', marginInlineStart: 4 }} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="sect-band">
        <div className="wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'پاک ٹرینڈ پر مقبول کیٹیگریز' : 'Popular Categories on PakTrend'}</h2>
              <p>
                {lang === 'ur'
                  ? 'تصدیق شدہ مقامی لسٹنگز اور سپلائرز تک براہ راست رسائی'
                  : 'Direct access to verified local listings and active suppliers'}
              </p>
            </div>
            <Link className="link-more" to="/businesses">
              {lang === 'ur' ? 'تمام دیکھیں' : 'Browse all'} <Arrow />
            </Link>
          </div>
          <div className="cats">
            {CATS.map((c, i) => (
              <Link key={c.to} to={c.to} className="cat rv card-lift icon-wobble-hover" style={{ '--tint': c.c, transitionDelay: `${(i % 4) * 75}ms` }}>
                <span className="go" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" style={{ fontSize: '13px' }} />
                </span>
                <span className="ico" aria-hidden="true">
                  <i className={c.fa} />
                </span>
                <h3>{lang === 'ur' ? c.tUr : c.tEn}</h3>
                <p>{lang === 'ur' ? c.dUr : c.dEn}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TRENDING ============ */}
      <section>
        <div className="wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'آپ کے قریب ٹرینڈنگ' : 'Trending near you'}</h2>
              <p>
                {lang === 'ur' ? 'اس ہفتے سب سے زیادہ دیکھی جانے والی لسٹنگز' : 'Most viewed listings this week'}{' '}
                <span className="sample-note">{lang === 'ur' ? 'نمونہ ڈیٹا' : 'Sample data'}</span>
              </p>
            </div>
            <Link className="link-more" to="/businesses">
              {lang === 'ur' ? 'تمام دیکھیں' : 'See all'} <Arrow />
            </Link>
          </div>
          <div className="trend-tools">
            <div className="tabs" role="tablist" aria-label="Listing type">
              {LISTING_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={lt === t.id}
                  onClick={() => setLt(t.id)}
                >
                  {lang === 'ur' ? t.ur : t.en}
                </button>
              ))}
            </div>
          </div>
          <div className="rail">
            {shown.map((l, i) => (
              <article key={l.id} className="card listing hover card-lift img-zoom-parent" style={{ '--tint': l.c, transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="media">
                  <span className="badge gold-beacon">
                    <i className="fa-solid fa-circle-check" style={{ marginInlineEnd: 4, fontSize: '11px' }} />
                    {lang === 'ur' ? l.bUr : l.bEn}
                  </span>
                  <span className="em" aria-hidden="true">
                    <i className={l.fa} />
                  </span>
                </div>
                <div className="body">
                  <h3>{lang === 'ur' ? l.tUr : l.tEn}</h3>
                  <span className="meta">{lang === 'ur' ? l.mUr : l.mEn}</span>
                  <div className="rate">
                    <span className="stars icon-wobble-hover" aria-hidden="true" style={{ color: 'var(--gold)' }}>
                      <i className="fa-solid fa-star" />
                    </span>
                    {l.r.toFixed(1)}{' '}
                    <small>({l.n} {lang === 'ur' ? 'تجزیات' : 'reviews'})</small>
                  </div>
                  <div className="actions">
                    <Link className="btn btn-ghost btn-sm btn-press" to="/businesses">
                      <i className="fa-solid fa-eye" style={{ marginInlineEnd: 4 }} />{' '}
                      {lang === 'ur' ? 'دیکھیں' : 'View'}
                    </Link>
                    <button type="button" className="btn btn-wa btn-sm btn-shimmer btn-press">
                      <i className="fa-brands fa-whatsapp" style={{ marginInlineEnd: 4 }} /> WhatsApp
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROVINCES ============ */}
      <section>
        <div className="wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'صوبے اور خطے' : 'Provinces & Territories'}</h2>
              <p>
                {lang === 'ur'
                  ? 'علاقائی لحاظ سے تجارتی مراکز، بڑی صنعتیں اور لوکل مارکیٹس دیکھیں'
                  : 'Explore commercial hubs, major industries, and local markets by region'}
              </p>
            </div>
            <Link className="btn btn-ghost btn-sm btn-press" to="/pakistan">
              {lang === 'ur' ? 'تمام پاکستان دیکھیں' : 'View All Pakistan'} <Arrow />
            </Link>
          </div>
          <div className="prov">
            {PROVINCES.map((p, i) => (
              <div key={p.code} data-code={p.code.slice(3)} className={`pc rv card-lift${p.big ? ' big' : ''}${p.wide ? ' wide' : ''}`} style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                <span className="code">{p.code}</span>
                <h3>
                  {lang === 'ur' ? p.ur : p.en}{' '}
                  <small>{lang === 'ur' ? p.en : p.ur}</small>
                </h3>
                <p>{lang === 'ur' ? p.dUr : p.dEn}</p>
                {p.hubs && (
                  <div className="hubs">
                    {(lang === 'ur' ? p.hubsUr : p.hubs).map((h) => (
                      <span key={h} className="chip-bounce">{h}</span>
                    ))}
                  </div>
                )}
                <div className="cap">{lang === 'ur' ? p.capUr : p.capEn}</div>
                <button type="button" className="btn-press" onClick={() => pickProvince(p.tab)}>
                  {p.big
                    ? (lang === 'ur' ? `${p.ur} دریافت کریں` : `Explore ${p.en}`)
                    : (lang === 'ur' ? 'دریافت کریں' : 'Explore')}{' '}
                  <Arrow />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CITIES ============ */}
      <section id="cities" className="sect-band">
        <div className="wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'شہر اور تجارتی مراکز دریافت کریں' : 'Explore Cities & Hubs'}</h2>
              <p>
                {lang === 'ur'
                  ? 'اپنے شہر کی لسٹنگز، کاروبار اور رابطے دیکھنے کے لیے شہر منتخب کریں'
                  : 'Select your local city to filter trending listings, businesses, and contacts'}
              </p>
            </div>
            <span className="badge green">
              <i className="fa-solid fa-city" style={{ marginInlineEnd: 5 }} />{' '}
              {lang === 'ur' ? `${CITIES.length} فعال شہر` : `${CITIES.length} Cities Active`}
            </span>
          </div>

          <div className="tools">
            <div className="tabs" role="tablist" aria-label="Province filter">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={tab === t.id}
                  onClick={() => setTab(t.id)}
                >
                  {lang === 'ur' ? t.ur : t.en}{' '}
                  <span style={{ opacity: 0.75, fontSize: '0.85em' }}>({tabCounts[t.id] ?? 0})</span>
                </button>
              ))}
            </div>
            <input
              className="find"
              type="text"
              value={find}
              onChange={(e) => setFind(e.target.value)}
              placeholder={
                lang === 'ur'
                  ? 'شہر تلاش کریں (مثلاً لاہور، گوجرانوالہ، کھاریاں، سوات، گوادر)...'
                  : 'Search any small, medium, or large city (e.g. Lahore, Gujranwala, Kharian, Swat, Gwadar)...'
              }
              aria-label="Filter city name"
            />
          </div>

          <div style={{ marginBlock: '12px 16px', fontSize: 13, color: 'var(--c-sub, #6b7280)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span>
              {lang === 'ur' ? (
                <>
                  پاکستان بھر کے <strong>{cities.length}</strong> {tab === 'All Pakistan' ? 'شہر اور تحصیلیں دکھائی جا رہی ہیں' : `${TABS.find(t => t.id === tab)?.ur || tab} کے شہر`}
                  {find ? ` (تلاش: "${find}")` : ''}
                </>
              ) : (
                <>
                  Showing <strong>{cities.length}</strong> {tab === 'All Pakistan' ? 'cities & tehsils across Pakistan' : `cities in ${tab}`}
                  {find ? ` matching "${find}"` : ''}
                </>
              )}
            </span>
            <span style={{ fontSize: 12, opacity: 0.9, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <i className="fa-solid fa-circle-check" style={{ color: '#10b981' }} />
              {lang === 'ur'
                ? `تمام بڑے شہر، درمیانے تجارتی مراکز اور چھوٹی تحصیلیں (کل ${CITIES.length})`
                : `Coverage: All Metropolises, Medium Hubs & Small Tehsils (${CITIES.length} total)`}
            </span>
          </div>

          <div className="cities">
            {cities.map((c) => (
              <div key={c.slug} className={`city card-lift${active === c.slug ? ' on anim-pulse-green' : ''}`}>
                <div className="t">
                  <strong>
                    <Link to={`/city/${c.slug}`}>{lang === 'ur' ? c.ur : c.en}</Link>
                    <span>{lang === 'ur' ? c.en : c.ur}</span>
                  </strong>
                  <small title={c.tagline}>{c.label} • {lang === 'ur' && c.tagline_ur ? c.tagline_ur : c.tagline}</small>
                </div>
                <button
                  type="button"
                  className="set btn-press"
                  onClick={() => handleSelectCity(c)}
                  aria-label={`Set ${c.en} as active location`}
                >
                  {active === c.slug ? (
                    <>
                      <i className="fa-solid fa-check anim-pop-in" style={{ marginInlineEnd: 4 }} />{' '}
                      {lang === 'ur' ? 'منتخب شدہ ✓' : 'Active'}
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-location-dot" style={{ marginInlineEnd: 4 }} />{' '}
                      {lang === 'ur' ? 'مقام منتخب کریں' : 'Set location'}
                    </>
                  )}
                </button>
              </div>
            ))}
            {cities.length === 0 && (
              <div className="empty anim-fade-in">
                {lang === 'ur'
                  ? `کوئی شہر "${find}" کے مطابق نہیں ملا۔ کوئی دوسرا نام آزمائیں۔`
                  : `No city matches “${find}”. Try another name.`}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section>
        <div className="wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'پاک ٹرینڈ کیسے کام کرتا ہے' : 'How PakTrend works'}</h2>
              <p>
                {lang === 'ur'
                  ? 'تلاش سے لے کر فون کال تک صرف ۳ آسان مراحل'
                  : 'From search to a phone call in three simple steps'}
              </p>
            </div>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s.n} className="step rv card-lift" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="n anim-float" style={{ animationDelay: `${i * 0.7}s` }}>{lang === 'ur' ? s.nUr : s.n}</span>
                <h3>{lang === 'ur' ? s.tUr : s.tEn}</h3>
                <p>{lang === 'ur' ? s.dUr : s.dEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="sect-band">
        <div className="wrap faq-wrap">
          <div className="head rv">
            <div>
              <h2>{lang === 'ur' ? 'اکثر پوچھے گئے سوالات کے جوابات' : 'Questions, answered'}</h2>
              <p>
                {lang === 'ur'
                  ? 'پاک ٹرینڈ کے استعمال اور لسٹنگ سے متعلق اہم سوالات و جوابات'
                  : 'Quick answers about using and listing on PakTrend'}
              </p>
            </div>
          </div>
          <div className="faq">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={idx} className="rv card-lift">
                <summary className="btn-press">{lang === 'ur' ? item.qUr : item.qEn}</summary>
                <p className="anim-fade-in">{lang === 'ur' ? item.aUr : item.aEn}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BUSINESS CTA + FOUNDER ============ */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap duo">
          <div className="cta-card rv card-lift">
            <h2>
              {lang === 'ur' ? 'اپنا کاروبار ہے؟ پاک ٹرینڈ پر کسٹمرز حاصل کریں۔' : 'Own a business? Get found on PakTrend.'}
              <small>{lang === 'ur' ? 'Own a business? Get found on PakTrend.' : 'اپنا کاروبار پاک ٹرینڈ پر شامل کریں'}</small>
            </h2>
            <p>
              {lang === 'ur'
                ? 'اپنی دکان، سروس یا کمپنی کو اپنے شہر میں تلاش کرنے والے ہزاروں کسٹمرز کے سامنے لائیں۔'
                : 'Put your shop, service or company in front of people searching in your city right now.'}
            </p>
            <ul>
              <li>
                <i className="fa-solid fa-circle-check anim-heartbeat" style={{ color: 'var(--gold)', marginInlineEnd: 8 }} />
                {lang === 'ur' ? 'اپنا فون نمبر، واٹس ایپ اور پتہ دکھائیں' : 'Show your phone, WhatsApp and location'}
              </li>
              <li>
                <i className="fa-solid fa-circle-check anim-heartbeat" style={{ color: 'var(--gold)', marginInlineEnd: 8 }} />
                {lang === 'ur' ? 'اپنے شہر اور متعلقہ کیٹیگری میں لسٹ ہوں' : 'Be listed in your city and category'}
              </li>
              <li>
                <i className="fa-solid fa-circle-check anim-heartbeat" style={{ color: 'var(--gold)', marginInlineEnd: 8 }} />
                {lang === 'ur' ? 'کسٹمر ریٹنگز حاصل کریں اور ساکھ بنائیں' : 'Collect ratings and build trust'}
              </li>
            </ul>
            <div className="row">
              <Link className="btn btn-gold btn-shimmer btn-press" to="/add-business">
                <i className="fa-solid fa-plus" style={{ marginInlineEnd: 6 }} />{' '}
                {lang === 'ur' ? 'کاروبار شامل کریں' : 'Add business'}
              </Link>
              <Link className="btn btn-outline-light btn-press" to="/about">
                <i className="fa-solid fa-circle-info" style={{ marginInlineEnd: 6 }} />{' '}
                {lang === 'ur' ? 'مزید جانیں' : 'Learn more'}
              </Link>
            </div>
          </div>

          <aside className="founder rv card-lift img-zoom-parent" aria-label="Founder">
            <div className="photo">
              <img src="/jawad_founder.jpg" alt="Muhammad Jawad, founder of PakTrend" loading="lazy" />
            </div>
            <div className="info">
              <span className="badge gold-beacon">
                <i className="fa-solid fa-award" style={{ marginInlineEnd: 4 }} />{' '}
                {lang === 'ur' ? 'بانی' : 'Founder'}
              </span>
              <h3>{lang === 'ur' ? 'محمد جواد' : 'Muhammad Jawad'}</h3>
              <span className="role">
                {lang === 'ur'
                  ? 'پاک ٹرینڈ کے بانی و ڈویلپر • گوجرانوالہ، پاکستان'
                  : 'Builder of PakTrend • Gujranwala, Pakistan'}
              </span>
              <p>
                {lang === 'ur'
                  ? 'پاک ٹرینڈ پاکستان میں تیار کردہ، پاکستانی کاروباروں اور عوام کی سہولت کے لیے۔'
                  : 'PakTrend is made in Pakistan, for Pakistan’s businesses and the people who look for them.'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, margin: '8px 0 12px' }}>
                <a href="tel:03288630600" className="chip-bounce" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'inherit', textDecoration: 'none' }}>
                  <i className="fa-solid fa-phone" style={{ color: '#25D366', fontSize: 12 }} /> 03288630600
                </a>
                <a href="mailto:jawadaslam425@gmail.com" className="chip-bounce" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'inherit', textDecoration: 'none' }}>
                  <i className="fa-solid fa-envelope" style={{ color: '#25D366', fontSize: 12 }} /> jawadaslam425@gmail.com
                </a>
              </div>

              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <Link className="btn btn-ghost btn-sm btn-press icon-wobble-hover" to="/about-owner">
                  <i className="fa-solid fa-user" style={{ marginInlineEnd: 4 }} />{' '}
                  {lang === 'ur' ? 'بانی سے ملیں' : 'Meet the founder'} <Arrow />
                </Link>
                <a href="https://personal-website-yk6d.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-primary btn-sm btn-shimmer btn-press" style={{ padding: '6px 12px', fontSize: 12 }}>
                  <i className="fa-solid fa-globe" style={{ marginInlineEnd: 4 }} />{' '}
                  {lang === 'ur' ? 'پورٹ فولیو' : 'Portfolio'}
                </a>
                <a href="https://wa.me/923288630600" target="_blank" rel="noreferrer" className="btn btn-wa btn-sm btn-press icon-wobble-hover" style={{ padding: '6px 10px', fontSize: 12 }} title="WhatsApp">
                  <i className="fa-brands fa-whatsapp" />
                </a>
                <a href="https://github.com/Offical-Jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm btn-press icon-wobble-hover" style={{ padding: '6px 10px', fontSize: 12 }} title="GitHub">
                  <i className="fa-brands fa-github" />
                </a>
                <a href="https://www.linkedin.com/in/jawad-devlp" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm btn-press icon-wobble-hover" style={{ padding: '6px 10px', fontSize: 12 }} title="LinkedIn">
                  <i className="fa-brands fa-linkedin" />
                </a>
                <a href="https://www.facebook.com/Offical.Jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm btn-press icon-wobble-hover" style={{ padding: '6px 10px', fontSize: 12 }} title="Facebook">
                  <i className="fa-brands fa-facebook" />
                </a>
                <a href="https://www.instagram.com/Offical_.jawad" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm btn-press icon-wobble-hover" style={{ padding: '6px 10px', fontSize: 12 }} title="Instagram">
                  <i className="fa-brands fa-instagram" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ BACK TO TOP ============ */}
      <button
        type="button"
        className={`totop btn-press anim-float${top ? ' show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fa-solid fa-arrow-up" />
      </button>
    </main>
  )
}

export default Home
