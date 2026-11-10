import { CITIES } from './cities';
import { BUSINESSES } from './businesses';
import { RESTAURANTS } from './restaurants';
import { SERVICES } from './services';
import { PRODUCTS } from './products';
import { DEALS } from './deals';

export const PAK_CITY_AREAS = {
  gujranwala: ["Satellite Town", "Model Town", "DC Colony", "Civil Lines", "Peoples Colony", "Wapda Town", "Master City", "G.T. Road"],
  lahore: ["Gulberg III", "DHA Phase 5", "Bahria Town", "Johar Town", "Model Town", "Mall Road", "MM Alam Road", "Cantt"],
  karachi: ["Clifton Block 4", "DHA Phase 6", "Gulshan-e-Iqbal", "Saddar", "Tariq Road", "North Nazimabad", "PECHS"],
  islamabad: ["Blue Area", "Sector F-6", "Sector F-7", "Sector F-10", "Sector G-11", "DHA Islamabad", "Bahria Enclave"],
  rawalpindi: ["Saddar", "Bahria Town Phase 7", "Satellite Town", "Commercial Market", "Chaklala Scheme III", "Peshawar Road"],
  faisalabad: ["D Ground Peoples Colony", "Kohinoor City", "Jaranwala Road", "Clock Tower Bazaar", "Susan Road", "Madina Town"],
  sialkot: ["Paris Road", "Cantt Commercial", "Kashmir Road", "Defence Road", "Khadim Ali Road", "Rangpura"],
  multan: ["Gulgasht Colony", "Bosan Road", "Cantt Officers Colony", "Nawan Shehr", "Shah Rukn-e-Alam", "Mall of Multan"],
  peshawar: ["University Road", "Saddar Cantt", "Hayatabad Phase 3", "Karkhano Market", "City Circular Road"],
  quetta: ["Jinnah Road", "Shahrah-e-Iqbal", "Cantt Zarghoon Road", "Model Town", "Samungli Road"],
  hyderabad: ["Auto Bhan Road", "Saddar Cantt", "Latifabad Unit 7", "Qasimabad", "Thandi Sarak"],
  abbottabad: ["Supply Bazaar", "Mandian", "Cantt Mall Road", "Kakul Road", "Mansehra Road"],
  bahawalpur: ["Model Town A", "Noor Mahal Road", "Circular Road", "Commercial Area Cantt", "Satellite Town"],
  sargodha: ["Satellite Town", "University Road", "Club Road", "Fatima Jinnah Road", "Cantt"],
  swat: ["Mingora Bazaar", "Saidu Sharif", "Fizagat", "Madyan Road", "Kalam Valley Hub"],
  gwadar: ["Marine Drive", "New Town Sector 4", "Airport Road", "Padizer Bay Commercial"],
  skardu: ["Hussainabad", "Main Bazaar Skardu", "Airport Road", "Shangrila Hub"]
};

export function getCityAreas(citySlugOrName) {
  const key = (citySlugOrName || '').toLowerCase().replace(/\s+/g, '-');
  return PAK_CITY_AREAS[key] || [
    "Main Boulevard",
    "Model Town",
    "Commercial Center",
    "Civil Lines",
    "Satellite Town",
    "Cantt Area"
  ];
}

