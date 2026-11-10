import api from './api';

export const ownerApi = {
  getProfile: async () => {
    try {
      const response = await api.get('/owner/profile');
      return response.data;
    } catch (error) {
      console.warn('Backend owner profile unavailable, using fallback', error);
      return {
        name: "Muhammad Jawad",
        title_en: "Founder & Full-Stack Developer",
        title_ur: "بانی اور فل اسٹیک ڈویلپر",
        bio_en: "Building digital solutions for Pakistan. Passionate about empowering local commerce, businesses, and communities.",
        bio_ur: "پاکستان کے لیے ڈیجیٹل حل کی تعمیر۔ مقامی تجارت، کاروباری برادری اور شہریوں کو بااختیار بنانے کا عزم۔",
        vision_en: "PakTrend is designed to create a single digital platform where people across Pakistan can discover local businesses, services, products, jobs, deals and opportunities based on their city and location.",
        vision_ur: "پاک ٹرینڈ کا مقصد پاکستان کے ہر شہر کے شہریوں کو ایک ایسا مشترکہ پلیٹ فارم مہیا کرنا ہے جہاں وہ اپنے شہر اور محلے کی بنیاد پر کاروبار، سروسز، پراڈکٹس، جابز اور ڈیلز آسانی سے دریافت کر سکیں۔",
        avatar_url: "/jawad_founder.jpg",
        location_en: "Lahore / Gujranwala, Pakistan",
        location_ur: "لاہور / گوجرانوالہ، پاکستان",
        email: "jawadaslam425@gmail.com",
        phone: "03288630600",
        whatsapp: "03288630600",
        website: "https://personal-website-yk6d.vercel.app/",
        is_verified: true,
        social_links: [
          { platform: "facebook", url: "https://www.facebook.com/Offical.Jawad" },
          { platform: "linkedin", url: "https://www.linkedin.com/in/jawad-devlp" },
          { platform: "github", url: "https://github.com/Offical-Jawad" },
          { platform: "instagram", url: "https://www.instagram.com/Offical_.jawad" },
          { platform: "portfolio", url: "https://personal-website-yk6d.vercel.app/" },
          { platform: "whatsapp", url: "https://wa.me/923288630600" }
        ],
        statistics: [
          { key: "cities", label_en: "Cities Covered", label_ur: "احاطہ شدہ شہر", value: "313", icon: "faLocationDot" },
          { key: "provinces", label_en: "Provinces & Regions", label_ur: "صوبے اور خطے", value: "7", icon: "faFlag" },
          { key: "businesses", label_en: "Businesses Onboarded", label_ur: "رجسٹرڈ کاروبار", value: "500+", icon: "faBuilding" },
          { key: "users", label_en: "Active Users", label_ur: "فعال صارفین", value: "10K+", icon: "faUsers" }
        ]
      };
    }
  },

  updateProfile: async (data) => {
    const response = await api.put('/owner/profile', data);
    return response.data;
  },

  getStatistics: async () => {
    try {
      const response = await api.get('/owner/statistics');
      return response.data;
    } catch (error) {
      console.warn('Backend owner stats unavailable', error);
      return [];
    }
  },

  sendMessage: async (data) => {
    const response = await api.post('/owner/contact', data);
    return response.data;
  },

  getMessages: async () => {
    const response = await api.get('/owner/messages');
    return response.data;
  },

  getDashboardData: async () => {
    const response = await api.get('/owner/dashboard');
    return response.data;
  }
};

export default ownerApi;
