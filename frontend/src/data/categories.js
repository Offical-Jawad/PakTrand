import {
  faBuilding,
  faCartShopping,
  faSliders,
  faUtensils,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faGraduationCap,
  faHeartPulse,
  faHotel,
  faLaptopCode
} from '@fortawesome/free-solid-svg-icons';

export const CATEGORIES = [
  { id: 1, nameEn: "Businesses", nameUr: "کاروبار", slug: "businesses", icon: faBuilding, path: "/businesses", count: "12,400+", desc: "Verified corporate firms, shops & agencies" },
  { id: 2, nameEn: "Products", nameUr: "پراڈکٹس", slug: "products", icon: faCartShopping, path: "/products", count: "45,000+", desc: "Electronics, mobiles, fashion & home appliances" },
  { id: 3, nameEn: "Services", nameUr: "سروسز", slug: "services", icon: faSliders, path: "/services", count: "8,200+", desc: "Electricians, plumbers, AC mechanics & developers" },
  { id: 4, nameEn: "Restaurants", nameUr: "ریسٹورنٹس", slug: "restaurants", icon: faUtensils, path: "/restaurants", count: "6,800+", desc: "Desi karahi, BBQ, fast food, bakeries & cafes" },
  { id: 5, nameEn: "Jobs", nameUr: "ملازمتیں", slug: "jobs", icon: faBriefcase, path: "/jobs", count: "3,500+", desc: "Tech, sales, engineering, remote & corporate jobs" },
  { id: 6, nameEn: "Property", nameUr: "پراپرٹی", slug: "property", icon: faHouse, path: "/property", count: "14,000+", desc: "Houses, flats, plots & commercial shops for sale/rent" },
  { id: 7, nameEn: "Cars & Bikes", nameUr: "گاڑیاں اور بائیکس", slug: "vehicles", icon: faCar, path: "/vehicles", count: "9,600+", desc: "Toyota, Honda, Suzuki cars and high-power bikes" },
  { id: 8, nameEn: "Deals & Discounts", nameUr: "ڈیلز اور ڈسکاؤنٹ", slug: "deals", icon: faTag, path: "/deals", count: "1,200+", desc: "Exclusive promo codes, food platters & flash sales" },
  { id: 9, nameEn: "Education", nameUr: "تعلیم", slug: "education", icon: faGraduationCap, path: "/services?cat=education", count: "2,100+", desc: "Tutors, academies, universities & training centers" },
  { id: 10, nameEn: "Healthcare", nameUr: "صحت و معالجہ", slug: "healthcare", icon: faHeartPulse, path: "/services?cat=healthcare", count: "1,900+", desc: "Clinics, diagnostic labs, hospitals & pharmacies" },
  { id: 11, nameEn: "Hotels & Stay", nameUr: "ہوٹل اور سیاحت", slug: "hotels", icon: faHotel, path: "/businesses?cat=hotels", count: "850+", desc: "Luxury resorts, guest houses in Northern areas" },
  { id: 12, nameEn: "Freelancers", nameUr: "فری لانسرز", slug: "freelancers", icon: faLaptopCode, path: "/services?cat=tech", count: "4,300+", desc: "UI/UX, web developers, graphic designers & marketers" }
];
