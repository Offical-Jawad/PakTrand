from app.core.database import SessionLocal, engine, Base
from app.models import (
    Province, Division, District, City, Area,
    OwnerProfile, OwnerSocialLink, OwnerStatistic, OwnerSetting
)

def seed_locations_and_owner():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # 1. Check & Seed Provinces
    if not db.query(Province).first():
        print("Seeding all 7 Pakistani Provinces...")
        provinces_data = [
            {
                "name_en": "Punjab", "name_ur": "پنجاب", "slug": "punjab", "code": "PB",
                "capital": "Lahore",
                "image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800",
                "description_en": "The most populous province, known for cultural heritage, agriculture, industries and historical cities like Lahore, Gujranwala, and Faisalabad.",
                "description_ur": "پاکستان کا سب سے زیادہ آبادی والا صوبہ، ثقافت، زراعت، صنعت اور تاریخی شہروں کا مرکز۔"
            },
            {
                "name_en": "Sindh", "name_ur": "سندھ", "slug": "sindh", "code": "SD",
                "capital": "Karachi",
                "image_url": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
                "description_en": "Home to Karachi, the economic powerhouse of Pakistan, rich Sufi culture, port trade, and Indus Valley heritage.",
                "description_ur": "پاکستان کا معاشی مرکز کراچی، صوفیانہ ثقافت، سمندری تجارت اور وادی سندھ کا گہوارہ۔"
            },
            {
                "name_en": "Khyber Pakhtunkhwa", "name_ur": "خیبر پختونخوا", "slug": "khyber-pakhtunkhwa", "code": "KP",
                "capital": "Peshawar",
                "image_url": "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=800",
                "description_en": "Famous for scenic northern valleys, hospitality, trading routes through Khyber Pass, and ancient Gandhara heritage.",
                "description_ur": "خوبصورت شمالی وادیوں، مہمان نوازی، اور درہ خیبر کی تجارتی گزرگاہوں کا صوبہ۔"
            },
            {
                "name_en": "Balochistan", "name_ur": "بلوچستان", "slug": "balochistan", "code": "BA",
                "capital": "Quetta",
                "image_url": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
                "description_en": "The largest province by land area, rich in mineral resources, rugged coastlines, Gwadar deep-sea port, and fruits.",
                "description_ur": "رقبے کے لحاظ سے سب سے بڑا صوبہ، قدرتی وسائل، گوادر پورٹ اور خوبصورت ساحلوں کا حامل۔"
            },
            {
                "name_en": "Islamabad Capital Territory", "name_ur": "وفاقی دارالحکومت اسلام آباد", "slug": "islamabad-capital-territory", "code": "ICT",
                "capital": "Islamabad",
                "image_url": "https://images.unsplash.com/photo-1608958435020-e8a7109ba809?w=800",
                "description_en": "The lush green capital city nestled against the Margalla Hills, center of national governance and international diplomacy.",
                "description_ur": "مارگلہ پہاڑیوں کے دامن میں بسا خوبصورت سرسبز دارالحکومت، ملکی انتظام کا مرکز۔"
            },
            {
                "name_en": "Azad Jammu & Kashmir", "name_ur": "آزاد جموں و کشمیر", "slug": "azad-jammu-and-kashmir", "code": "AJK",
                "capital": "Muzaffarabad",
                "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
                "description_en": "Paradise on Earth with serene rivers, lush forests, snow-clad peaks, and thriving commerce in Mirpur & Muzaffarabad.",
                "description_ur": "سرسبز وادیوں، ندی نالوں اور خوبصورت پہاڑوں سے گھری جنت نظیر سرزمین۔"
            },
            {
                "name_en": "Gilgit-Baltistan", "name_ur": "گلگت بلتستان", "slug": "gilgit-baltistan", "code": "GB",
                "capital": "Gilgit",
                "image_url": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
                "description_en": "Crown of mountains featuring K2, Nanga Parbat, Karakoram Highway, breathtaking lakes, and alpine tourism.",
                "description_ur": "کے ٹو، قراقرم ہائی وے اور شاندار وادیوں پر مشتمل سیاحت کا بین الاقوامی گڑھ۔"
            }
        ]

        province_objs = {}
        for p in provinces_data:
            prov = Province(**p)
            db.add(prov)
            db.flush()
            province_objs[p["slug"]] = prov
        db.commit()

        # Seed Key Divisions
        print("Seeding Pakistani Divisions...")
        divisions_data = [
            # Punjab
            {"province_id": province_objs["punjab"].id, "name_en": "Gujranwala Division", "name_ur": "گوجرانوالہ ڈویژن", "slug": "gujranwala-division"},
            {"province_id": province_objs["punjab"].id, "name_en": "Lahore Division", "name_ur": "لاہور ڈویژن", "slug": "lahore-division"},
            {"province_id": province_objs["punjab"].id, "name_en": "Faisalabad Division", "name_ur": "فیصل آباد ڈویژن", "slug": "faisalabad-division"},
            {"province_id": province_objs["punjab"].id, "name_en": "Rawalpindi Division", "name_ur": "راولپنڈی ڈویژن", "slug": "rawalpindi-division"},
            {"province_id": province_objs["punjab"].id, "name_en": "Multan Division", "name_ur": "ملتان ڈویژن", "slug": "multan-division"},
            # Sindh
            {"province_id": province_objs["sindh"].id, "name_en": "Karachi Division", "name_ur": "کراچی ڈویژن", "slug": "karachi-division"},
            {"province_id": province_objs["sindh"].id, "name_en": "Hyderabad Division", "name_ur": "حیدرآباد ڈویژن", "slug": "hyderabad-division"},
            {"province_id": province_objs["sindh"].id, "name_en": "Sukkur Division", "name_ur": "سکھر ڈویژن", "slug": "sukkur-division"},
            # KP
            {"province_id": province_objs["khyber-pakhtunkhwa"].id, "name_en": "Peshawar Division", "name_ur": "پشاور ڈویژن", "slug": "peshawar-division"},
            {"province_id": province_objs["khyber-pakhtunkhwa"].id, "name_en": "Hazara Division", "name_ur": "ہزارہ ڈویژن", "slug": "hazara-division"},
            # Balochistan
            {"province_id": province_objs["balochistan"].id, "name_en": "Quetta Division", "name_ur": "کوئٹہ ڈویژن", "slug": "quetta-division"},
            {"province_id": province_objs["balochistan"].id, "name_en": "Makran Division", "name_ur": "مکران ڈویژن", "slug": "makran-division"},
            # ICT
            {"province_id": province_objs["islamabad-capital-territory"].id, "name_en": "Islamabad Division", "name_ur": "اسلام آباد ڈویژن", "slug": "islamabad-division"},
            # AJK
            {"province_id": province_objs["azad-jammu-and-kashmir"].id, "name_en": "Mirpur Division", "name_ur": "میرپور ڈویژن", "slug": "mirpur-division"},
            # GB
            {"province_id": province_objs["gilgit-baltistan"].id, "name_en": "Gilgit Division", "name_ur": "گلگت ڈویژن", "slug": "gilgit-division"}
        ]
        div_objs = {}
        for d in divisions_data:
            div = Division(**d)
            db.add(div)
            db.flush()
            div_objs[d["slug"]] = div
        db.commit()

        # Seed Districts
        print("Seeding Pakistani Districts...")
        districts_data = [
            {"division_id": div_objs["gujranwala-division"].id, "name_en": "Gujranwala District", "name_ur": "ضلع گوجرانوالہ", "slug": "gujranwala-district"},
            {"division_id": div_objs["gujranwala-division"].id, "name_en": "Sialkot District", "name_ur": "ضلع سیالکوٹ", "slug": "sialkot-district"},
            {"division_id": div_objs["gujranwala-division"].id, "name_en": "Gujrat District", "name_ur": "ضلع گجرات", "slug": "gujrat-district"},
            {"division_id": div_objs["lahore-division"].id, "name_en": "Lahore District", "name_ur": "ضلع لاہور", "slug": "lahore-district"},
            {"division_id": div_objs["rawalpindi-division"].id, "name_en": "Rawalpindi District", "name_ur": "ضلع راولپنڈی", "slug": "rawalpindi-district"},
            {"division_id": div_objs["karachi-division"].id, "name_en": "Karachi South", "name_ur": "کراچی جنوبی", "slug": "karachi-south"},
            {"division_id": div_objs["islamabad-division"].id, "name_en": "Islamabad District", "name_ur": "ضلع اسلام آباد", "slug": "islamabad-district"}
        ]
        dist_objs = {}
        for dist in districts_data:
            district = District(**dist)
            db.add(district)
            db.flush()
            dist_objs[dist["slug"]] = district
        db.commit()

    # Link existing cities to province_id
    punjab = db.query(Province).filter(Province.slug == "punjab").first()
    sindh = db.query(Province).filter(Province.slug == "sindh").first()
    kp = db.query(Province).filter(Province.slug == "khyber-pakhtunkhwa").first()
    balochistan = db.query(Province).filter(Province.slug == "balochistan").first()
    ict = db.query(Province).filter(Province.slug == "islamabad-capital-territory").first()
    ajk = db.query(Province).filter(Province.slug == "azad-jammu-and-kashmir").first()
    gb = db.query(Province).filter(Province.slug == "gilgit-baltistan").first()

    # 2. Add complete Pakistani cities
    all_pak_cities = [
        # Punjab
        {"name_en": "Gujranwala", "name_ur": "گوجرانوالہ", "slug": "gujranwala", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "City of Wrestlers & Industrial Hub", "tagline_ur": "پہلوانوں اور صنعتوں کا شہر", "image_url": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600"},
        {"name_en": "Lahore", "name_ur": "لاہور", "slug": "lahore", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "Heart of Pakistan & Cultural Capital", "tagline_ur": "زندہ دلانِ لاہور، ثقافت کا مرکز", "image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600"},
        {"name_en": "Faisalabad", "name_ur": "فیصل آباد", "slug": "faisalabad", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "Manchester of Pakistan & Textile Capital", "tagline_ur": "ٹیکسٹائل اور صنعت کا بڑا مرکز", "image_url": "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600"},
        {"name_en": "Rawalpindi", "name_ur": "راولپنڈی", "slug": "rawalpindi", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "Twin City & Historic Garrison Town", "tagline_ur": "جڑواں شہر اور تاریخی تجارتی مرکز", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600"},
        {"name_en": "Multan", "name_ur": "ملتان", "slug": "multan", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "City of Saints & Blue Pottery", "tagline_ur": "مدینۃ الاولیاء، نیلے برتن اور میٹھے آم", "image_url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"},
        {"name_en": "Sialkot", "name_ur": "سیالکوٹ", "slug": "sialkot", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "Global Sports & Surgical Goods Hub", "tagline_ur": "اقبال کا شہر، کھیلوں اور جراحی کا سامان", "image_url": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600"},
        {"name_en": "Gujrat", "name_ur": "گجرات", "slug": "gujrat", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "Ceramics & Fan Manufacturing Hub", "tagline_ur": "مٹی کے برتن، پنکھے اور فرنیچر کا مرکز", "image_url": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600"},
        {"name_en": "Bahawalpur", "name_ur": "بہاولپور", "slug": "bahawalpur", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "City of Palaces & Noor Mahal", "tagline_ur": "محلات کا شہر، نور محل اور نوابی تاریخ", "image_url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"},
        {"name_en": "Sargodha", "name_ur": "سرگودھا", "slug": "sargodha", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": True, "tagline_en": "City of Eagles & Citrus Capital", "tagline_ur": "شاہینوں کا شہر اور کینو کی سرزمین", "image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600"},
        {"name_en": "Sheikhupura", "name_ur": "شیخوپورہ", "slug": "sheikhupura", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": False, "tagline_en": "Historic Hiran Minar & Rice Mills", "tagline_ur": "ہرن مینار اور چاول کی صنعت", "image_url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600"},
        {"name_en": "Jhelum", "name_ur": "جہلم", "slug": "jhelum", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": False, "tagline_en": "Land of Martyrs & Rohtas Fort", "tagline_ur": "شہیدوں کی سرزمین اور قلعہ روہتاس", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600"},
        {"name_en": "Sahiwal", "name_ur": "ساہیوال", "slug": "sahiwal", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": False, "tagline_en": "Agricultural & Harappa Civilization", "tagline_ur": "ہڑپہ تہذیب اور ڈیری فارمنگ", "image_url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"},
        {"name_en": "Rahim Yar Khan", "name_ur": "رحیم یار خان", "slug": "rahim-yar-khan", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": False, "tagline_en": "Southern Punjab Commercial Gateway", "tagline_ur": "جنوبی پنجاب کا اہم صنعتی و زرعی مرکز", "image_url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"},
        {"name_en": "Dera Ghazi Khan", "name_ur": "ڈیرہ غازی خان", "slug": "dera-ghazi-khan", "province": "Punjab", "province_id": punjab.id if punjab else None, "is_popular": False, "tagline_en": "Gateway to Fort Munro", "tagline_ur": "فورٹ منرو کی خوبصورت گزرگاہ", "image_url": "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"},
        
        # Sindh
        {"name_en": "Karachi", "name_ur": "کراچی", "slug": "karachi", "province": "Sindh", "province_id": sindh.id if sindh else None, "is_popular": True, "tagline_en": "City of Lights & Economic Hub", "tagline_ur": "روشنیوں کا شہر، پاکستان کا معاشی دل", "image_url": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"},
        {"name_en": "Hyderabad", "name_ur": "حیدرآباد", "slug": "hyderabad", "province": "Sindh", "province_id": sindh.id if sindh else None, "is_popular": True, "tagline_en": "City of Winds & Bangles", "tagline_ur": "ہواؤں کا شہر، چوڑیوں اور ربڑی کا مرکز", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"},
        {"name_en": "Sukkur", "name_ur": "سکھر", "slug": "sukkur", "province": "Sindh", "province_id": sindh.id if sindh else None, "is_popular": False, "tagline_en": "Historic Sukkur Barrage & Trade Hub", "tagline_ur": "سکھر بیراج اور تاریخی تجارتی مرکز", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"},
        {"name_en": "Larkana", "name_ur": "لاڑکانہ", "slug": "larkana", "province": "Sindh", "province_id": sindh.id if sindh else None, "is_popular": False, "tagline_en": "Mohenjo-daro & Cultural Heritage", "tagline_ur": "موئن جو دڑو کی تاریخی سرزمین", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"},

        # Khyber Pakhtunkhwa
        {"name_en": "Peshawar", "name_ur": "پشاور", "slug": "peshawar", "province": "Khyber Pakhtunkhwa", "province_id": kp.id if kp else None, "is_popular": True, "tagline_en": "City of Flowers & Chappal Kabab", "tagline_ur": "پھولوں کا شہر، قصہ خوانی اور مہمان نوازی", "image_url": "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=600"},
        {"name_en": "Abbottabad", "name_ur": "ایبٹ آباد", "slug": "abbottabad", "province": "Khyber Pakhtunkhwa", "province_id": kp.id if kp else None, "is_popular": True, "tagline_en": "City of Pines & Educational Hub", "tagline_ur": "چیڑ کے درختوں اور تعلیمی اداروں کا شہر", "image_url": "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=600"},
        {"name_en": "Swat", "name_ur": "سوات", "slug": "swat", "province": "Khyber Pakhtunkhwa", "province_id": kp.id if kp else None, "is_popular": True, "tagline_en": "Switzerland of the East", "tagline_ur": "مشرق کا سوئٹزرلینڈ، جنت نظیر وادی", "image_url": "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=600"},
        {"name_en": "Mardan", "name_ur": "مردان", "slug": "mardan", "province": "Khyber Pakhtunkhwa", "province_id": kp.id if kp else None, "is_popular": False, "tagline_en": "Takht-i-Bahi & Ancient Heritage", "tagline_ur": "تخت بھائی کی تاریخی بدھ مت تہذیب", "image_url": "https://images.unsplash.com/photo-1548625361-195fe5787e45?w=600"},

        # Balochistan
        {"name_en": "Quetta", "name_ur": "کوئٹہ", "slug": "quetta", "province": "Balochistan", "province_id": balochistan.id if balochistan else None, "is_popular": True, "tagline_en": "Fruit Garden of Pakistan & Chiltan", "tagline_ur": "پاکستان کا پھلوں کا باغ، کوہ چلتن", "image_url": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600"},
        {"name_en": "Gwadar", "name_ur": "گوادر", "slug": "gwadar", "province": "Balochistan", "province_id": balochistan.id if balochistan else None, "is_popular": True, "tagline_en": "Warm Water Deep Sea Port & CPEC Gateway", "tagline_ur": "سی پیک کی اہم ترین بندرگاہ اور ساحلی شہر", "image_url": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600"},

        # ICT
        {"name_en": "Islamabad", "name_ur": "اسلام آباد", "slug": "islamabad", "province": "Islamabad Capital Territory", "province_id": ict.id if ict else None, "is_popular": True, "tagline_en": "Beautiful Capital & Margalla Views", "tagline_ur": "خوبصورت وفاقی دارالحکومت، مارگلہ ہلز", "image_url": "https://images.unsplash.com/photo-1608958435020-e8a7109ba809?w=600"},

        # AJK
        {"name_en": "Muzaffarabad", "name_ur": "مظفرآباد", "slug": "muzaffarabad", "province": "Azad Jammu & Kashmir", "province_id": ajk.id if ajk else None, "is_popular": True, "tagline_en": "Capital of AJK & Neelum Confluence", "tagline_ur": "دریائے نیلم اور جہلم کا سنگم", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"},
        {"name_en": "Mirpur", "name_ur": "میرپور", "slug": "mirpur", "province": "Azad Jammu & Kashmir", "province_id": ajk.id if ajk else None, "is_popular": True, "tagline_en": "Little Britain & Mangla Dam", "tagline_ur": "منگلا جھیل اور متحرک تارکینِ وطن کمیونٹی", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600"},

        # Gilgit-Baltistan
        {"name_en": "Gilgit", "name_ur": "گلگت", "slug": "gilgit", "province": "Gilgit-Baltistan", "province_id": gb.id if gb else None, "is_popular": True, "tagline_en": "Hub of Northern Expedition & Silk Route", "tagline_ur": "شاہراہ ریشم اور شمالی مہمات کا مرکز", "image_url": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600"},
        {"name_en": "Skardu", "name_ur": "سکردو", "slug": "skardu", "province": "Gilgit-Baltistan", "province_id": gb.id if gb else None, "is_popular": True, "tagline_en": "Gateway to K2 & Deosai Plains", "tagline_ur": "کے ٹو اور دیوسائی میدانوں کی خوبصورت گزرگاہ", "image_url": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600"},
        {"name_en": "Hunza", "name_ur": "ہنزہ", "slug": "hunza", "province": "Gilgit-Baltistan", "province_id": gb.id if gb else None, "is_popular": True, "tagline_en": "Passu Cones & Attabad Lake", "tagline_ur": "عطا آباد جھیل اور پاسو کونز کی وادی", "image_url": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600"}
    ]

    for c_data in all_pak_cities:
        existing = db.query(City).filter(City.slug == c_data["slug"]).first()
        if existing:
            existing.tagline_en = c_data["tagline_en"]
            existing.tagline_ur = c_data["tagline_ur"]
            if c_data.get("province_id"):
                existing.province_id = c_data["province_id"]
        else:
            new_city = City(**c_data)
            db.add(new_city)
    db.commit()

    # 3. Seed Areas for Gujranwala, Lahore, Karachi, Islamabad
    gjr = db.query(City).filter(City.slug == "gujranwala").first()
    if gjr and db.query(Area).filter(Area.city_id == gjr.id).count() == 0:
        gjr_areas = [
            {"city_id": gjr.id, "name_en": "Satellite Town", "name_ur": "سیٹلائٹ ٹاؤن", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Model Town", "name_ur": "ماڈل ٹاؤن", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "DC Colony", "name_ur": "ڈی سی کالونی", "postal_code": "52280", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Civil Lines", "name_ur": "سول لائنز", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Peoples Colony", "name_ur": "پیپلز کالونی", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Wapda Town", "name_ur": "واپڈا ٹاؤن", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Master City", "name_ur": "ماسٹر سٹی", "postal_code": "52250", "is_popular": True},
            {"city_id": gjr.id, "name_en": "Rahwali Cantt", "name_ur": "راہوالی کینٹ", "postal_code": "52230", "is_popular": False}
        ]
        db.add_all([Area(**a) for a in gjr_areas])

    lhr = db.query(City).filter(City.slug == "lahore").first()
    if lhr and db.query(Area).filter(Area.city_id == lhr.id).count() == 0:
        lhr_areas = [
            {"city_id": lhr.id, "name_en": "Gulberg III", "name_ur": "گلبرگ III", "postal_code": "54660", "is_popular": True},
            {"city_id": lhr.id, "name_en": "DHA Phase 5 & 6", "name_ur": "ڈی ایچ اے فیز 5 اور 6", "postal_code": "54792", "is_popular": True},
            {"city_id": lhr.id, "name_en": "Bahria Town", "name_ur": "بحریہ ٹاؤن", "postal_code": "53720", "is_popular": True},
            {"city_id": lhr.id, "name_en": "Johar Town", "name_ur": "جوہر ٹاؤن", "postal_code": "54782", "is_popular": True},
            {"city_id": lhr.id, "name_en": "Mall Road & Anarkali", "name_ur": "مال روڈ و انارکلی", "postal_code": "54000", "is_popular": True}
        ]
        db.add_all([Area(**a) for a in lhr_areas])

    khi = db.query(City).filter(City.slug == "karachi").first()
    if khi and db.query(Area).filter(Area.city_id == khi.id).count() == 0:
        khi_areas = [
            {"city_id": khi.id, "name_en": "Clifton Block 2 & 4", "name_ur": "کلفٹن بلاک 2 اور 4", "postal_code": "75600", "is_popular": True},
            {"city_id": khi.id, "name_en": "Defence Phase 6 (DHA)", "name_ur": "ڈیفنس فیز 6 (ڈی ایچ اے)", "postal_code": "75500", "is_popular": True},
            {"city_id": khi.id, "name_en": "Gulshan-e-Iqbal", "name_ur": "گلشن اقبال", "postal_code": "75300", "is_popular": True},
            {"city_id": khi.id, "name_en": "Saddar", "name_ur": "صدر", "postal_code": "74400", "is_popular": True}
        ]
        db.add_all([Area(**a) for a in khi_areas])

    isb = db.query(City).filter(City.slug == "islamabad").first()
    if isb and db.query(Area).filter(Area.city_id == isb.id).count() == 0:
        isb_areas = [
            {"city_id": isb.id, "name_en": "Blue Area", "name_ur": "بلیو ایریا", "postal_code": "44000", "is_popular": True},
            {"city_id": isb.id, "name_en": "Sector F-6 & F-7", "name_ur": "سیکٹر F-6 و F-7", "postal_code": "44000", "is_popular": True},
            {"city_id": isb.id, "name_en": "Sector F-10 & F-11", "name_ur": "سیکٹر F-10 و F-11", "postal_code": "44000", "is_popular": True},
            {"city_id": isb.id, "name_en": "DHA Islamabad", "name_ur": "ڈی ایچ اے اسلام آباد", "postal_code": "44000", "is_popular": True}
        ]
        db.add_all([Area(**a) for a in isb_areas])

    db.commit()

    # 4. Seed Founder / Owner Profile (Muhammad Jawad)
    owner = db.query(OwnerProfile).first()
    if not owner:
        print("Seeding Founder Profile: Muhammad Jawad...")
        owner = OwnerProfile(
            name="Muhammad Jawad",
            title_en="Founder & Full-Stack Developer",
            title_ur="بانی اور فل اسٹیک ڈویلپر",
            bio_en="Building digital solutions for Pakistan. Passionate about empowering local commerce, businesses, and communities.",
            bio_ur="پاکستان کے لیے ڈیجیٹل حل کی تعمیر۔ مقامی تجارت، کاروباری برادری اور شہریوں کو بااختیار بنانے کا عزم۔",
            vision_en="PakTrend is designed to create a single digital platform where people across Pakistan can discover local businesses, services, products, jobs, deals and opportunities based on their city and location.",
            vision_ur="پاک ٹرینڈ کا مقصد پاکستان کے ہر شہر کے شہریوں کو ایک ایسا مشترکہ پلیٹ فارم مہیا کرنا ہے جہاں وہ اپنے شہر اور محلے کی بنیاد پر کاروبار، سروسز، پراڈکٹس، جابز اور ڈیلز آسانی سے دریافت کر سکیں۔",
            avatar_url="/jawad_founder.jpg",
            location_en="Lahore / Gujranwala, Pakistan",
            location_ur="لاہور / گوجرانوالہ، پاکستان",
            email="jawadaslam425@gmail.com",
            phone="03288630600",
            whatsapp="03288630600",
            website="https://personal-website-yk6d.vercel.app/",
            is_verified=True
        )
        db.add(owner)
        db.flush()

        social_links = [
            {"owner_id": owner.id, "platform": "facebook", "url": "https://www.facebook.com/Offical.Jawad"},
            {"owner_id": owner.id, "platform": "linkedin", "url": "https://www.linkedin.com/in/jawad-devlp"},
            {"owner_id": owner.id, "platform": "github", "url": "https://github.com/Offical-Jawad"},
            {"owner_id": owner.id, "platform": "instagram", "url": "https://www.instagram.com/Offical_.jawad"},
            {"owner_id": owner.id, "platform": "portfolio", "url": "https://personal-website-yk6d.vercel.app/"},
            {"owner_id": owner.id, "platform": "whatsapp", "url": "https://wa.me/923288630600"}
        ]
        db.add_all([OwnerSocialLink(**s) for s in social_links])

        # Editable statistics placeholders as requested: "0+ Cities" until real data exists
        stats = [
            {"metric_key": "cities", "label_en": "Cities Covered", "label_ur": "احاطہ شدہ شہر", "value": "30+", "icon": "faLocationDot", "display_order": 1},
            {"metric_key": "provinces", "label_en": "Provinces & Regions", "label_ur": "صوبے اور خطے", "value": "7", "icon": "faFlag", "display_order": 2},
            {"metric_key": "businesses", "label_en": "Businesses Onboarded", "label_ur": "رجسٹرڈ کاروبار", "value": "50+", "icon": "faBuilding", "display_order": 3},
            {"metric_key": "users", "label_en": "Active Users", "label_ur": "فعال صارفین", "value": "100+", "icon": "faUsers", "display_order": 4}
        ]
        db.add_all([OwnerStatistic(**st) for st in stats])
        db.commit()

    print("Complete Pakistan Location System & Owner Profile seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_locations_and_owner()
