from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class OwnerProfile(Base):
    __tablename__ = "owner_profiles"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), default="Muhammad Jawad")
    title_en = Column(String(200), default="Founder & Full-Stack Developer")
    title_ur = Column(String(200), default="بانی اور فل اسٹیک ڈویلپر")
    bio_en = Column(Text, default="Building digital solutions for Pakistan. Passionate about empowering local commerce, businesses, and communities.")
    bio_ur = Column(Text, default="پاکستان کے لیے ڈیجیٹل حل کی تعمیر۔ مقامی تجارت، کاروباری برادری اور شہریوں کو بااختیار بنانے کا عزم۔")
    vision_en = Column(Text, default="PakTrend is designed to create a single digital platform where people across Pakistan can discover local businesses, services, products, jobs, deals and opportunities based on their city and location.")
    vision_ur = Column(Text, default="پاک ٹرینڈ کا مقصد پاکستان کے ہر شہر کے شہریوں کو ایک ایسا مشترکہ پلیٹ فارم مہیا کرنا ہے جہاں وہ اپنے شہر اور محلے کی بنیاد پر کاروبار، سروسز، پراڈکٹس، جابز اور ڈیلز آسانی سے دریافت کر سکیں۔")
    avatar_url = Column(String(500), default="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500")
    location_en = Column(String(100), default="Lahore / Gujranwala, Pakistan")
    location_ur = Column(String(100), default="لاہور / گوجرانوالہ، پاکستان")
    email = Column(String(150), default="founder@paktrend.pk")
    phone = Column(String(50), default="+92 300 1234567")
    whatsapp = Column(String(50), default="+92 300 1234567")
    website = Column(String(250), default="https://paktrend.pk")
    is_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    social_links = relationship("OwnerSocialLink", back_populates="owner", cascade="all, delete-orphan")

class OwnerSocialLink(Base):
    __tablename__ = "owner_social_links"
    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("owner_profiles.id"), nullable=False)
    platform = Column(String(50), nullable=False) # linkedin, github, facebook, instagram, twitter, youtube
    url = Column(String(300), nullable=False)
    is_active = Column(Boolean, default=True)

    owner = relationship("OwnerProfile", back_populates="social_links")

class OwnerMessage(Base):
    __tablename__ = "owner_messages"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    email = Column(String(150), nullable=False)
    phone = Column(String(50), nullable=True)
    subject = Column(String(250), nullable=False)
    message = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class OwnerStatistic(Base):
    __tablename__ = "owner_statistics"
    id = Column(Integer, primary_key=True, index=True)
    metric_key = Column(String(100), unique=True, nullable=False)
    label_en = Column(String(100), nullable=False)
    label_ur = Column(String(100), nullable=False)
    value = Column(String(50), default="0+")
    icon = Column(String(50), default="faChartLine")
    display_order = Column(Integer, default=0)

class OwnerSetting(Base):
    __tablename__ = "owner_settings"
    id = Column(Integer, primary_key=True, index=True)
    key = Column(String(100), unique=True, index=True, nullable=False)
    value = Column(Text, nullable=True)