export function generateCityProfile(citySlugOrName) {
  const key = (citySlugOrName || '').toLowerCase().replace(/\s+/g, '-');
  const matched = CITIES.find(
    c => c.slug.toLowerCase() === key || c.nameEn.toLowerCase() === key || c.nameUr === citySlugOrName
  ) || {
    id: 99,
    nameEn: citySlugOrName ? citySlugOrName.charAt(0).toUpperCase() + citySlugOrName.slice(1) : "Gujranwala",
    nameUr: "پاکستان کا شہر",
    slug: key || "gujranwala",
    province: "Punjab",
    count: 1250,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400"
  };

  const cityName = matched.nameEn;
  const areas = getCityAreas(key).map((a, idx) => ({
    id: idx + 1,
    name_en: a,
    name_ur: a,
    postal_code: `${50000 + idx * 10}`,
    is_popular: idx < 3
  }));

  // Match or generate businesses for this city
  const cityBiz = BUSINESSES.filter(b => b.city.toLowerCase() === cityName.toLowerCase());
  const businesses = cityBiz.length > 0 ? cityBiz : [
    {
      id: 801,
      name: `${cityName} Solar & Electronics Mart`,
      slug: `${matched.slug}-solar-electronics-mart`,
      tagline: "Original Inverters, Tier-1 Solar Panels & Home Appliances",
      description: `Leading electronics showroom in ${cityName} providing solar inverters, smart TVs, and kitchen appliances with official warranty.`,
      category: "Electronics & Appliances",
      city: cityName,
      area: areas[0].name_en,
      address: `Shop 10-12, Commercial Plaza, ${areas[0].name_en}, ${cityName}`,
      phone: "0300-7654321",
      whatsapp: "+923007654321",
      email: `contact@${matched.slug}solar.pk`,
      website: `https://${matched.slug}solar.pk`,
      logo: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=150",
      coverImage: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1000",
      rating: 4.9,
      reviewCount: 94,
      isVerified: true,
      isFeatured: true,
      isOpen: true,
      priceLevel: "$$"
    },
    {
      id: 802,
      name: `Al-Rehman Designer Boutique (${cityName})`,
      slug: `${matched.slug}-al-rehman-boutique`,
      tagline: "Exclusive Pure Lawn, Chiffon & Party Wear Pret",
      description: `Premier designer boutique in ${cityName} offering unstitched fabrics, festive wear, and luxury pret collections.`,
      category: "Fashion & Clothing",
      city: cityName,
      area: areas[1]?.name_en || areas[0].name_en,
      address: `Main Market, Near Clock Square, ${cityName}`,
      phone: "0321-4567890",
      whatsapp: "+923214567890",
      logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150",
      coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000",
      rating: 4.8,
      reviewCount: 68,
      isVerified: true,
      isFeatured: false,
      isOpen: true,
      priceLevel: "$$"
    },
    {
      id: 803,
      name: `${cityName} Enterprise Tech Solutions`,
      slug: `${matched.slug}-enterprise-tech-solutions`,
      tagline: "Web Development, POS & Digital Marketing House",
      description: `Modern digital agency in ${cityName} crafting scalable software, e-commerce stores, and high-impact SEO campaigns.`,
      category: "IT & Software",
      city: cityName,
      area: areas[2]?.name_en || areas[0].name_en,
      address: `Suite 404, Tech Plaza, ${cityName}`,
      phone: "0333-8765432",
      whatsapp: "+923338765432",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150",
      coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
      rating: 4.9,
      reviewCount: 47,
      isVerified: true,
      isFeatured: true,
      isOpen: true,
      priceLevel: "$$$"
    }
  ];

  // Match or generate restaurants
  const cityRest = RESTAURANTS.filter(r => r.city.toLowerCase() === cityName.toLowerCase());
  const restaurants = cityRest.length > 0 ? cityRest : [
    {
      id: 901,
      name: `Shinwari Charcoal Karahi & Dera (${cityName})`,
      slug: `${matched.slug}-shinwari-charcoal-karahi`,
      cuisine: "Shinwari Mutton Karahi, BBQ & Sajji",
      city: cityName,
      area: areas[0].name_en,
      address: `Main Food Street, ${areas[0].name_en}, ${cityName}`,
      phone: "0301-5556677",
      whatsapp: "+923015556677",
      priceLevel: "$$",
      rating: 4.9,
      reviewCount: 168,
      isOpen: true,
      deliveryAvailable: true,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
      coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
    },
    {
      id: 902,
      name: `The Royal Gourmet Cafe & Burgers`,
      slug: `${matched.slug}-royal-gourmet-cafe`,
      cuisine: "Smashed Beef Burgers, Shakes & Coffee",
      city: cityName,
      area: areas[1]?.name_en || areas[0].name_en,
      address: `Civic Center, Block C, ${cityName}`,
      phone: "0322-9988776",
      whatsapp: "+923229988776",
      priceLevel: "$$",
      rating: 4.7,
      reviewCount: 92,
      isOpen: true,
      deliveryAvailable: true,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      coverImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    }
  ];

  // Match or generate services
  const cityServ = SERVICES.filter(s => s.city.toLowerCase() === cityName.toLowerCase());
  const services = cityServ.length > 0 ? cityServ : [
    {
      id: 951,
      name: `Certified Residential Electrician & Solar Installer`,
      slug: `${matched.slug}-certified-electrician-solar`,
      category: "Electrician",
      provider: `${cityName} Expert Electricians`,
      priceStartsFrom: 1200,
      experienceYears: 9,
      city: cityName,
      area: areas[0].name_en,
      phone: "0302-1234567",
      whatsapp: "+923021234567",
      rating: 4.9,
      reviewCount: 62,
      isAvailable: true,
      isVerified: true,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
      description: "DB box dressing, inverter backup wiring, short circuit diagnostics, and solar panel mounting."
    },
    {
      id: 952,
      name: `Master Inverter AC Chemical Cleaning & Gas Refilling`,
      slug: `${matched.slug}-inverter-ac-cleaning-gas`,
      category: "AC Technician",
      provider: `${cityName} HVAC Care`,
      priceStartsFrom: 2000,
      experienceYears: 7,
      city: cityName,
      area: areas[1]?.name_en || areas[0].name_en,
      phone: "0313-7654321",
      whatsapp: "+923137654321",
      rating: 4.8,
      reviewCount: 74,
      isAvailable: true,
      isVerified: true,
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800",
      description: "High-pressure jet wash, R410A refrigerant top-up, indoor blower cleansing, and capacitor replacement."
    }
  ];

  // Jobs
  const jobs = [
    {
      id: 971,
      title: `Branch Sales Manager (${cityName})`,
      slug: `${matched.slug}-branch-sales-manager`,
      company_name: `${cityName} Commercial Trading Group`,
      category: "Sales & Marketing",
      city: cityName,
      salary_range: "PKR 60,000 - 90,000",
      job_type: "Full-time",
      experience_level: "2-4 Years",
      deadline: "Open until filled"
    },
    {
      id: 972,
      title: `Accountant & Billing Executive`,
      slug: `${matched.slug}-accountant-billing-executive`,
      company_name: "Al-Madina Retail Network",
      category: "Accounts & Finance",
      city: cityName,
      salary_range: "PKR 45,000 - 65,000",
      job_type: "Full-time",
      experience_level: "1-2 Years",
      deadline: "Urgent Requirement"
    }
  ];

  // Properties
  const properties = [
    {
      id: 981,
      title: `5 Marla Luxury Modern House in ${areas[0].name_en}`,
      slug: `${matched.slug}-5-marla-luxury-house`,
      city: cityName,
      area: areas[0].name_en,
      price: 15500000,
      property_type: "House",
      size: "5 Marla",
      bedrooms: 3,
      bathrooms: 3,
      image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
    },
    {
      id: 982,
      title: `10 Marla Prime Residential Plot (${cityName})`,
      slug: `${matched.slug}-10-marla-prime-plot`,
      city: cityName,
      area: areas[1]?.name_en || areas[0].name_en,
      price: 24000000,
      property_type: "Plot",
      size: "10 Marla",
      image_url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
    }
  ];

  // Deals
  const deals = [
    {
      id: 991,
      title: `Special Family Feast BBQ Platter - 20% OFF`,
      slug: `${matched.slug}-special-family-feast-deal`,
      city: cityName,
      original_price: 4800,
      discounted_price: 3840,
      discount_percentage: 20,
      coupon_code: `${matched.slug.toUpperCase().slice(0, 4)}20`,
      image_url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
    }
  ];

  // Online OSM places
  const online_places = [
    {
      name: `Al-Madina Charcoal Karahi & Grill (${cityName})`,
      address: `Main Commercial Boulevard, ${cityName}`,
      city: cityName,
      category: "restaurant",
      latitude: 31.52,
      longitude: 74.35
    },
    {
      name: `Habib Bank Limited (HBL) - Main Branch`,
      address: `Bank Square, Circular Road, ${cityName}`,
      city: cityName,
      category: "bank",
      latitude: 31.53,
      longitude: 74.36
    },
    {
      name: `${cityName} Civil & District General Hospital`,
      address: `Hospital Road, ${cityName}`,
      city: cityName,
      category: "hospital",
      latitude: 31.54,
      longitude: 74.37
    },
    {
      name: `Meezan Bank Islamic Financial Services`,
      address: `Commercial Market, ${cityName}`,
      city: cityName,
      category: "bank",
      latitude: 31.55,
      longitude: 74.38
    },
    {
      name: `Broadway Pizza & Burger Joint`,
      address: `Mall Road, ${cityName}`,
      city: cityName,
      category: "restaurant",
      latitude: 31.56,
      longitude: 74.39
    }
  ];

  return {
    id: matched.id,
    name_en: cityName,
    name_ur: matched.nameUr,
    slug: matched.slug,
    province: matched.province,
    image_url: matched.image,
    is_popular: true,
    tagline_en: `Discover the Best of ${cityName} - Businesses, Dining & Services`,
    tagline_ur: `${matched.nameUr} میں تصدیق شدہ کاروبار، بہترین کھانے اور سروسز`,
    wiki_summary: `${cityName} is one of Pakistan's prominent commercial, cultural, and industrial urban centers with vibrant local markets, quality dining spots, and skilled workforce.`,
    is_online_live: true,
    online_places_count: online_places.length,
    online_places,
    areas,
    stats: {
      businesses: Math.max(businesses.length, 12),
      restaurants: Math.max(restaurants.length, 8),
      services: Math.max(services.length, 6),
      jobs: Math.max(jobs.length, 4),
      properties: Math.max(properties.length, 7),
      vehicles: 9,
      deals: Math.max(deals.length, 3),
      total: 45
    },
    featured: {
      businesses,
      restaurants,
      services,
      jobs,
      properties,
      deals,
      online_places
    }
  };
}
