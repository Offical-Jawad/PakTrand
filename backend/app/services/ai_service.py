import os
import re
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.business import Business
from app.models.product import Product
from app.models.service_restaurant import Service, Restaurant
from app.models.interaction import Review, Lead, Favorite
from app.models.business_ops import AnalyticsRecord

class AIService:
    def generate_listing_content(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """
        AI Listing Generator:
        Accepts: Business Name, Category, City, Services, Products, Features
        Generates: description, SEO title, meta description, tags, short description, promotional text, social caption
        """
        name = data.get("name", "Pakistani Business")
        category = data.get("category", "General")
        city = data.get("city", "Pakistan")
        features = data.get("features", [])
        services_list = data.get("services", [])
        products_list = data.get("products", [])

        features_str = ", ".join(features) if isinstance(features, list) else str(features)
        services_str = ", ".join(services_list) if isinstance(services_list, list) else str(services_list)

        seo_title = f"{name} - Best {category} in {city}, Pakistan | PakTrend"
        meta_description = f"Looking for trusted {category} in {city}? {name} offers top-rated services including {services_str or 'premium quality and authentic experiences'}. Contact now on PakTrend."
        
        short_description = f"Premier {category} based in {city}, offering quality services with trusted Pakistani customer satisfaction."
        
        full_description = (
            f"Welcome to **{name}**, your trusted {category} destination in {city}.\n\n"
            f"We specialize in providing high standard solutions tailored specifically for the local community. "
            f"With our dedicated team and commitment to customer satisfaction, we ensure every interaction exceeds expectations.\n\n"
            f"### Highlights & Features:\n"
            f"- 📍 Centrally located in **{city}**\n"
            f"- 🛡️ 100% Verified authenticity and transparent pricing\n"
            f"- ⭐ Top-tier customer support and rapid response\n"
            f"{f'- 💼 Specialized services: {services_str}\n' if services_str else ''}"
            f"{f'- ✨ Key features: {features_str}\n' if features_str else ''}\n"
            f"Connect with us today through WhatsApp, phone, or visit our store in {city}!"
        )

        tags = [
            category.lower().replace(" ", "_"),
            city.lower().replace(" ", "_"),
            "best_in_" + city.lower().replace(" ", "_"),
            "pakistan_marketplace",
            "paktrend_verified",
            "local_business"
        ]

        promo_text = f"🔥 Special Offer from {name} in {city}! Experience Pakistan's finest {category} services today. Book now via PakTrend for exclusive privileges!"
        social_caption = f"✨ Discover excellence with {name}! 🇵🇰 Serving {city} with pride. Call or WhatsApp now to explore our latest offerings! #PakTrend #{city} #{category.replace(' ', '')}"

        return {
            "seo_title": seo_title,
            "meta_description": meta_description,
            "short_description": short_description,
            "full_description": full_description,
            "tags": tags,
            "promotional_text": promo_text,
            "social_caption": social_caption
        }

    def business_assistant_response(self, db: Session, business_id: int, user_query: str) -> Dict[str, Any]:
        """
        AI Business Assistant:
        Uses strictly authorized business data (metrics, reviews, leads, views) to answer owner inquiries.
        """
        business = db.query(Business).filter(Business.id == business_id).first()
        if not business:
            return {"error": "Business not found."}

        # Aggregate business stats
        total_leads = db.query(Lead).filter(Lead.business_id == business_id).count()
        total_reviews = db.query(Review).filter(Review.business_id == business_id).count()
        avg_rating = db.query(func.avg(Review.rating)).filter(Review.business_id == business_id).scalar() or business.rating or 4.5
        page_views = db.query(AnalyticsRecord).filter(
            AnalyticsRecord.entity_type == "business",
            AnalyticsRecord.entity_id == business_id
        ).count()

        query_lower = user_query.lower()

        if "performing" in query_lower or "performance" in query_lower or "stats" in query_lower:
            reply = (
                f"### Performance Overview for **{business.name}** ({business.city})\n\n"
                f"- **Total Customer Leads**: {total_leads} inquiries\n"
                f"- **Average Rating**: ⭐ {avg_rating:.1f} / 5.0 ({total_reviews} reviews)\n"
                f"- **Profile Views**: {page_views + (business.view_count or 0)} views\n"
                f"- **Verification Status**: {'✅ Verified' if business.is_verified else '⚠️ Unverified (Submit verification to boost trust)'}\n\n"
                f"**Recommendation**: Profiles with verified badges and at least 5 customer photos receive 3.4x more WhatsApp inquiries in {business.city}."
            )
        elif "lead" in query_lower or "decrease" in query_lower or "drop" in query_lower:
            reply = (
                f"### Analysis of Inquiries for **{business.name}**\n\n"
                f"Currently, your listing has recorded **{total_leads} leads**.\n"
                f"Common reasons for lower customer inquiry volume in {business.city} include:\n"
                f"1. **Operating Hours**: Ensure your opening & closing hours are updated in the dashboard.\n"
                f"2. **Fast WhatsApp Response**: Businesses that respond within 15 minutes convert 80% higher.\n"
                f"3. **Fresh Photos & Offers**: Listings that publish active deals or discounts rank higher in search."
            )
        elif "promotional" in query_lower or "post" in query_lower or "offer" in query_lower:
            reply = (
                f"### 📢 Promotional Social Post for {business.name}:\n\n"
                f"🎉 **EXCLUSIVE SPECIAL IN {business.city.upper()}!** 🎉\n\n"
                f"Looking for trusted {business.category or 'quality service'}? Visit **{business.name}** today!\n"
                f"✨ Fast, professional, and 100% dedicated to client satisfaction.\n\n"
                f"📞 Call/WhatsApp: {business.phone or 'Contact on PakTrend'}\n"
                f"📍 Address: {business.address or business.city}\n"
                f"🔗 Check full profile: https://paktrend.pk/business/{business.slug}\n\n"
                f"#PakTrend #{business.city} #{business.category}"
            )
        elif "whatsapp" in query_lower or "message" in query_lower:
            reply = (
                f"### 💬 WhatsApp Customer Welcome Template:\n\n"
                f"\"السلام علیکم! Thank you for contacting *{business.name}* ({business.city}).\n"
                f"We are delighted to assist you with our {business.category} services.\n\n"
                f"How may we help you today? Please feel free to ask about our pricing, availability, or current packages!\""
            )
        else:
            reply = (
                f"Hello! I am your **PakTrend AI Business Assistant** for **{business.name}**.\n\n"
                f"I can help you analyze your customer leads, draft promotional WhatsApp messages, "
                f"optimize your SEO ranking in {business.city}, and suggest strategies to increase footfall and orders."
            )

        return {
            "business_id": business_id,
            "business_name": business.name,
            "answer": reply
        }

    def get_recommendations(
        self,
        db: Session,
        city: Optional[str] = None,
        category: Optional[str] = None,
        user_id: Optional[int] = None,
        limit: int = 8
    ) -> List[Dict[str, Any]]:
        """
        Privacy-conscious AI recommendation engine:
        Uses explicit location, category preferences, and popular trending listings.
        Never makes sensitive personal inferences.
        """
        query = db.query(Business).filter(Business.is_active == True)

        if city and city.lower() != "all":
            query = query.filter(func.lower(Business.city) == city.lower())
        if category and category.lower() != "all":
            query = query.filter(func.lower(Business.category) == category.lower())

        results = query.order_by(Business.is_featured.desc(), Business.rating.desc()).limit(limit).all()

        return [
            {
                "id": b.id,
                "title": b.name,
                "slug": b.slug,
                "category": b.category,
                "city": b.city,
                "rating": b.rating,
                "review_count": b.review_count,
                "image_url": getattr(b, "logo", None) or getattr(b, "cover_image", None),
                "is_verified": b.is_verified,
                "type": "business"
            }
            for b in results
        ]

    def check_fraud_and_spam(self, text: str, entity_name: str = "") -> Dict[str, Any]:
        """
        AI Fraud & Spam Detection:
        Flags suspicious or spam patterns strictly for human/admin moderation queue.
        """
        flags = []
        suspicion_score = 0.0

        spam_keywords = ["lottery", "crypto profit", "guaranteed 1000%", "click here to claim cash", "free money", "baji"]
        for kw in spam_keywords:
            if kw in text.lower():
                flags.append(f"Suspicious keyword detected: '{kw}'")
                suspicion_score += 0.4

        # Excessive uppercase check
        letters = [c for c in text if c.isalpha()]
        if len(letters) > 20:
            upper_ratio = sum(1 for c in letters if c.isupper()) / len(letters)
            if upper_ratio > 0.6:
                flags.append("High ratio of uppercase text (potential spam)")
                suspicion_score += 0.2

        # Repeated phone numbers or URLs
        urls = re.findall(r"http[s]?://\S+", text)
        if len(urls) > 3:
            flags.append("Excessive hyperlinks detected")
            suspicion_score += 0.3

        is_flagged = suspicion_score >= 0.4

        return {
            "is_flagged": is_flagged,
            "suspicion_score": min(1.0, suspicion_score),
            "flags": flags,
            "requires_admin_review": is_flagged
        }

ai_service = AIService()
