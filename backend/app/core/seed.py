from app.core.database import SessionLocal, engine, Base
from app.core.security import get_password_hash
from app.models import (
    User, Role, Province, Division, District, City, Area, Category, Subcategory,
    Business, BusinessHour, Product, Service,
    Restaurant, RestaurantMenuCategory, MenuItem,
    Job, Property, Vehicle, Deal, Review, Notification,
    VerificationRequest, SubscriptionPlan,
    OwnerProfile, OwnerSocialLink, OwnerStatistic, OwnerMessage
)

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    if db.query(Business).first():
        print("Database already seeded.")
        db.close()
        return

    # Seed roles if missing
    if not db.query(Role).first():
        roles = [
            Role(id=1, name="customer", description="General consumer searching and buying"),
            Role(id=2, name="business_owner", description="Business entity owner"),
            Role(id=3, name="seller", description="E-commerce product seller"),
            Role(id=4, name="service_provider", description="Local professional / artisan"),
            Role(id=5, name="agent", description="Real estate or auto agent"),
            Role(id=6, name="admin", description="Platform super administrator")
        ]
        db.add_all(roles)
        db.commit()

    # 2. Users
    admin_user = db.query(User).filter(User.email == "admin@paktrend.pk").first()
    demo_user = db.query(User).filter(User.email == "user@paktrend.pk").first()
    biz_owner = db.query(User).filter(User.email == "owner@paktrend.pk").first()

    if not admin_user:
        admin_user = User(
            email="admin@paktrend.pk",
            hashed_password=get_password_hash("admin123"),
            name="PakTrend Administrator",
            phone="03001234567",
            city="Lahore",
            role_id=6,
            is_active=True,
            is_verified=True,
            avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
        )
        demo_user = User(
            email="user@paktrend.pk",
            hashed_password=get_password_hash("user123"),
            name="Muhammad Hamza",
            phone="03217654321",
            city="Lahore",
            role_id=1,
            is_active=True,
            is_verified=True,
            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
        )
        biz_owner = User(
            email="owner@paktrend.pk",
            hashed_password=get_password_hash("owner123"),
            name="Tariq Mehmood",
            phone="03129876543",
            city="Gujranwala",
            role_id=2,
            is_active=True,
            is_verified=True,
            avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
        )
        db.add_all([admin_user, demo_user, biz_owner])
        db.commit()

    # 3. Cities
    if not db.query(City).first():
        cities = [
            City(name_en="Lahore", name_ur="لاہور", slug="lahore", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600"),
            City(name_en="Karachi", name_ur="کراچی", slug="karachi", province="Sindh", is_popular=True, image_url="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"),
            City(name_en="Islamabad", name_ur="اسلام آباد", slug="islamabad", province="Federal", is_popular=True, image_url="https://images.unsplash.com/photo-1608958435020-e8a7109ba809?w=600"),
            City(name_en="Rawalpindi", name_ur="راولپنڈی", slug="rawalpindi", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600"),
            City(name_en="Faisalabad", name_ur="فیصل آباد", slug="faisalabad", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=600"),
            City(name_en="Gujranwala", name_ur="گوجرانوالہ", slug="gujranwala", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600"),
            City(name_en="Sialkot", name_ur="سیالکوٹ", slug="sialkot", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600"),
            City(name_en="Multan", name_ur="ملتان", slug="multan", province="Punjab", is_popular=True, image_url="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600"),
            City(name_en="Peshawar", name_ur="پشاور", slug="peshawar", province="Khyber Pakhtunkhwa", is_popular=True, image_url="https://images.unsplash.com/photo-1548625361-195fe5787e45?w=600"),
            City(name_en="Quetta", name_ur="کوئٹہ", slug="quetta", province="Balochistan", is_popular=True, image_url="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600"),
            City(name_en="Hyderabad", name_ur="حیدرآباد", slug="hyderabad", province="Sindh", is_popular=True, image_url="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600")
        ]
        db.add_all(cities)
        db.commit()

    # 4. Categories
    if not db.query(Category).first():
        categories = [
            Category(name_en="Businesses", name_ur="کاروبار", slug="businesses", icon="faBuilding", description="Local companies, shops, and retail stores"),
            Category(name_en="Products", name_ur="پراڈکٹس", slug="products", icon="faCartShopping", description="Electronics, fashion, mobiles and goods"),
            Category(name_en="Services", name_ur="سروسز", slug="services", icon="faSliders", description="Electricians, plumbers, tech and home services"),
            Category(name_en="Restaurants", name_ur="ریسٹورنٹس", slug="restaurants", icon="faUtensils", description="Pakistani, BBQ, Fast Food, and Cafes"),
            Category(name_en="Jobs", name_ur="ملازمتیں", slug="jobs", icon="faBriefcase", description="IT, sales, engineering and remote jobs"),
            Category(name_en="Property", name_ur="پراپرٹی", slug="property", icon="faHouse", description="Houses, plots, flats, and commercial shops"),
            Category(name_en="Cars & Bikes", name_ur="گاڑیاں اور موٹرسائیکلیں", slug="vehicles", icon="faCar", description="New and used vehicles across Pakistan"),
            Category(name_en="Deals", name_ur="ڈیلز اور ڈسکاؤنٹ", slug="deals", icon="faTag", description="Exclusive Pakistani shopping deals & coupons")
        ]
        db.add_all(categories)
        db.commit()

    # 5. Businesses (Sample realistic Pakistani data)
    businesses = [
        Business(
            owner_id=biz_owner.id,
            name="ABC Electronics",
            slug="abc-electronics-gujranwala",
            tagline="Guaranteed Original Inverters, Solar & Home Appliances",
            description="Leading distributor of solar systems, smart televisions, air conditioners, and kitchen appliances in Gujranwala with official warranty.",
            category_id=1,
            city="Gujranwala",
            area="Model Town",
            address="Shop 14-16, Rehman Center, Model Town, Gujranwala",
            phone="055-3841299",
            whatsapp="03007412345",
            email="contact@abcelectronics.pk",
            website="https://abcelectronics.pk",
            logo="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=150",
            cover_image="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800",
            rating=4.9,
            review_count=128,
            is_verified=True,
            is_featured=True,
            is_open=True,
            price_level="$$"
        ),
        Business(
            owner_id=biz_owner.id,
            name="Digital Solutions Pakistan",
            slug="digital-solutions-pakistan-lahore",
            tagline="Enterprise Software, Web & Mobile App Development",
            description="Award-winning IT software house based in Arfa Software Technology Park, Lahore. Providing modern digital transformation and AI solutions.",
            category_id=1,
            city="Lahore",
            area="Gulberg III / Ferozepur Road",
            address="Floor 12, Arfa Software Technology Park, Lahore",
            phone="042-35889012",
            whatsapp="03214567890",
            email="hello@digitalsolutions.pk",
            website="https://digitalsolutions.pk",
            logo="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150",
            cover_image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
            rating=4.8,
            review_count=84,
            is_verified=True,
            is_featured=True,
            is_open=True,
            price_level="$$$"
        ),
        Business(
            owner_id=biz_owner.id,
            name="City Bites Restaurant",
            slug="city-bites-restaurant-islamabad",
            tagline="Finest Charcoal BBQ, Karahi & Continental Dining",
            description="Premier family dining spot in F-7 Markaz Islamabad offering authentic Shinwari Karahi, Sajji, handi, and artisanal mocktails.",
            category_id=4,
            city="Islamabad",
            area="F-7 Markaz",
            address="Plot 18, Block B, F-7 Markaz, Jinnah Super, Islamabad",
            phone="051-2654321",
            whatsapp="03335123456",
            email="info@citybites.pk",
            website="https://citybites.pk",
            logo="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=150",
            cover_image="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
            rating=4.7,
            review_count=210,
            is_verified=True,
            is_featured=True,
            is_open=True,
            price_level="$$"
        ),
        Business(
            owner_id=biz_owner.id,
            name="Pak Auto Hub",
            slug="pak-auto-hub-rawalpindi",
            tagline="Certified Pre-Owned Cars & Japanese Imports",
            description="Rawalpindi's trusted vehicle showroom with 200+ point inspection report, genuine auction sheets, and direct bank financing assistance.",
            category_id=1,
            city="Rawalpindi",
            area="Peshawar Road",
            address="Main Peshawar Road, Near Westridge 1, Rawalpindi",
            phone="051-5471188",
            whatsapp="03015556677",
            email="sales@pakautohub.pk",
            website="https://pakautohub.pk",
            logo="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=150",
            cover_image="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
            rating=4.9,
            review_count=165,
            is_verified=True,
            is_featured=True,
            is_open=True,
            price_level="$$$"
        )
    ]
    db.add_all(businesses)
    db.commit()

    # 6. Products
    products = [
        Product(
            business_id=1,
            seller_id=biz_owner.id,
            name="Samsung 65\" Crystal UHD 4K Smart TV",
            slug="samsung-65-crystal-uhd-4k-smart-tv",
            category="Electronics",
            brand="Samsung",
            price=215000,
            original_price=245000,
            discount_percent=12,
            condition="New",
            description="Vibrant crystal color, HDR10+, Smart Hub, and voice assistant with official 1-year Samsung Pakistan warranty.",
            city="Gujranwala",
            rating=4.9,
            review_count=34,
            image_url="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600"
        ),
        Product(
            business_id=1,
            seller_id=biz_owner.id,
            name="Inverex Veyron 5.2kW Solar Inverter",
            slug="inverex-veyron-52kw-solar-inverter",
            category="Solar & Energy",
            brand="Inverex",
            price=275000,
            original_price=299000,
            discount_percent=8,
            condition="New",
            description="Pure sine wave hybrid inverter with MPPT solar charge controller and mobile WiFi monitoring app.",
            city="Lahore",
            rating=4.8,
            review_count=52,
            image_url="https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600"
        ),
        Product(
            business_id=2,
            seller_id=biz_owner.id,
            name="Apple iPhone 15 Pro Max 256GB PTA Approved",
            slug="apple-iphone-15-pro-max-pta-approved",
            category="Mobiles",
            brand="Apple",
            price=485000,
            original_price=510000,
            discount_percent=5,
            condition="New",
            description="Natural Titanium, physical dual SIM + eSIM, 100% genuine sealed box with official PTA tax paid receipt.",
            city="Karachi",
            rating=5.0,
            review_count=67,
            image_url="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600"
        )
    ]
    db.add_all(products)
    db.commit()

    # 7. Services
    services = [
        Service(
            name="Professional AC Installation & Gas Refill",
            slug="professional-ac-service-lahore",
            category="AC Technician",
            description="Expert split/inverter AC deep master cleaning, leak test, refrigerant R410A / R32 top up, and 30-day service warranty.",
            price_starts_from=2500,
            experience_years=7,
            city="Lahore",
            area="DHA & Gulberg",
            phone="03001239876",
            whatsapp="03001239876",
            rating=4.9,
            review_count=88,
            image_url="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600"
        ),
        Service(
            name="Complete House Wiring & Electrician Services",
            slug="complete-house-wiring-electrician-islamabad",
            category="Electrician",
            description="Short circuit troubleshooting, DB dressing, breaker replacement, UPS and solar changeover switch wiring in Islamabad and Rawalpindi.",
            price_starts_from=1500,
            experience_years=10,
            city="Islamabad",
            area="F-6, F-7, G-11, Bahria Town",
            phone="03339871234",
            whatsapp="03339871234",
            rating=4.8,
            review_count=112,
            image_url="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
        )
    ]
    db.add_all(services)
    db.commit()

    # 8. Restaurants
    rest = Restaurant(
        business_id=3,
        name="City Bites Charcoal & Karahi",
        slug="city-bites-charcoal-karahi-islamabad",
        cuisine="Pakistani & BBQ",
        city="Islamabad",
        area="F-7 Markaz",
        address="Jinnah Super Market, F-7, Islamabad",
        phone="051-2654321",
        whatsapp="03335123456",
        rating=4.8,
        review_count=210,
        delivery_available=True,
        image_url="https://images.unsplash.com/photo-1544025162-d76694265947?w=600"
    )
    db.add(rest)
    db.commit()
    db.refresh(rest)

    cat1 = RestaurantMenuCategory(restaurant_id=rest.id, name="Desi Karahi & Handi")
    cat2 = RestaurantMenuCategory(restaurant_id=rest.id, name="Charcoal BBQ")
    db.add_all([cat1, cat2])
    db.commit()

    db.add_all([
        MenuItem(category_id=cat1.id, name="Special Mutton Shinwari Karahi (1 KG)", description="Fresh tender mutton cooked in organic fat with black pepper and green chilies.", price=3400),
        MenuItem(category_id=cat1.id, name="Chicken Makhni Handi (Boneless)", description="Creamy slow-cooked chicken cubes infused with authentic butter sauce.", price=1850),
        MenuItem(category_id=cat2.id, name="Reshmi Chicken Seekh Kebab (4 Pcs)", description="Melt-in-mouth spiced minced chicken kebabs served with mint chutney.", price=850),
        MenuItem(category_id=cat2.id, name="Beef Bihari Boti Plate", description="Thin strips of marinated beef grilled over smoking red coals.", price=1200)
    ])
    db.commit()

    # 9. Jobs
    jobs = [
        Job(
            company_name="Digital Solutions Pakistan",
            title="Senior Full Stack React & Node Developer",
            slug="senior-full-stack-developer-lahore",
            category="IT",
            job_type="Full-time",
            city="Lahore",
            salary_range="PKR 250,000 - 350,000",
            experience_level="4-6 Years",
            description="We are seeking an experienced Full Stack Software Engineer to build scalable cloud-native microservices and modern React applications.",
            responsibilities="Architect performant APIs, collaborate with product managers, mentor junior developers.",
            requirements="Demonstrated proficiency in React.js, Python/Node, PostgreSQL, Docker, and AWS.",
            benefits="Medical insurance for family, provident fund, annual bonus, flexible working hours.",
            deadline="2026-11-30",
            company_logo="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100"
        ),
        Job(
            company_name="Pak Trend Media",
            title="Digital Marketing & Growth Manager",
            slug="digital-marketing-growth-manager-karachi",
            category="Marketing",
            job_type="Remote",
            city="Karachi",
            salary_range="PKR 140,000 - 200,000",
            experience_level="2-4 Years",
            description="Drive user acquisition, run high-converting Meta & Google ad campaigns, and boost brand engagement nationwide.",
            responsibilities="Manage performance marketing budgets, analyze conversion funnels, coordinate creative assets.",
            requirements="Proven track record in Facebook Ads Manager, Google Analytics, SEO, and Urdu copy strategy.",
            benefits="Performance bonus, remote equipment stipend, paid learning courses.",
            deadline="2026-12-15",
            company_logo="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100"
        )
    ]
    db.add_all(jobs)
    db.commit()

    # 10. Properties
    props = [
        Property(
            title="1 Kanal Designer Modern Villa in DHA Phase 6",
            slug="1-kanal-designer-villa-dha-phase-6-lahore",
            purpose="Sale",
            property_type="House",
            city="Lahore",
            area="DHA Phase 6",
            price=85000000,
            size="1 Kanal (500 Sq Yards)",
            bedrooms=5,
            bathrooms=6,
            description="Brand new Turkish architecture bungalow with imported Spanish tile flooring, Grohe fittings, servant quarters, and lush green lawn.",
            amenities="Underground Electricity, Gas, Solid Ash Wood Doors, CCTV, Swimming Pool",
            contact_name="Malik Property Consultants",
            phone="03218889900",
            whatsapp="03218889900",
            image_url="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600",
            is_featured=True
        ),
        Property(
            title="Luxury 3 Bed Executive Apartment in E-11",
            slug="luxury-3-bed-apartment-e11-islamabad",
            purpose="Rent",
            property_type="Apartment",
            city="Islamabad",
            area="Sector E-11/2",
            price=140000,
            size="2400 Sq Ft",
            bedrooms=3,
            bathrooms=3,
            description="High floor with picturesque Margalla hills view, 24/7 dual lift backup generators, designated basement parking, and intercom security.",
            amenities="Margalla View, Dual Lifts, Standby Generator, Gated Community",
            contact_name="Margalla Homes",
            phone="03005554321",
            whatsapp="03005554321",
            image_url="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600",
            is_featured=False
        )
    ]
    db.add_all(props)
    db.commit()

    # 11. Vehicles
    vehicles = [
        Vehicle(
            title="Toyota Corolla Altis Grande 1.8 CVT-i 2022",
            slug="toyota-corolla-altis-grande-2022-lahore",
            vehicle_type="Car",
            brand="Toyota",
            model="Corolla Altis Grande",
            year=2022,
            price=6850000,
            mileage=28000,
            fuel_type="Petrol",
            transmission="Automatic",
            condition="Used",
            city="Lahore",
            registered_in="Islamabad",
            color="Super White",
            description="Bumper to bumper original paint, authorized dealership maintained with complete service history, sunroof, push start, paddle shifters.",
            seller_name="Tariq Autos",
            phone="03007771122",
            whatsapp="03007771122",
            image_url="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600",
            is_featured=True
        ),
        Vehicle(
            title="Honda Civic RS Turbo Oriel 2023",
            slug="honda-civic-rs-turbo-2023-islamabad",
            vehicle_type="Car",
            brand="Honda",
            model="Civic RS",
            year=2023,
            price=8900000,
            mileage=14000,
            fuel_type="Petrol",
            transmission="Automatic",
            condition="Used",
            city="Islamabad",
            registered_in="Islamabad",
            color="Crystal Black Pearl",
            description="First owner vehicle in immaculate showroom condition, Honda Sensing suite, lane keep assist, genuine leather upholstery.",
            seller_name="Farhan Khan",
            phone="03125556677",
            whatsapp="03125556677",
            image_url="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600",
            is_featured=True
        )
    ]
    db.add_all(vehicles)
    db.commit()

    # 12. Deals
    deals = [
        Deal(
            business_id=1,
            title="Super Summer Sale: 25% Off Inverter ACs",
            slug="super-summer-sale-inverter-acs-gujranwala",
            description="Get flat 25% discount on all 1.5 Ton T3 tropical inverter air conditioners plus free VIP installation service across Gujranwala.",
            original_price=180000,
            discounted_price=135000,
            discount_percentage=25,
            coupon_code="SUMMER25",
            city="Gujranwala",
            image_url="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
        ),
        Deal(
            business_id=3,
            title="Family Feast Platter Deal: Flat 30% Off",
            slug="family-feast-platter-deal-islamabad",
            description="Mutton Karahi, Chicken Malai Boti, Seekh Kebabs, Roghani Naan, Salad, and dessert for 4 to 6 people.",
            original_price=6500,
            discounted_price=4550,
            discount_percentage=30,
            coupon_code="CITYFEAST",
            city="Islamabad",
            image_url="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"
        )
    ]
    db.add_all(deals)
    db.commit()

    # 13. Notifications
    notifs = [
        Notification(
            user_id=admin_user.id,
            title="Welcome to PakTrend",
            message="Your administrator dashboard is ready. 1 new verification request is pending review.",
            type="system",
            link="/admin"
        ),
        Notification(
            user_id=demo_user.id,
            title="Special Deal in Islamabad",
            message="City Bites announced 30% off on their signature Charcoal Feast Platter!",
            type="deal",
            link="/deals"
        )
    ]
    db.add_all(notifs)
    db.commit()

    # 14. Verification Request
    v_req = VerificationRequest(
        business_id=1,
        owner_id=biz_owner.id,
        document_type="FBR NTN & Business Registration Certificate",
        document_url="https://example.com/docs/ntn_cert.pdf",
        status="Pending"
    )
    db.add(v_req)
    db.commit()

    print("Database seeding completed successfully!")
    db.close()

if __name__ == "__main__":
    seed_database()
