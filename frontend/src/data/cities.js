// Complete All Pakistan Cities Dataset (Covering all provinces, districts, divisions & territories)
export const CITIES = [
  // ═══════════════════════════════════════════════════════════
  // 1. PUNJAB (61 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 1,
    nameEn: "Lahore", name_en: "Lahore",
    nameUr: "لاہور", name_ur: "لاہور",
    slug: "lahore", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Heart of Pakistan & Cultural Capital", tagline_ur: "پاکستان کا دل اور ثقافتی دارالحکومت",
    population: "13M+", count: 4850,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: true, isCapital: true
  },
  {
    id: 2,
    nameEn: "Gujranwala", name_en: "Gujranwala",
    nameUr: "گوجرانوالہ", name_ur: "گوجرانوالہ",
    slug: "gujranwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Wrestlers & Industrial Hub", tagline_ur: "پہلوانوں کا شہر اور صنعتی مرکز",
    population: "2.3M+", count: 1420,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: true
  },
  {
    id: 3,
    nameEn: "Faisalabad", name_en: "Faisalabad",
    nameUr: "فیصل آباد", name_ur: "فیصل آباد",
    slug: "faisalabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Manchester of Pakistan & Textile Capital", tagline_ur: "پاکستان کا مانچسٹر اور ٹیکسٹائل کیپیٹل",
    population: "3.5M+", count: 1890,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: true
  },
  {
    id: 4,
    nameEn: "Rawalpindi", name_en: "Rawalpindi",
    nameUr: "راولپنڈی", name_ur: "راولپنڈی",
    slug: "rawalpindi", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Twin City & Historic Garrison Town", tagline_ur: "جڑواں شہر اور تاریخی گیریژن ٹاؤن",
    population: "2.2M+", count: 2450,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: true
  },
  {
    id: 5,
    nameEn: "Multan", name_en: "Multan",
    nameUr: "ملتان", name_ur: "ملتان",
    slug: "multan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Saints & Blue Pottery", tagline_ur: "اولیاء کرام کا شہر اور نیلی کاشی گری",
    population: "2.1M+", count: 980,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: true
  },
  {
    id: 6,
    nameEn: "Sialkot", name_en: "Sialkot",
    nameUr: "سیالکوٹ", name_ur: "سیالکوٹ",
    slug: "sialkot", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Global Sports Goods & Surgical Export Hub", tagline_ur: "عالمی کھیلوں کے سامان اور سرجیکل ایکسپورٹ کا گڑھ",
    population: "1.1M+", count: 1120,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: true
  },
  {
    id: 7,
    nameEn: "Gujrat", name_en: "Gujrat",
    nameUr: "گجرات", name_ur: "گجرات",
    slug: "gujrat", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Ceramics, Furniture & Electric Fan Capital", tagline_ur: "سیرامکس، فرنیچر اور الیکٹرک پنکھا مینوفیکچرنگ",
    population: "450K+", count: 640,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 8,
    nameEn: "Bahawalpur", name_en: "Bahawalpur",
    nameUr: "بہاولپور", name_ur: "بہاولپور",
    slug: "bahawalpur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Palaces, Nawabs & Noor Mahal", tagline_ur: "محلات، نوابوں اور نور محل کا شہر",
    population: "850K+", count: 420,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: true
  },
  {
    id: 9,
    nameEn: "Sargodha", name_en: "Sargodha",
    nameUr: "سرگودھا", name_ur: "سرگودھا",
    slug: "sargodha", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Eagles & World Citrus Capital", tagline_ur: "شاہینوں کا شہر اور کینو مالٹے کا دارالحکومت",
    population: "750K+", count: 390,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 10,
    nameEn: "Sheikhupura", name_en: "Sheikhupura",
    nameUr: "شیخوپورہ", name_ur: "شیخوپورہ",
    slug: "sheikhupura", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Hiran Minar & Rice Mills Center", tagline_ur: "تاریخی ہرن مینار اور رائس ملز مرکز",
    population: "520K+", count: 280,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 11,
    nameEn: "Jhelum", name_en: "Jhelum",
    nameUr: "جہلم", name_ur: "جہلم",
    slug: "jhelum", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Soldiers & Rohtas Fort Heritage", tagline_ur: "شہداء و غازیوں کا شہر اور قلعہ روہتاس",
    population: "210K+", count: 310,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 12,
    nameEn: "Sahiwal", name_en: "Sahiwal",
    nameUr: "ساہیوال", name_ur: "ساہیوال",
    slug: "sahiwal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Agricultural Heartland & Harappa Ancient Civilization", tagline_ur: "زرعی مرکز اور قدیم ہڑپہ تہذیب",
    population: "420K+", count: 210,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 13,
    nameEn: "Rahim Yar Khan", name_en: "Rahim Yar Khan",
    nameUr: "رحیم یار خان", name_ur: "رحیم یار خان",
    slug: "rahim-yar-khan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Southern Punjab Commercial & Cotton Gateway", tagline_ur: "جنوبی پنجاب کا تجارتی اور کپاس کا گیٹ وے",
    population: "500K+", count: 350,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 14,
    nameEn: "Dera Ghazi Khan", name_en: "Dera Ghazi Khan",
    nameUr: "ڈیرہ غازی خان", name_ur: "ڈیرہ غازی خان",
    slug: "dera-ghazi-khan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Gateway to Fort Munro & Baloch Tribal Junction", tagline_ur: "فورٹ منرو اور قبائلی سنگم کا گیٹ وے",
    population: "480K+", count: 240,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 15,
    nameEn: "Kasur", name_en: "Kasur",
    nameUr: "قصور", name_ur: "قصور",
    slug: "kasur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Bulleh Shah, Leathercraft & Kasuri Methi", tagline_ur: "حضرت بابا بلھے شاہ، لیدر اور قصوری میتھی کا شہر",
    population: "390K+", count: 200,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 16,
    nameEn: "Okara", name_en: "Okara",
    nameUr: "اوکاڑہ", name_ur: "اوکاڑہ",
    slug: "okara", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Dairy Farms & Agriculture Produce Capital", tagline_ur: "ڈیری فارمز اور زرعی اجناس کا صدر مقام",
    population: "400K+", count: 175,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 17,
    nameEn: "Wazirabad", name_en: "Wazirabad",
    nameUr: "وزیرآباد", name_ur: "وزیرآباد",
    slug: "wazirabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Global Cutlery, Knives & Kitchenware City", tagline_ur: "کٹلری، چاقو اور لوہے کی صنعت کا عالمی مرکز",
    population: "160K+", count: 190,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 18,
    nameEn: "Chakwal", name_en: "Chakwal",
    nameUr: "چکوال", name_ur: "چکوال",
    slug: "chakwal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Land of Valour, Katas Raj & Peanuts", tagline_ur: "کٹاس راج اور مونگ پھلی کی زرخیز وادی",
    population: "170K+", count: 165,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 19,
    nameEn: "Attock", name_en: "Attock",
    nameUr: "اٹک", name_ur: "اٹک",
    slug: "attock", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Indus Crossing & Oil Refineries", tagline_ur: "دریائے سندھ کا سنگم اور تاریخی قلعہ",
    population: "180K+", count: 160,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 20,
    nameEn: "Mandi Bahauddin", name_en: "Mandi Bahauddin",
    nameUr: "منڈی بہاؤالدین", name_ur: "منڈی بہاؤالدین",
    slug: "mandi-bahauddin", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Grain Mandi & Thriving Diaspora Hub", tagline_ur: "غلہ منڈی اور اوورسیز پاکستانیوں کا مرکز",
    population: "230K+", count: 155,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 21,
    nameEn: "Jhang", name_en: "Jhang",
    nameUr: "جھنگ", name_ur: "جھنگ",
    slug: "jhang", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Land of Heer Ranjha & Cotton Ginning", tagline_ur: "ہیر رانجھا کی نگری اور کاٹن جننگ",
    population: "450K+", count: 210,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 22,
    nameEn: "Chiniot", name_en: "Chiniot",
    nameUr: "چنیوٹ", name_ur: "چنیوٹ",
    slug: "chiniot", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "World Renowned Handcrafted Wooden Furniture", tagline_ur: "لکڑی کے بے مثال فرنیچر کا عالمی گڑھ",
    population: "280K+", count: 230,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 23,
    nameEn: "Kamoke", name_en: "Kamoke",
    nameUr: "کامونکی", name_ur: "کامونکی",
    slug: "kamoke", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous Basmati Rice Mandi of Asia", tagline_ur: "ایشیا کی مشہور باسمتی چاول منڈی",
    population: "260K+", count: 140,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 24,
    nameEn: "Hafizabad", name_en: "Hafizabad",
    nameUr: "حافظ آباد", name_ur: "حافظ آباد",
    slug: "hafizabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Rice City of Pakistan", tagline_ur: "چاول کی عالمی مارکیٹ اور فیکٹریاں",
    population: "290K+", count: 150,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 25,
    nameEn: "Burewala", name_en: "Burewala",
    nameUr: "بورے والا", name_ur: "بورے والا",
    slug: "burewala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Agro Industrial & Textile Center", tagline_ur: "بڑا زرعی اور ٹیکسٹائل کا مرکز",
    population: "250K+", count: 140,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 26,
    nameEn: "Khanewal", name_en: "Khanewal",
    nameUr: "خانیوال", name_ur: "خانیوال",
    slug: "khanewal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Railway Junction & Cotton Heartland", tagline_ur: "ریلوے جنکشن اور کپاس کا گڑھ",
    population: "260K+", count: 130,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 27,
    nameEn: "Muzaffargarh", name_en: "Muzaffargarh",
    nameUr: "مظفر گڑھ", name_ur: "مظفر گڑھ",
    slug: "muzaffargarh", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Land of Mangoes, Sugar & Power Hub", tagline_ur: "آموں، شوگر ملز اور پاور پلانٹس کی سرزمین",
    population: "240K+", count: 125,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 28,
    nameEn: "Murree", name_en: "Murree",
    nameUr: "مری", name_ur: "مری",
    slug: "murree", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Queen of the Hills & Premier Tourism Resort", tagline_ur: "ملکہ کوہسار اور سیاحتی جنت",
    population: "100K+", count: 320,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 29,
    nameEn: "Taxila", name_en: "Taxila",
    nameUr: "ٹیکسلا", name_ur: "ٹیکسلا",
    slug: "taxila", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "UNESCO World Heritage Gandhara Civilization & Heavy Industry", tagline_ur: "یونیسکو گندھارا تہذیب اور ہیوی مکینیکل کمپلیکس",
    population: "150K+", count: 160,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 30,
    nameEn: "Mianwali", name_en: "Mianwali",
    nameUr: "میانوالی", name_ur: "میانوالی",
    slug: "mianwali", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Chashma Barrage, Power Plants & Minerals", tagline_ur: "چشمہ بیراج اور توانائی و معدنیات کا گڑھ",
    population: "130K+", count: 120,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 31,
    nameEn: "Vehari", name_en: "Vehari",
    nameUr: "وہاڑی", name_ur: "وہاڑی",
    slug: "vehari", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "King of Cotton Crop in Pakistan", tagline_ur: "کپاس کی پیداوار کا زرخیز شہر",
    population: "150K+", count: 110,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 32,
    nameEn: "Bahawalnagar", name_en: "Bahawalnagar",
    nameUr: "بہاولنگر", name_ur: "بہاولنگر",
    slug: "bahawalnagar", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Fertile Border Oasis & Agricultural Market", tagline_ur: "زرخیز بارڈر ایریا اور اناج منڈی",
    population: "165K+", count: 95,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 33,
    nameEn: "Pakpattan", name_en: "Pakpattan",
    nameUr: "پاکپتن", name_ur: "پاکپتن",
    slug: "pakpattan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Spiritual Shrine of Baba Farid Ganjshakar", tagline_ur: "حضرت بابا فرید الدین گنج شکر کا دربار",
    population: "180K+", count: 115,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 34,
    nameEn: "Toba Tek Singh", name_en: "Toba Tek Singh",
    nameUr: "ٹوبہ ٹیک سنگھ", name_ur: "ٹوبہ ٹیک سنگھ",
    slug: "toba-tek-singh", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Citrus Orchards & Famous Literature Town", tagline_ur: "باغات اور ادبی شہرت کا حامل شہر",
    population: "100K+", count: 90,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 35,
    nameEn: "Daska", name_en: "Daska",
    nameUr: "ڈسکہ", name_ur: "ڈسکہ",
    slug: "daska", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Agri Machinery, Engineering & Flour Mills", tagline_ur: "زرعی انجینئرنگ اور مکینیکل اوزار",
    population: "175K+", count: 130,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 36,
    nameEn: "Gojra", name_en: "Gojra",
    nameUr: "گوجرہ", name_ur: "گوجرہ",
    slug: "gojra", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Nursery of Pakistan National Hockey", tagline_ur: "قومی ہاکی کھلاڑیوں کی نرسری",
    population: "170K+", count: 85,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 37,
    nameEn: "Layyah", name_en: "Layyah",
    nameUr: "لیہ", name_ur: "لیہ",
    slug: "layyah", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Thal Desert Border & Sugar Mills Town", tagline_ur: "تھل صحرائی سنگم اور شوگر انڈسٹری",
    population: "130K+", count: 80,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 38,
    nameEn: "Lodhran", name_en: "Lodhran",
    nameUr: "لودھراں", name_ur: "لودھراں",
    slug: "lodhran", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Cotton & Oilseed Agricultural Center", tagline_ur: "کپاس اور روغنی بیج کا زرعی مرکز",
    population: "120K+", count: 75,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 39,
    nameEn: "Kot Addu", name_en: "Kot Addu",
    nameUr: "کوٹ ادو", name_ur: "کوٹ ادو",
    slug: "kot-addu", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "KAPCO Thermal Power Plant City", tagline_ur: "کپکو پاور جنریشن اور انڈسٹریل زون",
    population: "135K+", count: 85,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 40,
    nameEn: "Talagang", name_en: "Talagang",
    nameUr: "تلہ گنگ", name_ur: "تلہ گنگ",
    slug: "talagang", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Land of Soldiers & Traditional Peanuts", tagline_ur: "فوجی جوانوں کی سرزمین اور چکوال پی نٹس",
    population: "70K+", count: 65,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 41,
    nameEn: "Kot Radha Kishan", name_en: "Kot Radha Kishan",
    nameUr: "کوٹ رادھا کشن", name_ur: "کوٹ رادھا کشن",
    slug: "kot-radha-kishan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Agricultural Hub in Kasur District", tagline_ur: "ضلع قصور کا تاریخی زرعی و تجارتی قصبہ",
    population: "160K+", count: 120,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 42,
    nameEn: "Bhalwal", name_en: "Bhalwal",
    nameUr: "بھلوال", name_ur: "بھلوال",
    slug: "bhalwal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Kinnow & Citrus Fruit Capital of Pakistan", tagline_ur: "پاکستان کا کینو اور سٹرس دارالحکومت",
    population: "135K+", count: 150,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 43,
    nameEn: "Arifwala", name_en: "Arifwala",
    nameUr: "عارف والا", name_ur: "عارف والا",
    slug: "arifwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Grain & Agricultural Trading City of Pakpattan", tagline_ur: "پاکپتن کا پررونق تجارتی و زرعی مرکز",
    population: "190K+", count: 170,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 44,
    nameEn: "Pattoki", name_en: "Pattoki",
    nameUr: "پتوکی", name_ur: "پتوکی",
    slug: "pattoki", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "City of Flowers & Largest Plant Nurseries of Asia", tagline_ur: "پھولوں اور پودوں کی نرسریوں کا مشہور ترین شہر",
    population: "120K+", count: 210,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 45,
    nameEn: "Hasan Abdal", name_en: "Hasan Abdal",
    nameUr: "حسن ابدال", name_ur: "حسن ابدال",
    slug: "hasan-abdal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Gurdwara Panja Sahib & Mughal Heritage Town", tagline_ur: "گردوارہ پنجہ صاحب اور مغلیہ تاریخی ورثہ",
    population: "95K+", count: 130,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 46,
    nameEn: "Wah Cantt", name_en: "Wah Cantt",
    nameUr: "واہ کینٹ", name_ur: "واہ کینٹ",
    slug: "wah-cantt", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Ordnance Capital & Cleanest City of Pakistan", tagline_ur: "دفاعی صنعت، اعلیٰ تعلیم اور صاف ستھرا شہر",
    population: "380K+", count: 340,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: true
  },
  {
    id: 47,
    nameEn: "Mian Channu", name_en: "Mian Channu",
    nameUr: "میاں چنوں", name_ur: "میاں چنوں",
    slug: "mian-channu", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Agricultural Machinery Hub & Olympic Champion Roots", tagline_ur: "زرعی مشینری کی صنعت اور اسپورٹس ہیرو کی سرزمین",
    population: "150K+", count: 160,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 48,
    nameEn: "Chichawatni", name_en: "Chichawatni",
    nameUr: "چیچہ وطنی", name_ur: "چیچہ وطنی",
    slug: "chichawatni", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Forest Reserve & Thriving Cattle Markets", tagline_ur: "قدیم جنگلاتی علاقہ اور وسیع مویشی منڈی",
    population: "160K+", count: 140,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 49,
    nameEn: "Ahmedpur East", name_en: "Ahmedpur East",
    nameUr: "احمد پور شرقیہ", name_ur: "احمد پور شرقیہ",
    slug: "ahmedpur-east", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Gateway to Derawar Fort & Cholistan Desert", tagline_ur: "قلعہ ڈیراور اور صحرائے چولستان کی تاریخی گزرگاہ",
    population: "170K+", count: 130,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 50,
    nameEn: "Shujabad", name_en: "Shujabad",
    nameUr: "شجاع آباد", name_ur: "شجاع آباد",
    slug: "shujabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "World Famous Chaunsa Mango Orchards & Historic Wall", tagline_ur: "میٹھے چونسا آموں کے باغات اور قدیم فصیل",
    population: "110K+", count: 115,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 51,
    nameEn: "Kamalia", name_en: "Kamalia",
    nameUr: "کمالیہ", name_ur: "کمالیہ",
    slug: "kamalia", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Heritage Handloom Khaddar Fabric & Poultry Hub", tagline_ur: "مشہورِ زمانہ کمالیہ کھدر اور مرغی بانی کی صنعت",
    population: "140K+", count: 155,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 52,
    nameEn: "Jaranwala", name_en: "Jaranwala",
    nameUr: "جڑانوالہ", name_ur: "جڑانوالہ",
    slug: "jaranwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Grain Market & Agro-Industrial Extension of Faisalabad", tagline_ur: "زرعی غلہ منڈی اور ٹیکسٹائل انڈسٹری",
    population: "210K+", count: 190,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 53,
    nameEn: "Sambrial", name_en: "Sambrial",
    nameUr: "سمبڑیال", name_ur: "سمبڑیال",
    slug: "sambrial", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Sialkot Dry Port & International Airport Gateway", tagline_ur: "سیالکوٹ ڈرائی پورٹ اور بین الاقوامی ایئرپورٹ روٹ",
    population: "115K+", count: 165,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 54,
    nameEn: "Jalalpur Jattan", name_en: "Jalalpur Jattan",
    nameUr: "جلالپور جٹاں", name_ur: "جلالپور جٹاں",
    slug: "jalalpur-jattan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Kashmiri Shawls & Traditional Handloom Hub", tagline_ur: "کشمیری شالوں اور دستی کھڈی کے کپڑوں کا شہر",
    population: "96K+", count: 120,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 55,
    nameEn: "Taunsa Sharif", name_en: "Taunsa Sharif",
    nameUr: "تونسہ شریف", name_ur: "تونسہ شریف",
    slug: "taunsa-sharif", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Sufi Shrine of Khwaja Suleman & Indus Barrage", tagline_ur: "خواجہ شاہ سلیمان تونسوی کا دربار اور بیراج",
    population: "140K+", count: 110,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 56,
    nameEn: "Kharian", name_en: "Kharian",
    nameUr: "کھاریاں", name_ur: "کھاریاں",
    slug: "kharian", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Little Norway of Pakistan & Modern Garrison City", tagline_ur: "ناروے والے پاکستانیوں کا شہر اور جدید کینٹ",
    population: "130K+", count: 195,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 57,
    nameEn: "Shakargarh", name_en: "Shakargarh",
    nameUr: "شکرگڑھ", name_ur: "شکرگڑھ",
    slug: "shakargarh", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Bordering Ravi River & Fertile Fields of Narowal", tagline_ur: "دریائے راوی سے متصل سرسبز و زرخیز علاقہ",
    population: "110K+", count: 105,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 58,
    nameEn: "Pind Dadan Khan", name_en: "Pind Dadan Khan",
    nameUr: "پنڈ دادن خان", name_ur: "پنڈ دادن خان",
    slug: "pind-dadan-khan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Khewra Salt Mines & Historic Salt Range", tagline_ur: "دنیا کی دوسری بڑی کھیوڑہ نمک کی کانوں کا شہر",
    population: "85K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 59,
    nameEn: "Haroonabad", name_en: "Haroonabad",
    nameUr: "ہارون آباد", name_ur: "ہارون آباد",
    slug: "haroonabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Cotton & Mustard Trading Hub of Bahawalnagar", tagline_ur: "بہاولنگر کی اہم کپاس اور سرسوں کی منڈی",
    population: "135K+", count: 125,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 60,
    nameEn: "Chishtian", name_en: "Chishtian",
    nameUr: "چشتیاں", name_ur: "چشتیاں",
    slug: "chishtian", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Shrine of Taj Sarwar Chishti & Thriving Grain Trade", tagline_ur: "صوفی ورثہ اور جنوبی پنجاب کی بڑی اناج منڈی",
    population: "165K+", count: 145,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 61,
    nameEn: "Liaquatpur", name_en: "Liaquatpur",
    nameUr: "لیاقت پور", name_ur: "لیاقت پور",
    slug: "liaquatpur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Cotton & Wheat Heartland on Main Railway Line", tagline_ur: "کپاس اور گندم کا اہم زرعی مرکز",
    population: "120K+", count: 110,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  // ═══════════════════════════════════════════════════════════
  // 2. SINDH (36 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 62,
    nameEn: "Karachi", name_en: "Karachi",
    nameUr: "کراچی", name_ur: "کراچی",
    slug: "karachi", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "City of Lights & Financial Mega-Capital", tagline_ur: "روشنیوں کا شہر اور پاکستان کا معاشی دارالحکومت",
    population: "16M+", count: 6200,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
    featured: true, isCapital: true
  },
  {
    id: 63,
    nameEn: "Hyderabad", name_en: "Hyderabad",
    nameUr: "حیدرآباد", name_ur: "حیدرآباد",
    slug: "hyderabad", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "City of Winds, Glass Bangles & Bombay Bakery", tagline_ur: "ہواؤں کا شہر، کانچ کی چوڑیاں اور رابڑی",
    population: "1.9M+", count: 760,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: true
  },
  {
    id: 64,
    nameEn: "Sukkur", name_en: "Sukkur",
    nameUr: "سکھر", name_ur: "سکھر",
    slug: "sukkur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Lloyd Barrage & Upper Sindh Gateway", tagline_ur: "تاریخی سکھر بیراج اور تجارتی کوریڈور",
    population: "550K+", count: 320,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: true
  },
  {
    id: 65,
    nameEn: "Larkana", name_en: "Larkana",
    nameUr: "لاڑکانہ", name_ur: "لاڑکانہ",
    slug: "larkana", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Cradle of Mohenjo-Daro Civilization", tagline_ur: "قدیم موہنجودڑو تہذیب کا گہوارہ",
    population: "500K+", count: 240,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 66,
    nameEn: "Mirpur Khas", name_en: "Mirpur Khas",
    nameUr: "میرپور خاص", name_ur: "میرپور خاص",
    slug: "mirpur-khas", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "City of Sweet Mangoes & Thar Border", tagline_ur: "شیریں سندھڑی آموں کا شہر",
    population: "250K+", count: 190,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 67,
    nameEn: "Nawabshah", name_en: "Nawabshah",
    nameUr: "نوابشاہ", name_ur: "نوابشاہ",
    slug: "nawabshah", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Shaheed Benazirabad & Central Sindh Junction", tagline_ur: "شہید بینظیر آباد اور سندھ کا وسطی جنکشن",
    population: "300K+", count: 160,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 68,
    nameEn: "Thatta", name_en: "Thatta",
    nameUr: "ٹھٹھہ", name_ur: "ٹھٹھہ",
    slug: "thatta", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Ancient Makli Necropolis & Shah Jahan Mosque", tagline_ur: "تاریخی مکلی قبرستان اور شاہجہانی مسجد",
    population: "220K+", count: 90,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 69,
    nameEn: "Jacobabad", name_en: "Jacobabad",
    nameUr: "جیکب آباد", name_ur: "جیکب آباد",
    slug: "jacobabad", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Railway & Airbase Junction", tagline_ur: "تاریخی ہوائی اڈہ اور ٹرین جنکشن",
    population: "200K+", count: 80,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 70,
    nameEn: "Shikarpur", name_en: "Shikarpur",
    nameUr: "شکارپور", name_ur: "شکارپور",
    slug: "shikarpur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Central Asian Trade Gateway & Pickles", tagline_ur: "تاریخی تجارتی دروازہ اور مشہور اچار",
    population: "200K+", count: 110,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 71,
    nameEn: "Khairpur", name_en: "Khairpur",
    nameUr: "خیرپور", name_ur: "خیرپور",
    slug: "khairpur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "City of Dates & Kot Diji Fort Heritage", tagline_ur: "کھجوروں کا شہر اور کوٹ ڈیجی قلعہ",
    population: "185K+", count: 130,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 72,
    nameEn: "Dadu", name_en: "Dadu",
    nameUr: "دادو", name_ur: "دادو",
    slug: "dadu", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Gorakh Hill Station Gateway & Manchhar Lake", tagline_ur: "گورکھ ہل اسٹیشن اور منچھر جھیل کا گیٹ وے",
    population: "180K+", count: 95,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 73,
    nameEn: "Tando Adam", name_en: "Tando Adam",
    nameUr: "ٹنڈو آدم", name_ur: "ٹنڈو آدم",
    slug: "tando-adam", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Major Commercial Hub of Sanghar District", tagline_ur: "سانگھڑ کا سب سے بڑا تجارتی مرکز",
    population: "155K+", count: 85,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 74,
    nameEn: "Badin", name_en: "Badin",
    nameUr: "بدین", name_ur: "بدین",
    slug: "badin", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Sugar Mills & Oil Exploration Coastal Basin", tagline_ur: "شوگر ملز اور پیٹرولیم کی تلاش کا علاقہ",
    population: "120K+", count: 70,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 75,
    nameEn: "Ghotki", name_en: "Ghotki",
    nameUr: "گھوٹکی", name_ur: "گھوٹکی",
    slug: "ghotki", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Engro Fertilizer Mega Plants & Energy Hub", tagline_ur: "اینگرو فرٹیلائزر اور گیس فیلڈز کا گڑھ",
    population: "115K+", count: 90,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 76,
    nameEn: "Kotri", name_en: "Kotri",
    nameUr: "کوٹری", name_ur: "کوٹری",
    slug: "kotri", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Industrial Hub & Historic Indus River Railway Junction", tagline_ur: "کوٹری انڈسٹریل سائٹ اور تاریخی ریلوے جنکشن",
    population: "260K+", count: 210,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 77,
    nameEn: "Jamshoro", name_en: "Jamshoro",
    nameUr: "جامشورو", name_ur: "جامشورو",
    slug: "jamshoro", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "City of Universities & Higher Education Capital", tagline_ur: "سندھ یونیورسٹی، مہران اور لیاقت میڈیکل کا شہر",
    population: "180K+", count: 175,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: true
  },
  {
    id: 78,
    nameEn: "Tando Allahyar", name_en: "Tando Allahyar",
    nameUr: "ٹنڈو الہ یار", name_ur: "ٹنڈو الہ یار",
    slug: "tando-allahyar", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Mangoes, Sugar Mills & Vibrant Cloth Bazaars", tagline_ur: "شیریں آم، شوگر ملیں اور کپڑے کی منڈیاں",
    population: "160K+", count: 140,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 79,
    nameEn: "Tando Muhammad Khan", name_en: "Tando Muhammad Khan",
    nameUr: "ٹنڈو محمد خان", name_ur: "ٹنڈو محمد خان",
    slug: "tando-muhammad-khan", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Fuleli Canal & Agricultural Sugar Heartland", tagline_ur: "پھلیلی نہر کا زرعی اور گنے کی کاشت کا مرکز",
    population: "130K+", count: 125,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 80,
    nameEn: "Umerkot", name_en: "Umerkot",
    nameUr: "عمرکوٹ", name_ur: "عمرکوٹ",
    slug: "umerkot", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Birthplace of Akbar the Great & Historic Desert Fort", tagline_ur: "مغل شہنشاہ اکبر کی جائے پیدائش اور تاریخی قلعہ",
    population: "140K+", count: 130,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 81,
    nameEn: "Kashmore", name_en: "Kashmore",
    nameUr: "کشمور", name_ur: "کشمور",
    slug: "kashmore", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Tri-Border Trade Route of Sindh, Punjab & Balochistan", tagline_ur: "تین صوبوں کا اہم ترین سرحدی تجارتی جنکشن",
    population: "150K+", count: 135,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 82,
    nameEn: "Kandhkot", name_en: "Kandhkot",
    nameUr: "کندھ کوٹ", name_ur: "کندھ کوٹ",
    slug: "kandhkot", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Kandhkot Gas Field & Thriving Grain Markets", tagline_ur: "قدرتی گیس کے ذخائر اور بڑی اناج منڈی",
    population: "125K+", count: 110,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 83,
    nameEn: "Shahdadkot", name_en: "Shahdadkot",
    nameUr: "شہداد کوٹ", name_ur: "شہداد کوٹ",
    slug: "shahdadkot", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Rice Mills Capital & Balochistan Border Link", tagline_ur: "چاول کی برآمدی صنعت اور بلوچستان بارڈر روٹ",
    population: "175K+", count: 145,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 84,
    nameEn: "Rohri", name_en: "Rohri",
    nameUr: "روہڑی", name_ur: "روہڑی",
    slug: "rohri", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Lansdowne Bridge & Major Railway Crossroads", tagline_ur: "تاریخی لینس ڈاؤن پل اور پاکستان ریلوے کا مین جنکشن",
    population: "120K+", count: 130,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 85,
    nameEn: "Moro", name_en: "Moro",
    nameUr: "مورو", name_ur: "مورو",
    slug: "moro", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Central National Highway Commercial Transit Junction", tagline_ur: "قومی شاہراہ کا مرکزی تجارتی و مسافر پڑاؤ",
    population: "115K+", count: 115,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 86,
    nameEn: "Sehwan Sharif", name_en: "Sehwan Sharif",
    nameUr: "سیہون شریف", name_ur: "سیہون شریف",
    slug: "sehwan-sharif", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Shrine of Hazrat Lal Shahbaz Qalandar & Manchar Lake", tagline_ur: "حضرت لعل شہباز قلندر کا آستانہ اور منچھر جھیل",
    population: "90K+", count: 150,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: true
  },
  {
    id: 87,
    nameEn: "Mithi", name_en: "Mithi",
    nameUr: "مٹھی", name_ur: "مٹھی",
    slug: "mithi", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Capital of Tharparkar & Emblem of Communal Harmony", tagline_ur: "تھرپارکر کا صدر مقام، بھائی چارے اور مٹھی مٹی کی سرزمین",
    population: "85K+", count: 105,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: true
  },
  {
    id: 88,
    nameEn: "Sanghar", name_en: "Sanghar",
    nameUr: "سانگھڑ", name_ur: "سانگھڑ",
    slug: "sanghar", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Heart of Hur Movement & Major Cotton Producer", tagline_ur: "حر مجاہدین کی تاریخی دھرتی اور کپاس کا بڑا مرکز",
    population: "105K+", count: 120,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 89,
    nameEn: "Shahdadpur", name_en: "Shahdadpur",
    nameUr: "شہدادپور", name_ur: "شہدادپور",
    slug: "shahdadpur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Agro-Industrial & Textile Trade City", tagline_ur: "سندھ کا قدیم تجارتی و صنعتی شہر",
    population: "140K+", count: 135,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 90,
    nameEn: "Daharki", name_en: "Daharki",
    nameUr: "ڈھرکی", name_ur: "ڈھرکی",
    slug: "daharki", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Fertilizer Manufacturing Capital & Mari Gas Fields", tagline_ur: "اینگرو کھاد پلانٹ اور ماڑی گیس فیلڈ کا صنعتی مرکز",
    population: "125K+", count: 160,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 91,
    nameEn: "Ghauspur", name_en: "Ghauspur",
    nameUr: "غوث پور", name_ur: "غوث پور",
    slug: "ghauspur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Agricultural Town in Northern Sindh Indus Plain", tagline_ur: "شمالی سندھ کا زرعی و تجارتی قصبہ",
    population: "65K+", count: 60,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 92,
    nameEn: "Naushahro Feroze", name_en: "Naushahro Feroze",
    nameUr: "نوشہرو فیروز", name_ur: "نوشہرو فیروز",
    slug: "naushahro-feroze", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "District Headquarters & Historic Educational Institutions", tagline_ur: "تاریخی ضلعی صدر مقام اور زرعی مارکیٹ",
    population: "115K+", count: 110,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 93,
    nameEn: "Matiari", name_en: "Matiari",
    nameUr: "مٹیاری", name_ur: "مٹیاری",
    slug: "matiari", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Ajrak Printing, Kashikari & HVDC Power Hub", tagline_ur: "مشہور سندھی اجرک، کاشی گری اور بجلی کا قومی حب",
    population: "95K+", count: 120,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 94,
    nameEn: "Khipro", name_en: "Khipro",
    nameUr: "کھپرو", name_ur: "کھپرو",
    slug: "khipro", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Agricultural Gateway bordering the Great Thar Desert", tagline_ur: "صحرائے تھر سے متصل زرعی منڈی",
    population: "85K+", count: 95,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 95,
    nameEn: "Hala", name_en: "Hala",
    nameUr: "ہالہ", name_ur: "ہالہ",
    slug: "hala", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Authentic Sindhi Ajrak, Jandi Woodcraft & Glazed Tiles", tagline_ur: "روایتی سندھی اجرک، جنڈی لکڑی کا کام اور نیلی ٹائلیں",
    population: "95K+", count: 140,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: false
  },
  {
    id: 96,
    nameEn: "Gambat", name_en: "Gambat",
    nameUr: "گمبٹ", name_ur: "گمبٹ",
    slug: "gambat", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "GIMS Organ Transplant Center & Healthcare Hub", tagline_ur: "ایشیا کا مشہور گمبٹ میڈیکل و ٹرانسپلانٹ سنٹر",
    population: "80K+", count: 130,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 97,
    nameEn: "Ratodero", name_en: "Ratodero",
    nameUr: "رتو ڈیرو", name_ur: "رتو ڈیرو",
    slug: "ratodero", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Commerce Town near Garhi Khuda Bakhsh", tagline_ur: "لاڑکانہ کا اہم تجارتی و تاریخی قصبہ",
    population: "95K+", count: 90,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  // ═══════════════════════════════════════════════════════════
  // 3. KHYBER PAKHTUNKHWA (34 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 98,
    nameEn: "Peshawar", name_en: "Peshawar",
    nameUr: "پشاور", name_ur: "پشاور",
    slug: "peshawar", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "City of Flowers, Qissa Khwani & Chappal Kabab", tagline_ur: "پھولوں کا شہر، قصہ خوانی اور چپلی کباب",
    population: "2.3M+", count: 870,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: true, isCapital: true
  },
  {
    id: 99,
    nameEn: "Abbottabad", name_en: "Abbottabad",
    nameUr: "ایبٹ آباد", name_ur: "ایبٹ آباد",
    slug: "abbottabad", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "City of Pines, Kakul PMA & Education Capital", tagline_ur: "چیڑ کے درختوں کا شہر اور پی ایم اے کاکول",
    population: "250K+", count: 460,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 100,
    nameEn: "Swat", name_en: "Swat",
    nameUr: "سوات", name_ur: "سوات",
    slug: "swat", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Switzerland of the East & Scenic Tourism Paradise", tagline_ur: "مشرق کا سوئٹزرلینڈ اور پرفضا وادیاں",
    population: "2.3M+", count: 210,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 101,
    nameEn: "Mardan", name_en: "Mardan",
    nameUr: "مردان", name_ur: "مردان",
    slug: "mardan", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Takht-i-Bahi UNESCO Ruins & Sugar Mills", tagline_ur: "تخت بھائی اور ایشیا کی بڑی شوگر ملز",
    population: "360K+", count: 290,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 102,
    nameEn: "Mingora", name_en: "Mingora",
    nameUr: "منگورہ", name_ur: "منگورہ",
    slug: "mingora", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Commercial Capital of Swat Valley", tagline_ur: "وادی سوات کا مرکزی تجارتی و کاروباری شہر",
    population: "340K+", count: 180,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 103,
    nameEn: "Kohat", name_en: "Kohat",
    nameUr: "کوہاٹ", name_ur: "کوہاٹ",
    slug: "kohat", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Kohat Tunnel, Cantonment & Oil Reserves", tagline_ur: "کوہاٹ ٹنل اور تیل و گیس کے ذخائر",
    population: "230K+", count: 140,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 104,
    nameEn: "Dera Ismail Khan", name_en: "Dera Ismail Khan",
    nameUr: "ڈیرہ اسماعیل خان", name_ur: "ڈیرہ اسماعیل خان",
    slug: "dera-ismail-khan", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Famous Dhakki Dates & CPEC Western Route Junction", tagline_ur: "ڈھکی کی میٹھی کھجوریں اور سی پیک روٹ",
    population: "220K+", count: 160,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 105,
    nameEn: "Nowshera", name_en: "Nowshera",
    nameUr: "نوشہرہ", name_ur: "نوشہرہ",
    slug: "nowshera", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Kabul River Junction & Industrial Estates", tagline_ur: "دریائے کابل اور صنعتی کارخانے",
    population: "130K+", count: 120,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 106,
    nameEn: "Mansehra", name_en: "Mansehra",
    nameUr: "مانسہرہ", name_ur: "مانسہرہ",
    slug: "mansehra", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Gateway to Kaghan, Naran & Karakoram Highway", tagline_ur: "ناران کاغان اور شاہراہ قراقرم کا دروازہ",
    population: "130K+", count: 130,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 107,
    nameEn: "Charsadda", name_en: "Charsadda",
    nameUr: "چارسدہ", name_ur: "چارسدہ",
    slug: "charsadda", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Famous Charsadda Chappal, Gur & Rajjar Mithai", tagline_ur: "مشہور چارسدہ چپل اور راجڑ مٹھائی",
    population: "120K+", count: 110,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 108,
    nameEn: "Swabi", name_en: "Swabi",
    nameUr: "صوابی", name_ur: "صوابی",
    slug: "swabi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Tarbela Dam & GIKI Engineering University", tagline_ur: "تربیلا ڈیم اور غلام اسحاق خان انسٹیٹیوٹ",
    population: "125K+", count: 115,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 109,
    nameEn: "Haripur", name_en: "Haripur",
    nameUr: "ہری پور", name_ur: "ہری پور",
    slug: "haripur", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Hattar Industrial Estate & Khanpur Dam Hub", tagline_ur: "حطار انڈسٹریل اسٹیٹ اور خانپور ڈیم واٹر اسپورٹس",
    population: "90K+", count: 105,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 110,
    nameEn: "Bannu", name_en: "Bannu",
    nameUr: "بنوں", name_ur: "بنوں",
    slug: "bannu", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Famous Bannu Beef Pulao & Spices", tagline_ur: "مشہور بنوں بیف پلاؤ کا وطن",
    population: "110K+", count: 110,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 111,
    nameEn: "Chitral", name_en: "Chitral",
    nameUr: "چترال", name_ur: "چترال",
    slug: "chitral", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Tirich Mir, Kalash Valleys & Lowari Tunnel Gateway", tagline_ur: "ترچ میر اور قدیم کیلاش ثقافت کی وادی",
    population: "50K+", count: 140,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 112,
    nameEn: "Timergara", name_en: "Timergara",
    nameUr: "تیمرگرہ", name_ur: "تیمرگرہ",
    slug: "timergara", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Headquarters of Lower Dir & Scenic Panjkora River", tagline_ur: "لوئر دیر کا ضلعی صدر مقام اور دریائے پنجکوڑہ",
    population: "180K+", count: 145,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 113,
    nameEn: "Dir", name_en: "Dir",
    nameUr: "دیر", name_ur: "دیر",
    slug: "dir", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Gateway to Lowari Tunnel, Kumrat Valley & High Passes", tagline_ur: "وادی کمراٹ اور لواری ٹنل کا پرشکوہ گیٹ وے",
    population: "140K+", count: 120,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: true
  },
  {
    id: 114,
    nameEn: "Batkhela", name_en: "Batkhela",
    nameUr: "بٹ خیلہ", name_ur: "بٹ خیلہ",
    slug: "batkhela", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Longest Bazaar in Pakistan & Malakand Gateway", tagline_ur: "پاکستان کا طویل ترین بازار اور مالاکنڈ کا تجارتی دارالحکومت",
    population: "125K+", count: 160,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 115,
    nameEn: "Malakand", name_en: "Malakand",
    nameUr: "مالاکنڈ", name_ur: "مالاکنڈ",
    slug: "malakand", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Historic Malakand Pass, Churchill Picket & Hydro Power", tagline_ur: "تاریخی درہ مالاکنڈ اور قدرتی حسن",
    population: "110K+", count: 110,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 116,
    nameEn: "Hangu", name_en: "Hangu",
    nameUr: "ہنگو", name_ur: "ہنگو",
    slug: "hangu", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "District Headquarters & Gateway to Kurram Valley", tagline_ur: "ضلع ہنگو کا صدر مقام اور قبائلی تجارتی راستہ",
    population: "95K+", count: 90,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 117,
    nameEn: "Karak", name_en: "Karak",
    nameUr: "کرک", name_ur: "کرک",
    slug: "karak", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Oil, Gas & World-Class Rock Salt Resources", tagline_ur: "تیل، گیس اور قدرتی نمک کے وسیع ذخائر کا گڑھ",
    population: "130K+", count: 115,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 118,
    nameEn: "Tank", name_en: "Tank",
    nameUr: "ٹانک", name_ur: "ٹانک",
    slug: "tank", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Frontier Commercial Route & South Waziristan Access", tagline_ur: "جنوبی وزیرستان کی روایتی تجارتی و تاریخی گزرگاہ",
    population: "85K+", count: 80,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 119,
    nameEn: "Lakki Marwat", name_en: "Lakki Marwat",
    nameUr: "لکی مروت", name_ur: "لکی مروت",
    slug: "lakki-marwat", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Heartland of the Marwat Clan & Sandy Horizons", tagline_ur: "مروت قبیلے کا گڑھ اور روایتی قبائلی ثقافت",
    population: "110K+", count: 95,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 120,
    nameEn: "Parachinar", name_en: "Parachinar",
    nameUr: "پاراچنار", name_ur: "پاراچنار",
    slug: "parachinar", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Koh-e-Sufaid Foothills & Scenic Kurram Headquarters", tagline_ur: "کوہ سفید کے دامن میں خوبصورت کرم کا صدر مقام",
    population: "120K+", count: 135,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: true
  },
  {
    id: 121,
    nameEn: "Landi Kotal", name_en: "Landi Kotal",
    nameUr: "لنڈی کوتل", name_ur: "لنڈی کوتل",
    slug: "landi-kotal", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Summit of Khyber Pass & Torkham International Border", tagline_ur: "درہ خیبر کا بلند ترین مقام اور طورخم تجارتی بارڈر",
    population: "105K+", count: 125,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 122,
    nameEn: "Miran Shah", name_en: "Miran Shah",
    nameUr: "میران شاہ", name_ur: "میران شاہ",
    slug: "miran-shah", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Headquarters of North Waziristan Tribal District", tagline_ur: "شمالی وزیرستان کا ضلعی صدر مقام اور روایتی بازار",
    population: "90K+", count: 85,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 123,
    nameEn: "Wana", name_en: "Wana",
    nameUr: "وانا", name_ur: "وانا",
    slug: "wana", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Capital of South Waziristan & Sweet Pine Nuts & Apples", tagline_ur: "جنوبی وزیرستان کا صدر مقام، چلغوزے اور سیب کی سرزمین",
    population: "95K+", count: 90,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 124,
    nameEn: "Besham", name_en: "Besham",
    nameUr: "بیشام", name_ur: "بیشام",
    slug: "besham", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Key Indus River Transit Point on Karakoram Highway", tagline_ur: "شاہراہ ریشم اور دریائے سندھ کا اہم ٹرانزٹ شہر",
    population: "65K+", count: 80,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 125,
    nameEn: "Battagram", name_en: "Battagram",
    nameUr: "بٹگرام", name_ur: "بٹگرام",
    slug: "battagram", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Verdant Mountains & Serene Karakoram Foothills", tagline_ur: "سرسبز پہاڑوں اور شاہراہ قراقرم کا پرفضا ضلع",
    population: "80K+", count: 85,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 126,
    nameEn: "Buner", name_en: "Buner",
    nameUr: "بونیر", name_ur: "بونیر",
    slug: "buner", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Pir Baba Shrine & White Marble Extraction Hub", tagline_ur: "مزار پیر بابا اور سفید ماربل کی وسیع صنعت",
    population: "140K+", count: 110,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 127,
    nameEn: "Shangla", name_en: "Shangla",
    nameUr: "شانگلہ", name_ur: "شانگلہ",
    slug: "shangla", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "High Mountain Passes connecting Swat to Indus River", tagline_ur: "شانگلہ ٹاپ، دیودار کے جنگلات اور اونچے پہاڑ",
    population: "75K+", count: 70,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 128,
    nameEn: "Dargai", name_en: "Dargai",
    nameUr: "درگئی", name_ur: "درگئی",
    slug: "dargai", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Vibrant Foothill Commercial Junction of Malakand", tagline_ur: "درہ مالاکنڈ کے دامن میں تجارتی سنگم",
    population: "70K+", count: 75,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 129,
    nameEn: "Topi", name_en: "Topi",
    nameUr: "ٹوپی", name_ur: "ٹوپی",
    slug: "topi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Home to GIK Institute of Science & Technology", tagline_ur: "غلام اسحاق خان انسٹیٹیوٹ آف سائنس اینڈ ٹیکنالوجی کا شہر",
    population: "80K+", count: 95,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 130,
    nameEn: "Risalpur", name_en: "Risalpur",
    nameUr: "رسالپور", name_ur: "رسالپور",
    slug: "risalpur", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Pakistan Air Force Academy Asghar Khan & Aviation Pride", tagline_ur: "پی اے ایف اکیڈمی اصغر خان اور ہوا بازی کا تاریخی مرکز",
    population: "70K+", count: 90,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  {
    id: 131,
    nameEn: "Jamrud", name_en: "Jamrud",
    nameUr: "جمرود", name_ur: "جمرود",
    slug: "jamrud", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kpk",
    tagline_en: "Bab-e-Khyber Monument & Famous Jamrud Fort", tagline_ur: "بابِ خیبر کی تاریخی یادگار اور قلعہ جمرود",
    population: "90K+", count: 85,
    image: "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
    featured: false
  },
  // ═══════════════════════════════════════════════════════════
  // 4. BALOCHISTAN (30 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 132,
    nameEn: "Quetta", name_en: "Quetta",
    nameUr: "کوئٹہ", name_ur: "کوئٹہ",
    slug: "quetta", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Fruit Garden of Pakistan & Chiltan Mountain Valley", tagline_ur: "پاکستان کا فروٹ گارڈن اور چلتن کے پہاڑ",
    population: "1.1M+", count: 540,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: true, isCapital: true
  },
  {
    id: 133,
    nameEn: "Gwadar", name_en: "Gwadar",
    nameUr: "گوادر", name_ur: "گوادر",
    slug: "gwadar", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Warm Water Deep Sea Port & Crown Jewel of CPEC", tagline_ur: "سی پیک کا مرکز اور گرم پانیوں کی بین الاقوامی پورٹ",
    population: "140K+", count: 180,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 134,
    nameEn: "Turbat", name_en: "Turbat",
    nameUr: "تربت", name_ur: "تربت",
    slug: "turbat", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Kech Valley Dates & Punnu Fort Heritage", tagline_ur: "کیچ کی مشہور کھجوریں اور قلعہ پنوں",
    population: "180K+", count: 90,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 135,
    nameEn: "Khuzdar", name_en: "Khuzdar",
    nameUr: "خضدار", name_ur: "خضدار",
    slug: "khuzdar", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Central Balochistan Highway Junction & Engineering University", tagline_ur: "مرکزی شاہراہوں کا سنگم اور انجینئرنگ سٹی",
    population: "185K+", count: 70,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 136,
    nameEn: "Chaman", name_en: "Chaman",
    nameUr: "چمن", name_ur: "چمن",
    slug: "chaman", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Pak-Afghan International Trade Border Crossing", tagline_ur: "پاک افغان بین الاقوامی تجارتی بارڈر",
    population: "130K+", count: 60,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 137,
    nameEn: "Sibi", name_en: "Sibi",
    nameUr: "سبی", name_ur: "سبی",
    slug: "sibi", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Sibi Mela & Cattle Breeding Heritage", tagline_ur: "تاریخی سبی میلہ اور گھوڑوں و مویشیوں کی منڈی",
    population: "130K+", count: 50,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 138,
    nameEn: "Hub", name_en: "Hub",
    nameUr: "حب", name_ur: "حب",
    slug: "hub", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Major Industrial City Bordering Karachi", tagline_ur: "کراچی بارڈر پر واقع بلوچستان کا بڑا صنعتی زون",
    population: "175K+", count: 120,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 139,
    nameEn: "Ziarat", name_en: "Ziarat",
    nameUr: "زیارت", name_ur: "زیارت",
    slug: "ziarat", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Quaid-e-Azam Residency & Ancient Juniper Forests", tagline_ur: "قائداعظم ریذیڈنسی اور صنوبر کے قدیم جنگلات",
    population: "40K+", count: 80,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 140,
    nameEn: "Loralai", name_en: "Loralai",
    nameUr: "لورالائی", name_ur: "لورالائی",
    slug: "loralai", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Almond Orchards & Eastern Balochistan Hub", tagline_ur: "بادام کے باغات اور تجارتی مرکز",
    population: "60K+", count: 45,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 141,
    nameEn: "Zhob", name_en: "Zhob",
    nameUr: "ژوب", name_ur: "ژوب",
    slug: "zhob", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Fort Sandeman & Northern Balochistan Crossroads", tagline_ur: "شمالی بلوچستان کا تاریخی قلعہ سینڈیمن اور تجارتی راستہ",
    population: "130K+", count: 95,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 142,
    nameEn: "Dera Murad Jamali", name_en: "Dera Murad Jamali",
    nameUr: "ڈیرہ مراد جمالی", name_ur: "ڈیرہ مراد جمالی",
    slug: "dera-murad-jamali", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Nasirabad Division Capital & Granary of Balochistan", tagline_ur: "نصیر آباد ڈویژن کا دارالحکومت اور زرعی نہری علاقہ",
    population: "145K+", count: 110,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 143,
    nameEn: "Nasirabad", name_en: "Nasirabad",
    nameUr: "نصیر آباد", name_ur: "نصیر آباد",
    slug: "nasirabad", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Canal-Fed Green Agriculture Heartland", tagline_ur: "بلوچستان کا سرسبز و شاداب زرعی ضلع",
    population: "120K+", count: 90,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 144,
    nameEn: "Jaffarabad", name_en: "Jaffarabad",
    nameUr: "جعفر آباد", name_ur: "جعفر آباد",
    slug: "jaffarabad", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Rice Cultivation Hub on Sindh-Balochistan Border", tagline_ur: "سندھ سے متصل چاول کی شاندار زراعت",
    population: "115K+", count: 85,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 145,
    nameEn: "Kalat", name_en: "Kalat",
    nameUr: "قلات", name_ur: "قلات",
    slug: "kalat", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historical Capital of the Khanate of Kalat", tagline_ur: "خان آف قلات کا تاریخی دارالحکومت اور سرد ترین خطہ",
    population: "85K+", count: 80,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 146,
    nameEn: "Mastung", name_en: "Mastung",
    nameUr: "مستونگ", name_ur: "مستونگ",
    slug: "mastung", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Sweet Grapes, Almonds & Delicious Mountain Fruits", tagline_ur: "انگوروں، باداموں اور سیبوں کے باغات کی وادی",
    population: "95K+", count: 90,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 147,
    nameEn: "Nushki", name_en: "Nushki",
    nameUr: "نوشکی", name_ur: "نوشکی",
    slug: "nushki", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Gateway to the Western Desert & Taftan Iran Trade Highway", tagline_ur: "صحرائے تفتان اور پاک ایران تجارتی شاہراہ کا گیٹ وے",
    population: "90K+", count: 85,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 148,
    nameEn: "Kharan", name_en: "Kharan",
    nameUr: "خاران", name_ur: "خاران",
    slug: "kharan", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Desert State & Ras Koh Mountain Range", tagline_ur: "راس کوہ اور تاریخی صحرائی قلعہ جات کی سرزمین",
    population: "80K+", count: 70,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 149,
    nameEn: "Panjgur", name_en: "Panjgur",
    nameUr: "پنجگور", name_ur: "پنجگور",
    slug: "panjgur", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "World Renowned Mozati Dates & Rakhshan Oasis", tagline_ur: "مشہورِ عالم موزاتی کھجوروں اور وادی رخشاں کا شہر",
    population: "110K+", count: 95,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 150,
    nameEn: "Ormara", name_en: "Ormara",
    nameUr: "اورماڑہ", name_ur: "اورماڑہ",
    slug: "ormara", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Hammerhead Peninsula & Jinnah Naval Coastal Base", tagline_ur: "ہیمر ہیڈ ساحلی چٹان اور جناح نیول بیس",
    population: "50K+", count: 65,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 151,
    nameEn: "Pasni", name_en: "Pasni",
    nameUr: "پسنی", name_ur: "پسنی",
    slug: "pasni", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Arabian Sea Fishing Port, Golden Sands & Astola Access", tagline_ur: "بحیرہ عرب کی قدیم بندرگاہ اور جزیرہ استولا کی گزرگاہ",
    population: "60K+", count: 70,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 152,
    nameEn: "Jiwani", name_en: "Jiwani",
    nameUr: "جیونی", name_ur: "جیونی",
    slug: "jiwani", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Victoria Hut & Most Spectacular Sunset on Gulf of Oman", tagline_ur: "ملکہ وکٹوریہ ہٹ اور پاکستان کا آخری ساحلی سن سیٹ پوائنٹ",
    population: "35K+", count: 50,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 153,
    nameEn: "Pishin", name_en: "Pishin",
    nameUr: "پشین", name_ur: "پشین",
    slug: "pishin", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Horticulture Haven, Apple Orchards & Bund Khushdil Khan", tagline_ur: "سیبوں، چیری کے باغات اور بند خوشدل خان کا خوبصورت ضلع",
    population: "115K+", count: 90,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 154,
    nameEn: "Qila Abdullah", name_en: "Qila Abdullah",
    nameUr: "قلعہ عبداللہ", name_ur: "قلعہ عبداللہ",
    slug: "qila-abdullah", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Frontier Commerce & Agricultural Oasis near Chaman", tagline_ur: "چمن کے قریب سرحدی تجارت اور پھلوں کے باغات",
    population: "85K+", count: 75,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 155,
    nameEn: "Qila Saifullah", name_en: "Qila Saifullah",
    nameUr: "قلعہ سیف اللہ", name_ur: "قلعہ سیف اللہ",
    slug: "qila-saifullah", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Chromium Mines & Extensive Livestock Trade", tagline_ur: "کرومائٹ کے پہاڑی ذخائر اور مال مویشی منڈی",
    population: "80K+", count: 70,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 156,
    nameEn: "Sui", name_en: "Sui",
    nameUr: "سوئی", name_ur: "سوئی",
    slug: "sui", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Cradle of Pakistan Natural Gas Infrastructure", tagline_ur: "پاکستان کی سوئی گیس کا اصل تاریخی مرکز",
    population: "75K+", count: 85,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 157,
    nameEn: "Dera Bugti", name_en: "Dera Bugti",
    nameUr: "ڈیرہ بگٹی", name_ur: "ڈیرہ بگٹی",
    slug: "dera-bugti", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Rich Mineral Reserves & Rugged Mountain Valleys", tagline_ur: "توانائی اور معدنیات سے مالا مال روایتی کوہسار",
    population: "70K+", count: 65,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 158,
    nameEn: "Kohlu", name_en: "Kohlu",
    nameUr: "کوہلو", name_ur: "کوہلو",
    slug: "kohlu", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Picturesque Marri Mountain Hills of Eastern Balochistan", tagline_ur: "مری قبیلے کی کوہستانی وادیاں اور روایتی ثقافت",
    population: "65K+", count: 55,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 159,
    nameEn: "Barkhan", name_en: "Barkhan",
    nameUr: "بارکھان", name_ur: "بارکھان",
    slug: "barkhan", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Lush Terraced Valleys & Khetran Tribal Culture", tagline_ur: "سرسبز کوہستانی وادیاں اور روایتی مہمان نوازی",
    population: "60K+", count: 50,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 160,
    nameEn: "Harnai", name_en: "Harnai",
    nameUr: "ہرنائی", name_ur: "ہرنائی",
    slug: "harnai", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Chappar Rift & Abundant Coal Mining Basin", tagline_ur: "تاریخی چھپر رفٹ اور کوئلے کی وسیع کانیں",
    population: "60K+", count: 55,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  {
    id: 161,
    nameEn: "Usta Muhammad", name_en: "Usta Muhammad",
    nameUr: "استہ محمد", name_ur: "استہ محمد",
    slug: "usta-muhammad", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Flourishing Grain Trade along Pat Feeder Canal", tagline_ur: "پیٹ فیڈر کینال کا اہم تجارتی شہر اور اناج مارکیٹ",
    population: "90K+", count: 75,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
    featured: false
  },
  // ═══════════════════════════════════════════════════════════
  // 5. ISLAMABAD CAPITAL TERRITORY (1 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 162,
    nameEn: "Islamabad", name_en: "Islamabad",
    nameUr: "اسلام آباد", name_ur: "اسلام آباد",
    slug: "islamabad", province: "Islamabad Capital Territory", province_ur: "وفاقی دارالحکومت", provinceSlug: "islamabad",
    tagline_en: "Beautiful Green Capital & Margalla Hills", tagline_ur: "سبزہ زاروں سے گھرا خوبصورت وفاقی دارالحکومت",
    population: "1.2M+", count: 3100,
    image: "https://images.unsplash.com/photo-1608958435020-e8a7109ba809?w=800",
    featured: true, isCapital: true
  },
  // ═══════════════════════════════════════════════════════════
  // 6. AZAD JAMMU & KASHMIR (10 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 163,
    nameEn: "Muzaffarabad", name_en: "Muzaffarabad",
    nameUr: "مظفرآباد", name_ur: "مظفرآباد",
    slug: "muzaffarabad", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Capital of AJK & Neelum-Jhelum Confluence", tagline_ur: "دارالحکومت آزاد کشمیر اور دریائے نیلم جہلم کا سنگم",
    population: "150K+", count: 220,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true, isCapital: true
  },
  {
    id: 164,
    nameEn: "Mirpur", name_en: "Mirpur",
    nameUr: "میرپور", name_ur: "میرپور",
    slug: "mirpur", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Little Britain, Mangla Dam & Thriving Business Center", tagline_ur: "چھوٹا برطانیہ، منگلا ڈیم اور اوورسیز تجارتی مرکز",
    population: "130K+", count: 190,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 165,
    nameEn: "Rawalakot", name_en: "Rawalakot",
    nameUr: "راولاکوٹ", name_ur: "راولاکوٹ",
    slug: "rawalakot", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Pearl Valley & Banjosa Lake Tourism Hub", tagline_ur: "پرل ویلی اور بنجوسہ جھیل کا سیاحتی مرکز",
    population: "60K+", count: 110,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 166,
    nameEn: "Kotli", name_en: "Kotli",
    nameUr: "کوٹلی", name_ur: "کوٹلی",
    slug: "kotli", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "City of Mosques & Industrial Hub of AJK", tagline_ur: "مساجد کا شہر اور آزاد کشمیر کا صنعتی مرکز",
    population: "50K+", count: 95,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 167,
    nameEn: "Bhimber", name_en: "Bhimber",
    nameUr: "بھمبر", name_ur: "بھمبر",
    slug: "bhimber", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Gateway to Kashmir & Mughal Heritage", tagline_ur: "بابِ کشمیر اور مغل کارواں سرائے",
    population: "45K+", count: 70,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 168,
    nameEn: "Bagh", name_en: "Bagh",
    nameUr: "باغ", name_ur: "باغ",
    slug: "bagh", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Valley of Pine Forests & Ganga Choti Tourism", tagline_ur: "گنگا چوٹی اور صنوبر کے باغات",
    population: "40K+", count: 65,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 169,
    nameEn: "Pallandri", name_en: "Pallandri",
    nameUr: "پلندری", name_ur: "پلندری",
    slug: "pallandri", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Headquarters of Sudhanoti & Hill Pine Forest Vistas", tagline_ur: "ضلع سدھنوتی کا خوبصورت پہاڑی صدر مقام",
    population: "55K+", count: 65,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 170,
    nameEn: "Athmuqam", name_en: "Athmuqam",
    nameUr: "آٹھمقام", name_ur: "آٹھمقام",
    slug: "athmuqam", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "District Headquarters of Breathtaking Neelum Valley", tagline_ur: "وادی نیلم کا انتظامی صدر مقام اور سیاحتی جنت",
    population: "60K+", count: 85,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    featured: true
  },
  {
    id: 171,
    nameEn: "Hattian Bala", name_en: "Hattian Bala",
    nameUr: "ہٹیاں بالا", name_ur: "ہٹیاں بالا",
    slug: "hattian-bala", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Gateway to Scenic Jhelum Valley & Leepa Valley", tagline_ur: "وادی جہلم اور وادی لیپا کا پرفضا پہاڑی سنگم",
    population: "48K+", count: 60,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 172,
    nameEn: "Haveli", name_en: "Haveli",
    nameUr: "حویلی", name_ur: "حویلی",
    slug: "haveli", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Forward Kahuta & Pristine High Altitude Pine Meadows", tagline_ur: "فارورڈ کہوٹہ، سرسبز دیودار کے جنگلات اور چراگاہیں",
    population: "42K+", count: 50,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  // ═══════════════════════════════════════════════════════════
  // 7. GILGIT-BALTISTAN (12 Cities)
  // ═══════════════════════════════════════════════════════════
  {
    id: 173,
    nameEn: "Gilgit", name_en: "Gilgit",
    nameUr: "گلگت", name_ur: "گلگت",
    slug: "gilgit", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Hub of Karakoram Highway & Northern Tourism", tagline_ur: "شاہراہ ریشم اور شمالی ایڈونچر کا مرکز",
    population: "220K+", count: 140,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: true, isCapital: true
  },
  {
    id: 174,
    nameEn: "Skardu", name_en: "Skardu",
    nameUr: "سکردو", name_ur: "سکردو",
    slug: "skardu", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Gateway to K2, Deosai Plains & Shangrila", tagline_ur: "کے ٹو، دیوسائی میدان اور شنگریلا کا گیٹ وے",
    population: "110K+", count: 120,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 175,
    nameEn: "Hunza", name_en: "Hunza",
    nameUr: "ہنزہ", name_ur: "ہنزہ",
    slug: "hunza", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Passu Cones, Attabad Lake & Karimabad Forts", tagline_ur: "عطا آباد جھیل اور بلتت قلعہ کی تاریخی وادی",
    population: "70K+", count: 110,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: true
  },
  {
    id: 176,
    nameEn: "Chilas", name_en: "Chilas",
    nameUr: "چلاس", name_ur: "چلاس",
    slug: "chilas", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Diamer-Bhasha Dam & Ancient Indus Rock Carvings", tagline_ur: "دیامر بھاشا ڈیم اور قدیم چٹانی نقوش",
    population: "45K+", count: 50,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 177,
    nameEn: "Khaplu", name_en: "Khaplu",
    nameUr: "خپلو", name_ur: "خپلو",
    slug: "khaplu", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Palace of Yabgo Dynasties & Ghanche Valley", tagline_ur: "خپلو محل اور گانچھے کی خوبصورت وادی",
    population: "30K+", count: 40,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 178,
    nameEn: "Astore", name_en: "Astore",
    nameUr: "استور", name_ur: "استور",
    slug: "astore", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Nanga Parbat Base & Rama Meadows", tagline_ur: "نانگا پربت اور راما میڈوز کی خوبصورت چراگاہیں",
    population: "35K+", count: 45,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 179,
    nameEn: "Nagar", name_en: "Nagar",
    nameUr: "نگر", name_ur: "نگر",
    slug: "nagar", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Rakaposhi Views, Hopar Glacier & Gemstone Mines", tagline_ur: "راکا پوشی، ہوپر گلیشیر اور قیمتی پتھروں کی دلکش وادی",
    population: "65K+", count: 85,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: true
  },
  {
    id: 180,
    nameEn: "Gahkuch", name_en: "Gahkuch",
    nameUr: "گاہکوچ", name_ur: "گاہکوچ",
    slug: "gahkuch", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Headquarters of Ghizer & Gateway to Turquoise Phander Lake", tagline_ur: "ضلع غذر کا صدر مقام اور فیروزی پھنڈر جھیل",
    population: "45K+", count: 65,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 181,
    nameEn: "Shigar", name_en: "Shigar",
    nameUr: "شگر", name_ur: "شگر",
    slug: "shigar", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Historic Shigar Fort on the Rock & Gateway to K2 & Broad Peak", tagline_ur: "تاریخی شگر فورٹ اور کے ٹو ٹریک کی قدرتی گزرگاہ",
    population: "50K+", count: 80,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    featured: true
  },
  {
    id: 182,
    nameEn: "Kharmang", name_en: "Kharmang",
    nameUr: "کھرمنگ", name_ur: "کھرمنگ",
    slug: "kharmang", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Spectacular Manthoka Waterfall & Indus Valley Cliffs", tagline_ur: "شاندار منٹھوکھا آبشار اور وادی کھرمنگ",
    population: "40K+", count: 55,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 183,
    nameEn: "Aliabad", name_en: "Aliabad",
    nameUr: "علی آباد", name_ur: "علی آباد",
    slug: "aliabad", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Major Commercial & Educational Center of Central Hunza", tagline_ur: "مرکزی ہنزہ کا سب سے بڑا تجارتی بازار اور تعلیمی مرکز",
    population: "38K+", count: 70,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  },
  {
    id: 184,
    nameEn: "Gultari", name_en: "Gultari",
    nameUr: "گلتری", name_ur: "گلتری",
    slug: "gultari", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Enchanting High Altitude Valley bordering Deosai Plains", tagline_ur: "دیوسائی کے قریب پرسکون اور دلکش کوہستانی وادی",
    population: "25K+", count: 35,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    featured: false
  }
,
  // ═══════════════════════════════════════════════════════════
  // ALL PAKISTAN ADDITIONAL CITIES (Small, Medium & Large)
  // ═══════════════════════════════════════════════════════════
  {
    id: 185,
    nameEn: "Narowal", name_en: "Narowal",
    nameUr: "نارووال", name_ur: "نارووال",
    slug: "narowal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Gateway to Kartarpur & Rice Production Center", tagline_ur: "کرتارپور راہداری اور اعلیٰ باسمتی چاول کا مرکز",
    population: "320K+", count: 210,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 186,
    nameEn: "Fort Abbas", name_en: "Fort Abbas",
    nameUr: "فورٹ عباس", name_ur: "فورٹ عباس",
    slug: "fort-abbas", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Cholistan Desert Town & Agriculture Hub", tagline_ur: "تاریخی صحرائے چولستان کا زرعی و تجارتی مرکز",
    population: "190K+", count: 120,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 187,
    nameEn: "Dina", name_en: "Dina",
    nameUr: "دینہ", name_ur: "دینہ",
    slug: "dina", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town near Mangla Dam & Rohtas Fort", tagline_ur: "منگلا ڈیم اور قلعہ روہتاس کے سنگم پر واقع شہر",
    population: "140K+", count: 160,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 188,
    nameEn: "Renala Khurd", name_en: "Renala Khurd",
    nameUr: "رینالہ خورد", name_ur: "رینالہ خورد",
    slug: "renala-khurd", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous for Historic Hydroelectric Canal & Dairy Farming", tagline_ur: "تاریخی پن بجلی پاور ہاؤس اور زرعی و ڈیری فارمنگ",
    population: "130K+", count: 110,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 189,
    nameEn: "Lalamusa", name_en: "Lalamusa",
    nameUr: "لالہ موسیٰ", name_ur: "لالہ موسیٰ",
    slug: "lalamusa", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Railway Junction & Trade Crossroads", tagline_ur: "اہم ریلوے جنکشن اور شمالی پنجاب کا تجارتی مرکز",
    population: "180K+", count: 240,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 190,
    nameEn: "Fateh Jang", name_en: "Fateh Jang",
    nameUr: "فتح جنگ", name_ur: "فتح جنگ",
    slug: "fateh-jang", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Rapidly Growing Commercial Town near New Islamabad Airport", tagline_ur: "نیو اسلام آباد ایئرپورٹ کے قریب تیزی سے ترقی کرتا شہر",
    population: "120K+", count: 150,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 191,
    nameEn: "Chunian", name_en: "Chunian",
    nameUr: "چونیاں", name_ur: "چونیاں",
    slug: "chunian", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic City Known for Cotton Mills & Agro-Industry", tagline_ur: "کپاس کی صنعت اور زرعی پیداوار کا قدیم شہر",
    population: "220K+", count: 140,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 192,
    nameEn: "Depalpur", name_en: "Depalpur",
    nameUr: "دیپالپور", name_ur: "دیپالپور",
    slug: "depalpur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Ancient Fortified City & Major Agri Marketplace", tagline_ur: "قدیم تاریخی قلعہ بند شہر اور زرعی منڈی",
    population: "280K+", count: 190,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 193,
    nameEn: "Yazman", name_en: "Yazman",
    nameUr: "یزمان", name_ur: "یزمان",
    slug: "yazman", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Cholistan Cultural Center & Fertile Cotton Lands", tagline_ur: "چولستانی ثقافت اور کپاس و گندم کی پیداوار",
    population: "170K+", count: 110,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 194,
    nameEn: "Kabirwala", name_en: "Kabirwala",
    nameUr: "کبیروالہ", name_ur: "کبیروالہ",
    slug: "kabirwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous for Livestock, Dairy Farming & Cotton Mills", tagline_ur: "لائیوسٹاک، ڈیری مصنوعات اور کاٹن جننگ کا مرکز",
    population: "210K+", count: 160,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 195,
    nameEn: "Shorkot", name_en: "Shorkot",
    nameUr: "شورکوٹ", name_ur: "شورکوٹ",
    slug: "shorkot", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Cantonment Town & Important Rail Junction", tagline_ur: "تاریخی کینٹ اور اہم ریلوے جنکشن",
    population: "190K+", count: 130,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 196,
    nameEn: "Choa Saidan Shah", name_en: "Choa Saidan Shah",
    nameUr: "چوآ سیدن شاہ", name_ur: "چوآ سیدن شاہ",
    slug: "choa-saidan-shah", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Scenic Town famous for Rosewater, Attar & Mining", tagline_ur: "عرق گلاب، خوشبویات اور معدنیات کا دلکش شہر",
    population: "90K+", count: 85,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 197,
    nameEn: "Kallar Kahar", name_en: "Kallar Kahar",
    nameUr: "کلر کہار", name_ur: "کلر کہار",
    slug: "kallar-kahar", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous Peacock Valley, Salt Range Lake & Tourism", tagline_ur: "موروں کی وادی، قدرتی جھیل اور سیاحتی مقام",
    population: "85K+", count: 95,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 198,
    nameEn: "Rojhan", name_en: "Rojhan",
    nameUr: "روجھان", name_ur: "روجھان",
    slug: "rojhan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Mazari Tribal Headquarters on the Indus River", tagline_ur: "دریائے سندھ کے کنارے مزاری قبائل کا مرکزی شہر",
    population: "110K+", count: 70,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 199,
    nameEn: "Alipur", name_en: "Alipur",
    nameUr: "علی پور", name_ur: "علی پور",
    slug: "alipur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Rich Riverine Agriculture & Mango Orchards", tagline_ur: "دریائی زرعی زمینیں اور آموں کے باغات",
    population: "160K+", count: 105,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 200,
    nameEn: "Noorpur Thal", name_en: "Noorpur Thal",
    nameUr: "نورپور تھل", name_ur: "نورپور تھل",
    slug: "noorpur-thal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Heart of Thal Desert Agriculture & Chickpea Produce", tagline_ur: "صحرائے تھل میں چنے اور زرعی اجناس کی بڑی منڈی",
    population: "130K+", count: 80,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 201,
    nameEn: "Sarai Alamgir", name_en: "Sarai Alamgir",
    nameUr: "سرائے عالمگیر", name_ur: "سرائے عالمگیر",
    slug: "sarai-alamgir", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town on the Upper Jhelum Canal & GT Road", tagline_ur: "جی ٹی روڈ اور اپر جہلم کینال پر واقع تاریخی شہر",
    population: "175K+", count: 190,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 202,
    nameEn: "Pasrur", name_en: "Pasrur",
    nameUr: "پسرور", name_ur: "پسرور",
    slug: "pasrur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Flourishing Agro-Industrial Hub in Sialkot District", tagline_ur: "سیالکوٹ کا اہم زرعی، صنعتی اور تجارتی قصبہ",
    population: "160K+", count: 130,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 203,
    nameEn: "Qila Didar Singh", name_en: "Qila Didar Singh",
    nameUr: "قلعہ دیدار سنگھ", name_ur: "قلعہ دیدار سنگھ",
    slug: "qila-didar-singh", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Rice Exporting Market near Gujranwala", tagline_ur: "گوجرانوالہ کی سب سے بڑی چاول مارکیٹ اور تجارتی مرکز",
    population: "125K+", count: 140,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 204,
    nameEn: "Eminabad", name_en: "Eminabad",
    nameUr: "ایمن آباد", name_ur: "ایمن آباد",
    slug: "eminabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Ancient Historic Town famous for Gurdwaras & Ceramics", tagline_ur: "قدیم تاریخی قصبہ اور مذہبی و ثقافتی ورثہ",
    population: "85K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 205,
    nameEn: "Sangla Hill", name_en: "Sangla Hill",
    nameUr: "سانگلہ ہل", name_ur: "سانگلہ ہل",
    slug: "sangla-hill", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Hillock City with Flourishing Grain Trade", tagline_ur: "تاریخی پہاڑی قصبہ اور غلہ منڈی",
    population: "140K+", count: 115,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 206,
    nameEn: "Safdarabad", name_en: "Safdarabad",
    nameUr: "صفدر آباد", name_ur: "صفدر آباد",
    slug: "safdarabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Fertile Agricultural Trade Town in Sheikhupura", tagline_ur: "شیخوپورہ کا زرعی اور اناج کی تجارت کا مرکز",
    population: "115K+", count: 95,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 207,
    nameEn: "Shahkot", name_en: "Shahkot",
    nameUr: "شاہ کوٹ", name_ur: "شاہ کوٹ",
    slug: "shahkot", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous Baba Nau Gaza Shrine & Textile Small Industries", tagline_ur: "بابا نو گزہ مزار اور ٹیکسٹائل گھریلو صنعتیں",
    population: "135K+", count: 110,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 208,
    nameEn: "Tandlianwala", name_en: "Tandlianwala",
    nameUr: "تاندلیانوالہ", name_ur: "تاندلیانوالہ",
    slug: "tandlianwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Grain & Sugar Market in Faisalabad Division", tagline_ur: "فیصل آباد کا بڑا غلہ اور شوگر ملز حب",
    population: "230K+", count: 175,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 209,
    nameEn: "Dunyapur", name_en: "Dunyapur",
    nameUr: "دنیا پور", name_ur: "دنیا پور",
    slug: "dunyapur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Southern Punjab Cotton Ginning & Wheat Center", tagline_ur: "جنوبی پنجاب کا کاٹن جننگ اور گندم کا مرکز",
    population: "150K+", count: 110,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 210,
    nameEn: "Jahanian", name_en: "Jahanian",
    nameUr: "جہانیاں", name_ur: "جہانیاں",
    slug: "jahanian", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Thriving Cotton Hub with Modern Oil Mills", tagline_ur: "روئی اور خوردنی تیل کی صنعت کا اہم مرکز",
    population: "170K+", count: 130,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 211,
    nameEn: "Pir Mahal", name_en: "Pir Mahal",
    nameUr: "پیر محل", name_ur: "پیر محل",
    slug: "pir-mahal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Railway Town & Agriculture Distribution Center", tagline_ur: "ریلوے جنکشن اور زرعی اجناس کی منڈی",
    population: "145K+", count: 105,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 212,
    nameEn: "Kahror Pakka", name_en: "Kahror Pakka",
    nameUr: "کہروڑ پکا", name_ur: "کہروڑ پکا",
    slug: "kahror-pakka", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town Known for Traditional Clay Pottery & Cotton", tagline_ur: "روایتی مٹی کے برتنوں اور کپاس کا تاریخی شہر",
    population: "185K+", count: 125,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 213,
    nameEn: "Minchinabad", name_en: "Minchinabad",
    nameUr: "منچن آباد", name_ur: "منچن آباد",
    slug: "minchinabad", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Border Town with Vast Agricultural Lands", tagline_ur: "بہاولنگر کا بارڈر قصبہ اور زرعی تجارتی مرکز",
    population: "115K+", count: 85,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 214,
    nameEn: "Dahranwala", name_en: "Dahranwala",
    nameUr: "ڈاہرانوالہ", name_ur: "ڈاہرانوالہ",
    slug: "dahranwala", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Cotton & Wheat Production Market", tagline_ur: "کپاس اور گندم کی خرید و فروخت کا مرکز",
    population: "95K+", count: 70,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 215,
    nameEn: "Mailsi", name_en: "Mailsi",
    nameUr: "میلسی", name_ur: "میلسی",
    slug: "mailsi", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Cotton Market on the Mailsi Siphon Canal", tagline_ur: "میلسی سائفن نہر پر واقع کاٹن و غلہ منڈی",
    population: "240K+", count: 165,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 216,
    nameEn: "Kot Momin", name_en: "Kot Momin",
    nameUr: "کوٹ مومن", name_ur: "کوٹ مومن",
    slug: "kot-momin", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Motorway Interchange Town famous for Citrus Orchards", tagline_ur: "موٹروے جنکشن اور کینو مالٹے کے سرسبز باغات",
    population: "155K+", count: 130,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 217,
    nameEn: "Phalia", name_en: "Phalia",
    nameUr: "پھالیہ", name_ur: "پھالیہ",
    slug: "phalia", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town in Mandi Bahauddin with Rich Agriculture", tagline_ur: "منڈی بہاؤالدین کا تاریخی قصبہ اور زرعی مارکیٹ",
    population: "135K+", count: 100,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 218,
    nameEn: "Malakwal", name_en: "Malakwal",
    nameUr: "ملکوال", name_ur: "ملکوال",
    slug: "malakwal", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous Steam Railway Junction near Khewra Salt Mines", tagline_ur: "کھیوڑہ سالٹ مائنز کے قریب تاریخی ریلوے جنکشن",
    population: "125K+", count: 95,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 219,
    nameEn: "Sohawa", name_en: "Sohawa",
    nameUr: "سوہاوہ", name_ur: "سوہاوہ",
    slug: "sohawa", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Potohar Plateau Town on GT Road", tagline_ur: "خطہ پوٹھوہار کا سرسبز قصبہ جی ٹی روڈ پر",
    population: "110K+", count: 85,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 220,
    nameEn: "Pindi Gheb", name_en: "Pindi Gheb",
    nameUr: "پنڈی گھیب", name_ur: "پنڈی گھیب",
    slug: "pindi-gheb", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town in Attock famous for Oil Exploration", tagline_ur: "اٹک کا تاریخی قصبہ اور تیل و گیس فیلڈز کا گڑھ",
    population: "120K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 221,
    nameEn: "Jand", name_en: "Jand",
    nameUr: "جنڈ", name_ur: "جنڈ",
    slug: "jand", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Strategic Rail & Road Gateway on Indus River Border", tagline_ur: "دریائے سندھ کے کنارے سٹریٹجک ریلوے اور روڈ جنکشن",
    population: "95K+", count: 75,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 222,
    nameEn: "Kallar Syedan", name_en: "Kallar Syedan",
    nameUr: "کلر سیداں", name_ur: "کلر سیداں",
    slug: "kallar-syedan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Scenic Potohar Town Famous for Bedi Mahal & Heritage", tagline_ur: "بیدی محل اور قدیم حویلیوں کا حامل پوٹھوہاری شہر",
    population: "140K+", count: 110,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 223,
    nameEn: "Kahuta", name_en: "Kahuta",
    nameUr: "کہوٹہ", name_ur: "کہوٹہ",
    slug: "kahuta", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Lush Green Himalayan Foothills Town", tagline_ur: "راولپنڈی کے سرسبز پہاڑی دامن میں واقع اہم شہر",
    population: "160K+", count: 125,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 224,
    nameEn: "Gujar Khan", name_en: "Gujar Khan",
    nameUr: "گوجر خان", name_ur: "گوجر خان",
    slug: "gujar-khan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Land of Martyrs & Thriving Commercial Hub on GT Road", tagline_ur: "شہیدوں کی سرزمین اور جی ٹی روڈ کا بڑا تجارتی مرکز",
    population: "270K+", count: 220,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 225,
    nameEn: "Jampur", name_en: "Jampur",
    nameUr: "جامپور", name_ur: "جامپور",
    slug: "jampur", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Famous for Lacquer Wooden Work & Traditional Tobacco", tagline_ur: "لکڑی کے خوبصورت دستکاری کام اور زرعی منڈی",
    population: "180K+", count: 115,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 226,
    nameEn: "Chowk Azam", name_en: "Chowk Azam",
    nameUr: "چوک اعظم", name_ur: "چوک اعظم",
    slug: "chowk-azam", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Bustling Commercial Crossroads in Layyah District", tagline_ur: "ضلع لیہ کا سب سے بڑا تجارتی اور کاروباری چوراہا",
    population: "160K+", count: 145,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 227,
    nameEn: "Karor Lal Esan", name_en: "Karor Lal Esan",
    nameUr: "کروڑ لعل عیسن", name_ur: "کروڑ لعل عیسن",
    slug: "karor-lal-esan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Sufi Shrine City on the Banks of Indus", tagline_ur: "دریائے سندھ کے کنارے حضرت لعل عیسن کا دربار",
    population: "135K+", count: 95,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 228,
    nameEn: "Darya Khan", name_en: "Darya Khan",
    nameUr: "دریا خان", name_ur: "دریا خان",
    slug: "darya-khan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Major Indus River Bridge Town connecting Punjab to KP", tagline_ur: "دریائے سندھ پر پنجاب اور کے پی کو جوڑنے والا شہر",
    population: "125K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 229,
    nameEn: "Kallur Kot", name_en: "Kallur Kot",
    nameUr: "کلور کوٹ", name_ur: "کلور کوٹ",
    slug: "kallur-kot", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Agro-Trading Hub on Bhakkar-Mianwali Railway Line", tagline_ur: "بھکر اور میانوالی کے درمیان زرعی تجارتی مرکز",
    population: "105K+", count: 80,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 230,
    nameEn: "Piplan", name_en: "Piplan",
    nameUr: "پپلاں", name_ur: "پپلاں",
    slug: "piplan", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Thal Canal Irrigation & Wheat-Gram Trade Town", tagline_ur: "تھل کینال پر زرعی و کاروباری منڈی",
    population: "115K+", count: 85,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 231,
    nameEn: "Isakhel", name_en: "Isakhel",
    nameUr: "عیسیٰ خیل", name_ur: "عیسیٰ خیل",
    slug: "isakhel", province: "Punjab", province_ur: "پنجاب", provinceSlug: "punjab",
    tagline_en: "Historic Town in Mianwali on Indus River West Bank", tagline_ur: "دریائے سندھ کے مغربی کنارے تاریخی نیازی قبائل کا مرکز",
    population: "140K+", count: 105,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 232,
    nameEn: "Mirpur Mathelo", name_en: "Mirpur Mathelo",
    nameUr: "میرپور ماتھیلو", name_ur: "میرپور ماتھیلو",
    slug: "mirpur-mathelo", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Fertilizer Capital of Pakistan & Industrial Hub", tagline_ur: "پاکستان کی بڑی کھاد فیکٹریاں اور صنعتی مرکز",
    population: "220K+", count: 180,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 233,
    nameEn: "Pano Akil", name_en: "Pano Akil",
    nameUr: "پنو عاقل", name_ur: "پنو عاقل",
    slug: "pano-akil", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Major Military Garrison & Dates Producing Center", tagline_ur: "بڑا فوجی کینٹ اور سندھ میں کھجوروں کی پیداوار",
    population: "180K+", count: 140,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 234,
    nameEn: "Matli", name_en: "Matli",
    nameUr: "ماتلی", name_ur: "ماتلی",
    slug: "matli", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Prominent Sugar Mills & Rice Trade City in Badin", tagline_ur: "بدین کی بڑی شوگر ملز اور چاول کی تجارت کا مرکز",
    population: "160K+", count: 125,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 235,
    nameEn: "Mehrabpur", name_en: "Mehrabpur",
    nameUr: "محراب پور", name_ur: "محراب پور",
    slug: "mehrabpur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Commercial Grain & Cotton Wholesale Center", tagline_ur: "سندھ کا اہم تجارتی، غلہ اور روئی کا ہول سیل مرکز",
    population: "140K+", count: 110,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 236,
    nameEn: "Digri", name_en: "Digri",
    nameUr: "ڈگری", name_ur: "ڈگری",
    slug: "digri", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "World-Renowned Sindhri Mango Orchards & Trade", tagline_ur: "عالمی شہرت یافتہ سندھڑی آموں کا سب سے بڑا گڑھ",
    population: "120K+", count: 95,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 237,
    nameEn: "Islamkot", name_en: "Islamkot",
    nameUr: "اسلام کوٹ", name_ur: "اسلام کوٹ",
    slug: "islamkot", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Heart of Thar Coal Energy Project & Harmony City", tagline_ur: "تھر کول انرجی پروجیکٹ اور مذہبی ہم آہنگی کا شہر",
    population: "90K+", count: 130,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 238,
    nameEn: "Chachro", name_en: "Chachro",
    nameUr: "چھاچھرو", name_ur: "چھاچھرو",
    slug: "chachro", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Tharparkar Desert Trade & Handicrafts Market", tagline_ur: "تھر کے صحرا میں دستکاری اور مویشیوں کی منڈی",
    population: "110K+", count: 85,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 239,
    nameEn: "Diplo", name_en: "Diplo",
    nameUr: "ڈپلو", name_ur: "ڈپلو",
    slug: "diplo", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Desert Town with Traditional Woolen Crafts", tagline_ur: "صحرائے تھر کا تاریخی قصبہ اور اونی دستکاریاں",
    population: "80K+", count: 65,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 240,
    nameEn: "Nagarparkar", name_en: "Nagarparkar",
    nameUr: "نگر پارکر", name_ur: "نگر پارکر",
    slug: "nagarparkar", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Ancient Karoonjhar Mountains, Jain Temples & Tourism", tagline_ur: "کارونجھر کے تاریخی پہاڑ، جین مندر اور سیاحتی مقام",
    population: "75K+", count: 80,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 241,
    nameEn: "Sujawal", name_en: "Sujawal",
    nameUr: "سجاول", name_ur: "سجاول",
    slug: "sujawal", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "District Headquarters near Indus Delta & Fisheries", tagline_ur: "ڈیلٹائی سندھ کا ضلعی ہیڈکوارٹر اور ماہی گیری مرکز",
    population: "150K+", count: 110,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 242,
    nameEn: "Jhudo", name_en: "Jhudo",
    nameUr: "جھڈو", name_ur: "جھڈو",
    slug: "jhudo", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Agricultural Junction on Mirpur Khas Railway Line", tagline_ur: "میرپور خاص ریلوے لائن پر زرعی جنکشن",
    population: "115K+", count: 85,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 243,
    nameEn: "Kunri", name_en: "Kunri",
    nameUr: "کنری", name_ur: "کنری",
    slug: "kunri", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Asia's Largest Red Chilli Capital & Spice Market", tagline_ur: "ایشیا کی سب سے بڑی لال مرچ منڈی اور مصالحہ جات",
    population: "165K+", count: 155,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 244,
    nameEn: "Sakrand", name_en: "Sakrand",
    nameUr: "سکرنڈ", name_ur: "سکرنڈ",
    slug: "sakrand", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Prominent Agricultural Research & Education Hub", tagline_ur: "سندھ میں زرعی ریسرچ اور تعلیمی ادارہ جاتی مرکز",
    population: "135K+", count: 105,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 245,
    nameEn: "Ranipur", name_en: "Ranipur",
    nameUr: "رانی پور", name_ur: "رانی پور",
    slug: "ranipur", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Sufi Dargahs & Commercial Stop on N-5", tagline_ur: "قومی شاہراہ این-5 پر صوفی بزرگوں کا دربار اور مارکیٹ",
    population: "125K+", count: 95,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 246,
    nameEn: "Thul", name_en: "Thul",
    nameUr: "ٹھل", name_ur: "ٹھل",
    slug: "thul", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Jacobabad's Main Grain Trade & Rice Mills City", tagline_ur: "جیکب آباد کی سب سے بڑی چاول اور اناج منڈی",
    population: "145K+", count: 115,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 247,
    nameEn: "Warah", name_en: "Warah",
    nameUr: "وارہ", name_ur: "وارہ",
    slug: "warah", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Rice Growing Center in Qambar Shahdadkot", tagline_ur: "قمبر شہدادکوٹ میں چاول کی وسیع کاشت کا شہر",
    population: "110K+", count: 80,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 248,
    nameEn: "Mehar", name_en: "Mehar",
    nameUr: "میہڑ", name_ur: "میہڑ",
    slug: "mehar", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Major Commercial Hub of Dadu-Larkana Highway", tagline_ur: "دادو اور لاڑکانہ کے سنگم پر مصروف ترین تجارتی مرکز",
    population: "175K+", count: 135,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 249,
    nameEn: "Johi", name_en: "Johi",
    nameUr: "جوہی", name_ur: "جوہی",
    slug: "johi", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Gateway to Gorakh Hill Station & Kirthar Range", tagline_ur: "گورکھ ہل اسٹیشن اور کھیرتھر رینج کا گیٹ وے",
    population: "120K+", count: 90,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 250,
    nameEn: "Kandiaro", name_en: "Kandiaro",
    nameUr: "کنڈیارو", name_ur: "کنڈیارو",
    slug: "kandiaro", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Religious Town & Agricultural Mart", tagline_ur: "تاریخی مذہبی قصبہ اور زرعی اجناس کی تجارت",
    population: "130K+", count: 95,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 251,
    nameEn: "Kot Diji", name_en: "Kot Diji",
    nameUr: "کوٹ ڈیجی", name_ur: "کوٹ ڈیجی",
    slug: "kot-diji", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Pre-Harappan Ancient Fort & Archaeological Treasure", tagline_ur: "ہڑپہ سے بھی قدیم تاریخی قلعہ اور آثار قدیمہ",
    population: "85K+", count: 75,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 252,
    nameEn: "Gharo", name_en: "Gharo",
    nameUr: "گھارو", name_ur: "گھارو",
    slug: "gharo", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Wind Power Corridor & Aquaculture Capital", tagline_ur: "ونڈ پاور کوریڈور اور جھینگا فش فارمنگ مرکز",
    population: "95K+", count: 85,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 253,
    nameEn: "Keti Bandar", name_en: "Keti Bandar",
    nameUr: "کیٹی بندر", name_ur: "کیٹی بندر",
    slug: "keti-bandar", province: "Sindh", province_ur: "سندھ", provinceSlug: "sindh",
    tagline_en: "Historic Arabian Sea Port & Arabian Sea Fisheries", tagline_ur: "بحیرہ عرب کی قدیم بندرگاہ اور ساحلی ماہی گیری",
    population: "45K+", count: 40,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 254,
    nameEn: "Saidu Sharif", name_en: "Saidu Sharif",
    nameUr: "سیدو شریف", name_ur: "سیدو شریف",
    slug: "saidu-sharif", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Administrative Capital of Swat Valley & Tourism Hub", tagline_ur: "وادی سوات کا انتظامی ہیڈکوارٹر اور سیاحتی مرکز",
    population: "95K+", count: 160,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 255,
    nameEn: "Bahrain", name_en: "Bahrain",
    nameUr: "بحرین", name_ur: "بحرین",
    slug: "bahrain", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Confluence of Daral & Swat Rivers with Riverside Bazaars", tagline_ur: "دریائے سوات کے سنگم پر واقع خوبصورت سیاحتی بازار",
    population: "75K+", count: 95,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 256,
    nameEn: "Kalam", name_en: "Kalam",
    nameUr: "کالام", name_ur: "کالام",
    slug: "kalam", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Paradise Valley famous for Pine Forests, Lakes & Resorts", tagline_ur: "سوات کی جنت نظیر وادی، سرسبز جنگلات اور جھیلیں",
    population: "60K+", count: 120,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 257,
    nameEn: "Matta", name_en: "Matta",
    nameUr: "مٹہ", name_ur: "مٹہ",
    slug: "matta", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Upper Swat Agricultural & Fruit Exporting Center", tagline_ur: "بالائی سوات کی سب سے بڑی پھلوں کی منڈی",
    population: "140K+", count: 110,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 258,
    nameEn: "Kabal", name_en: "Kabal",
    nameUr: "کبل", name_ur: "کبل",
    slug: "kabal", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Famous Swat Golf Course & Bustling Local Market", tagline_ur: "سوات کا مشہور گالف کورس اور زرعی بازار",
    population: "160K+", count: 115,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 259,
    nameEn: "Khwazakhela", name_en: "Khwazakhela",
    nameUr: "خواجہ خیلہ", name_ur: "خواجہ خیلہ",
    slug: "khwazakhela", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Major Commercial Hub of Central Swat Valley", tagline_ur: "مرکزی سوات کا بڑا تجارتی اور ٹرانسپورٹ حب",
    population: "125K+", count: 105,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 260,
    nameEn: "Tangi", name_en: "Tangi",
    nameUr: "تنگی", name_ur: "تنگی",
    slug: "tangi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Sugarcane & Gur Market in Charsadda District", tagline_ur: "چارسدہ میں گڑ اور گنے کی کاشت کا بڑا مرکز",
    population: "135K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 261,
    nameEn: "Shabqadar", name_en: "Shabqadar",
    nameUr: "شبقدر", name_ur: "شبقدر",
    slug: "shabqadar", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Historic Frontier Fort City & Mohmand Trade Center", tagline_ur: "تاریخی قلعہ اور مہمند قبائل کا تجارتی گیٹ وے",
    population: "155K+", count: 110,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 262,
    nameEn: "Pabbi", name_en: "Pabbi",
    nameUr: "پبی", name_ur: "پبی",
    slug: "pabbi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Nowshera's Major Educational & Commercial Town", tagline_ur: "نوشہرہ کا اہم تعلیمی و تجارتی قصبہ جی ٹی روڈ پر",
    population: "125K+", count: 95,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 263,
    nameEn: "Jehangira", name_en: "Jehangira",
    nameUr: "جہانگیرہ", name_ur: "جہانگیرہ",
    slug: "jehangira", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Confluence of Kabul and Indus Rivers on GT Road", tagline_ur: "دریائے کابل اور دریائے سندھ کے سنگم پر واقع شہر",
    population: "115K+", count: 85,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 264,
    nameEn: "Takht-i-Bahi", name_en: "Takht-i-Bahi",
    nameUr: "تخت بھائی", name_ur: "تخت بھائی",
    slug: "takht-i-bahi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "UNESCO World Heritage Gandhara Monastic Complex", tagline_ur: "یونیسکو کا عالمی ثقافتی ورثہ اور گندھارا تہذیب",
    population: "130K+", count: 105,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 265,
    nameEn: "Oghi", name_en: "Oghi",
    nameUr: "اوگی", name_ur: "اوگی",
    slug: "oghi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Scenic Gateway to Agror Valley & Tanawal Hills", tagline_ur: "وادی اگرور اور تناول کا پرفضا تجارتی مرکز",
    population: "95K+", count: 75,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 266,
    nameEn: "Balakot", name_en: "Balakot",
    nameUr: "بالاکوٹ", name_ur: "بالاکوٹ",
    slug: "balakot", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Historic Kunhar River Gateway to Kaghan & Naran Valleys", tagline_ur: "دریائے کنہار پر ناران کاغان کا سیاحتی دروازہ",
    population: "90K+", count: 140,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 267,
    nameEn: "Havelian", name_en: "Havelian",
    nameUr: "حویلیاں", name_ur: "حویلیاں",
    slug: "havelian", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Dry Port Terminus & Gateway to Karakoram Highway", tagline_ur: "ڈرائی پورٹ اور شاہراہ قراقرم کا ابتدائی جنکشن",
    population: "145K+", count: 120,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 268,
    nameEn: "Gadoon", name_en: "Gadoon",
    nameUr: "گدون", name_ur: "گدون",
    slug: "gadoon", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Special Industrial Estate in Swabi District", tagline_ur: "صوابی کا بڑا صنعتی زون اور مینوفیکچرنگ ایریا",
    population: "110K+", count: 130,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 269,
    nameEn: "Zaida", name_en: "Zaida",
    nameUr: "زیدہ", name_ur: "زیدہ",
    slug: "zaida", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Historic Scholarly Town in the Swabi Plain", tagline_ur: "صوابی کا تاریخی تعلیمی اور زرعی قصبہ",
    population: "85K+", count: 70,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 270,
    nameEn: "Thall", name_en: "Thall",
    nameUr: "تھل", name_ur: "تھل",
    slug: "thall", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Frontier Fort Town connecting Hangu, Kurram & North Waziristan", tagline_ur: "ہنگو، کرم اور شمالی وزیرستان کا سنگم",
    population: "120K+", count: 85,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 271,
    nameEn: "Kulachi", name_en: "Kulachi",
    nameUr: "کلاچی", name_ur: "کلاچی",
    slug: "kulachi", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Historic Town in D.I. Khan known for Rod Kohi Irrigation", tagline_ur: "ڈیرہ اسماعیل خان کا قدیم قصبہ اور زرعی علاقہ",
    population: "95K+", count: 65,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 272,
    nameEn: "Paharpur", name_en: "Paharpur",
    nameUr: "پہاڑ پور", name_ur: "پہاڑ پور",
    slug: "paharpur", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Chashma Right Bank Canal Agriculture Center", tagline_ur: "چشمہ کینال پر زرعی اناج اور کھجوروں کی پیداوار",
    population: "110K+", count: 75,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 273,
    nameEn: "Naurang", name_en: "Naurang",
    nameUr: "نورنگ", name_ur: "نورنگ",
    slug: "naurang", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Major Commercial Junction in Lakki Marwat", tagline_ur: "لکی مروت کا سب سے بڑا تجارتی چوراہا اور بازار",
    population: "105K+", count: 80,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 274,
    nameEn: "Chakdara", name_en: "Chakdara",
    nameUr: "چکدرہ", name_ur: "چکدرہ",
    slug: "chakdara", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "University of Malakand & Gateway to Lower Dir", tagline_ur: "یونیورسٹی آف مالاکنڈ اور دیر کا مرکزی دروازہ",
    population: "115K+", count: 110,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 275,
    nameEn: "Drosh", name_en: "Drosh",
    nameUr: "دروش", name_ur: "دروش",
    slug: "drosh", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Second Largest City of Chitral with Flourishing Bazaars", tagline_ur: "چترال کا دوسرا بڑا تجارتی شہر اور زرعی وادی",
    population: "85K+", count: 80,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 276,
    nameEn: "Booni", name_en: "Booni",
    nameUr: "بونی", name_ur: "بونی",
    slug: "booni", province: "Khyber Pakhtunkhwa", province_ur: "خیبر پختونخوا", provinceSlug: "kp",
    tagline_en: "Headquarters of Upper Chitral & Shandur Pass Base", tagline_ur: "اپر چترال کا ضلعی صدر مقام اور شندور کا راستہ",
    population: "65K+", count: 70,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 277,
    nameEn: "Bela", name_en: "Bela",
    nameUr: "بیلہ", name_ur: "بیلہ",
    slug: "bela", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Capital of Lasbela State & Agricultural Oasis", tagline_ur: "ریاست لسبیلہ کا تاریخی دارالحکومت اور زرعی نخلستان",
    population: "130K+", count: 85,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 278,
    nameEn: "Uthal", name_en: "Uthal",
    nameUr: "اوتھل", name_ur: "اوتھل",
    slug: "uthal", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Lasbela University of Agriculture & Coastal Commercial Town", tagline_ur: "لسبیلہ یونیورسٹی اور ساحلی زون کا ضلعی صدر مقام",
    population: "120K+", count: 95,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 279,
    nameEn: "Dhadar", name_en: "Dhadar",
    nameUr: "ڈھادر", name_ur: "ڈھادر",
    slug: "dhadar", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Gateway to the Historic Bolan Pass", tagline_ur: "تاریخی درہ بولان کا دہانہ اور ضلع کچھی کا مرکز",
    population: "85K+", count: 65,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 280,
    nameEn: "Mach", name_en: "Mach",
    nameUr: "مچھ", name_ur: "مچھ",
    slug: "mach", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Famous Coal Mining Center in Bolan Gorge", tagline_ur: "درہ بولان میں کوئلے کی کان کنی کا بڑا قصبہ",
    population: "90K+", count: 70,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 281,
    nameEn: "Bhag", name_en: "Bhag",
    nameUr: "بھاگ", name_ur: "بھاگ",
    slug: "bhag", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Historic Agricultural Plain in Kachhi Basin", tagline_ur: "میدان کچھی کا زرعی اور روایتی مویشی منڈی",
    population: "75K+", count: 55,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 282,
    nameEn: "Gandawa", name_en: "Gandawa",
    nameUr: "گنداواہ", name_ur: "گنداواہ",
    slug: "gandawa", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Ancient Capital of Jhal Magsi District", tagline_ur: "ضلع جھل مگسی کا تاریخی دارالحکومت",
    population: "70K+", count: 50,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 283,
    nameEn: "Surab", name_en: "Surab",
    nameUr: "سوراب", name_ur: "سوراب",
    slug: "surab", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Strategic Crossroad connecting Quetta, Khuzdar & Panjgur", tagline_ur: "کوئٹہ، خضدار اور مکران کا مرکزی شاہراہی سنگم",
    population: "105K+", count: 75,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 284,
    nameEn: "Dalbandin", name_en: "Dalbandin",
    nameUr: "دالبندین", name_ur: "دالبندین",
    slug: "dalbandin", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Reko Diq & Saindak Copper-Gold Mining Hub", tagline_ur: "ریکوڈک اور سیندک تانبے و سونے کے ذخائر کا مرکز",
    population: "110K+", count: 90,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 285,
    nameEn: "Taftan", name_en: "Taftan",
    nameUr: "تفتان", name_ur: "تفتان",
    slug: "taftan", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Pakistan-Iran International Trade Border Crossing", tagline_ur: "پاکستان اور ایران کا بین الاقوامی تجارتی بارڈر",
    population: "60K+", count: 110,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 286,
    nameEn: "Nok Kundi", name_en: "Nok Kundi",
    nameUr: "نوک کنڈی", name_ur: "نوک کنڈی",
    slug: "nok-kundi", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Mineral Rich Railway Town on the Trans-Balochistan Line", tagline_ur: "معدنیات سے مالا مال اور پاک ایران ریلوے قصبہ",
    population: "50K+", count: 65,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 287,
    nameEn: "Muslim Bagh", name_en: "Muslim Bagh",
    nameUr: "مسلم باغ", name_ur: "مسلم باغ",
    slug: "muslim-bagh", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "World-Class Chromite Mining & Apple Orchards", tagline_ur: "کرومائٹ مائننگ کا عالمی مرکز اور سیب کے باغات",
    population: "95K+", count: 75,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 288,
    nameEn: "Awaran", name_en: "Awaran",
    nameUr: "آواران", name_ur: "آواران",
    slug: "awaran", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Southern Balochistan District Headquarters & Dates Valley", tagline_ur: "جنوبی بلوچستان کا ضلعی صدر مقام اور کھجوروں کی وادی",
    population: "80K+", count: 50,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 289,
    nameEn: "Washuk", name_en: "Washuk",
    nameUr: "واشک", name_ur: "واشک",
    slug: "washuk", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Vast Desert District known for Camel Breeding & Dates", tagline_ur: "وسیع صحرائی ضلع، اونٹوں کی افزائش اور زراعت",
    population: "65K+", count: 45,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 290,
    nameEn: "Duki", name_en: "Duki",
    nameUr: "دوکی", name_ur: "دوکی",
    slug: "duki", province: "Balochistan", province_ur: "بلوچستان", provinceSlug: "balochistan",
    tagline_en: "Pakistan's Largest Coal Producing District", tagline_ur: "پاکستان میں اعلیٰ کوئلے کی پیداوار کا سب سے بڑا مرکز",
    population: "120K+", count: 115,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 291,
    nameEn: "Bhara Kahu", name_en: "Bhara Kahu",
    nameUr: "بھارہ کہو", name_ur: "بھارہ کہو",
    slug: "bhara-kahu", province: "Islamabad Capital Territory", province_ur: "وفاقی دارالحکومت", provinceSlug: "isb",
    tagline_en: "Major Commercial Hub & Gateway to Murree Hills", tagline_ur: "مری ایکسپریس وے پر اسلام آباد کا بڑا تجارتی مرکز",
    population: "250K+", count: 210,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 292,
    nameEn: "Rawat", name_en: "Rawat",
    nameUr: "روات", name_ur: "روات",
    slug: "rawat", province: "Islamabad Capital Territory", province_ur: "وفاقی دارالحکومت", provinceSlug: "isb",
    tagline_en: "Historic Gakkhar Fort & Industrial Triangle on GT Road", tagline_ur: "تاریخی روات قلعہ اور انڈسٹریل زون جی ٹی روڈ",
    population: "140K+", count: 175,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 293,
    nameEn: "Tarnol", name_en: "Tarnol",
    nameUr: "ترنول", name_ur: "ترنول",
    slug: "tarnol", province: "Islamabad Capital Territory", province_ur: "وفاقی دارالحکومت", provinceSlug: "isb",
    tagline_en: "Western Commercial Hub connecting Islamabad & KP", tagline_ur: "اسلام آباد کا مغربی تجارتی گیٹ وے اور ٹرانسپورٹ حب",
    population: "160K+", count: 155,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 294,
    nameEn: "Bani Gala", name_en: "Bani Gala",
    nameUr: "بنی گالہ", name_ur: "بنی گالہ",
    slug: "bani-gala", province: "Islamabad Capital Territory", province_ur: "وفاقی دارالحکومت", provinceSlug: "isb",
    tagline_en: "Scenic Lakeside Residential & Commercial Area on Rawal Lake", tagline_ur: "راول جھیل کے کنارے پرفضا رہائشی و کاروباری علاقہ",
    population: "110K+", count: 140,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 295,
    nameEn: "Dadyal", name_en: "Dadyal",
    nameUr: "ڈڈیال", name_ur: "ڈڈیال",
    slug: "dadyal", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Thriving Diaspora Hub & Scenic Mangla Dam Shores", tagline_ur: "اوورسیز کشمیریوں کا مرکز اور منگلا جھیل کے ساحل",
    population: "135K+", count: 140,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 296,
    nameEn: "Islamgarh", name_en: "Islamgarh",
    nameUr: "اسلام گڑھ", name_ur: "اسلام گڑھ",
    slug: "islamgarh", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Bustling Commercial Town on Mangla Reservoir", tagline_ur: "منگلا جھیل کے قریب میرپور کا بڑا تجارتی قصبہ",
    population: "90K+", count: 85,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 297,
    nameEn: "Sehnsa", name_en: "Sehnsa",
    nameUr: "سہنسہ", name_ur: "سہنسہ",
    slug: "sehnsa", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Lush Green Commercial Valley in Kotli District", tagline_ur: "ضلع کوٹلی کی خوبصورت سرسبز زرعی و کاروباری وادی",
    population: "115K+", count: 90,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 298,
    nameEn: "Charhoi", name_en: "Charhoi",
    nameUr: "چڑھوئی", name_ur: "چڑھوئی",
    slug: "charhoi", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Major Sub-Division Town with Thriving Local Markets", tagline_ur: "کوٹلی کا اہم سب ڈویژن قصبہ اور بازار",
    population: "105K+", count: 80,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 299,
    nameEn: "Barnala", name_en: "Barnala",
    nameUr: "برنالہ", name_ur: "برنالہ",
    slug: "barnala", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Southern AJK Agricultural Plain near Gujrat Border", tagline_ur: "پنجاب بارڈر کے قریب زرعی اجناس کی بڑی منڈی",
    population: "120K+", count: 95,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 300,
    nameEn: "Samahni", name_en: "Samahni",
    nameUr: "سماہنی", name_ur: "سماہنی",
    slug: "samahni", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Valley of Springs in Bhimber District", tagline_ur: "چشموں اور قدرتی مناظر سے مالا مال دلکش وادی",
    population: "85K+", count: 70,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 301,
    nameEn: "Hajira", name_en: "Hajira",
    nameUr: "حجیرہ", name_ur: "حجیرہ",
    slug: "hajira", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Key Valley Town connecting Rawalakot and Poonch", tagline_ur: "راولاکوٹ اور پونچھ کو ملانے والی اہم تجارتی وادی",
    population: "95K+", count: 85,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 302,
    nameEn: "Abbaspur", name_en: "Abbaspur",
    nameUr: "عباس پور", name_ur: "عباس پور",
    slug: "abbaspur", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Border Town with Rich Pine Covered Hills", tagline_ur: "پونچھ کے سرسبز پہاڑوں میں واقع اہم تجارتی قصبہ",
    population: "90K+", count: 75,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 303,
    nameEn: "Kel", name_en: "Kel",
    nameUr: "کیل", name_ur: "کیل",
    slug: "kel", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Famous Tourist Pearl of Upper Neelum Valley", tagline_ur: "وادی نیلم کا خوبصورت ترین پرفضا سیاحتی مقام",
    population: "45K+", count: 95,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 304,
    nameEn: "Sharda", name_en: "Sharda",
    nameUr: "شاردہ", name_ur: "شاردہ",
    slug: "sharda", province: "Azad Jammu & Kashmir", province_ur: "آزاد کشمیر", provinceSlug: "ajk",
    tagline_en: "Ancient Sharda Peeth University Ruins & Alpine Beauty", tagline_ur: "تاریخی شاردہ یونیورسٹی کا مسکن اور دلکش وادی",
    population: "40K+", count: 85,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 305,
    nameEn: "Passu", name_en: "Passu",
    nameUr: "پسو", name_ur: "پسو",
    slug: "passu", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Iconic Passu Cones, Glacier Treks & KKH Hub", tagline_ur: "مشہور پسو کونز اور گلیشیئرز کا عالمی سیاحتی مسکن",
    population: "25K+", count: 75,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  },
  {
    id: 306,
    nameEn: "Sost", name_en: "Sost",
    nameUr: "سوست", name_ur: "سوست",
    slug: "sost", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Last Town of Pakistan & Pak-China Dry Port", tagline_ur: "پاکستان چین خنجراب بارڈر کا پہلا ڈرائی پورٹ اور شہر",
    population: "35K+", count: 110,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800",
    featured: false
  },
  {
    id: 307,
    nameEn: "Gulmit", name_en: "Gulmit",
    nameUr: "گلمت", name_ur: "گلمت",
    slug: "gulmit", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Historic Capital of Upper Hunza (Gojal)", tagline_ur: "اپر ہنزہ (گوجال) کا تاریخی ثقافتی دارالحکومت",
    population: "30K+", count: 65,
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800",
    featured: false
  },
  {
    id: 308,
    nameEn: "Minapin", name_en: "Minapin",
    nameUr: "میناپن", name_ur: "میناپن",
    slug: "minapin", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Basecamp to Rakaposhi and Diran Peaks in Nagar", tagline_ur: "راکا پوشی اور دیران چوٹیوں کا ٹریکنگ بیس کیمپ",
    population: "20K+", count: 55,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800",
    featured: false
  },
  {
    id: 309,
    nameEn: "Danyor", name_en: "Danyor",
    nameUr: "دنیور", name_ur: "دنیور",
    slug: "danyor", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Commercial Suburb of Gilgit & Historic Suspension Bridge", tagline_ur: "گلگت شہر کا بڑا تجارتی مضافات اور معلق پل",
    population: "60K+", count: 85,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    featured: false
  },
  {
    id: 310,
    nameEn: "Juglot", name_en: "Juglot",
    nameUr: "جگلوٹ", name_ur: "جگلوٹ",
    slug: "juglot", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Junction of 3 Great Mountain Ranges: Himalayas, Karakoram & Hindu Kush", tagline_ur: "تین عظیم پہاڑی سلسلوں (ہمالیہ، قراقرم، ہندوکش) کا ملاپ",
    population: "55K+", count: 90,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    featured: false
  },
  {
    id: 311,
    nameEn: "Roundu", name_en: "Roundu",
    nameUr: "روندو", name_ur: "روندو",
    slug: "roundu", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Deep Indus River Gorge between Gilgit and Skardu", tagline_ur: "گلگت اور سکردو کے درمیان دریائے سندھ کی وادی",
    population: "45K+", count: 50,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    featured: false
  },
  {
    id: 312,
    nameEn: "Gupis", name_en: "Gupis",
    nameUr: "گوپس", name_ur: "گوپس",
    slug: "gupis", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "Gateway to Phander Valley, Shandur Pass & Trout Fisheries", tagline_ur: "وادی پھنڈر اور شندور پولو گراؤنڈ کا خوبصورت گیٹ وے",
    population: "40K+", count: 60,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    featured: false
  },
  {
    id: 313,
    nameEn: "Yasin", name_en: "Yasin",
    nameUr: "یاسین", name_ur: "یاسین",
    slug: "yasin", province: "Gilgit-Baltistan", province_ur: "گلگت بلتستان", provinceSlug: "gb",
    tagline_en: "High Mountain Valley of Brave Warriors & Historic Forts", tagline_ur: "تاریخی قلعوں اور خوبصورت پہاڑوں کی تاریخی وادی",
    population: "35K+", count: 50,
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
    featured: false
  }
];

// Featured cities for homepage
export const FEATURED_CITIES = CITIES.filter(c => c.featured);

// Get cities by province slug
export const getCitiesByProvince = (provinceSlug) => {
  const target = (provinceSlug || '').toLowerCase();
  return CITIES.filter(c => c.provinceSlug.toLowerCase() === target || c.province.toLowerCase().includes(target));
};

// Get city by slug
export const getCityBySlug = (slug) => {
  const target = (slug || '').toLowerCase();
  return CITIES.find(c => c.slug.toLowerCase() === target || c.nameEn.toLowerCase() === target || c.name_en?.toLowerCase() === target);
};
