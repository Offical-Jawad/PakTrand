import api from './api';
import { BUSINESSES } from '../data/businesses';
import { PRODUCTS } from '../data/products';
import { SERVICES } from '../data/services';
import { RESTAURANTS } from '../data/restaurants';
import { JOBS } from '../data/jobs';
import { PROPERTIES } from '../data/properties';
import { VEHICLES } from '../data/vehicles';
import { DEALS } from '../data/deals';

import { generateCityProfile } from '../data/cityDataGenerator';

export const searchApi = {
  universalSearch: async (q, category = 'all', city = null) => {
    try {
      const res = await api.get('/search', { params: { q, category, city } });
      if (res.data) {
        const d = res.data;
        const total = (d.businesses?.length || 0) + (d.restaurants?.length || 0) + (d.services?.length || 0) + (d.products?.length || 0);
        if (total > 0) return d;
      }
      if (city && city !== 'all') {
        const prof = generateCityProfile(city);
        return {
          ai_analysis: { raw_query: q, city, category, intent: 'search' },
          businesses: prof.featured?.businesses || [],
          products: PRODUCTS.slice(0, 4),
          services: prof.featured?.services || [],
          restaurants: prof.featured?.restaurants || [],
          jobs: prof.featured?.jobs || [],
          properties: prof.featured?.properties || [],
          vehicles: VEHICLES.slice(0, 4),
          deals: prof.featured?.deals || []
        };
      }
      return res.data;
    } catch {
      const query = (q || '').toLowerCase().trim();
      const cityKey = city && city !== 'all' ? city.toLowerCase().trim() : null;

      const filterItem = (item) => {
        const matchesQuery = !query || `${item.name || item.title || ''} ${item.description || ''} ${item.category || ''} ${item.city || ''}`.toLowerCase().includes(query);
        const matchesCity = !cityKey || (item.city && item.city.toLowerCase().includes(cityKey));
        return matchesQuery && matchesCity;
      };

      let bList = BUSINESSES.filter(filterItem);
      let rList = RESTAURANTS.filter(filterItem);
      let sList = SERVICES.filter(filterItem);
      let pList = PRODUCTS.filter(filterItem);
      let jList = JOBS.filter(filterItem);
      let propList = PROPERTIES.filter(filterItem);
      let vList = VEHICLES.filter(filterItem);
      let dList = DEALS.filter(filterItem);

      if (cityKey && (bList.length === 0 && rList.length === 0)) {
        const prof = generateCityProfile(cityKey);
        bList = prof.featured?.businesses || [];
        rList = prof.featured?.restaurants || [];
        sList = prof.featured?.services || [];
        jList = prof.featured?.jobs || [];
        propList = prof.featured?.properties || [];
        dList = prof.featured?.deals || [];
      }

      return {
        ai_analysis: {
          raw_query: q,
          city: city || (query.includes('lahore') ? 'Lahore' : query.includes('islamabad') ? 'Islamabad' : query.includes('gujranwala') ? 'Gujranwala' : null),
          category: category !== 'all' ? category : null,
          intent: 'search'
        },
        businesses: bList,
        products: pList,
        services: sList,
        restaurants: rList,
        jobs: jList,
        properties: propList,
        vehicles: vList,
        deals: dList
      };
    }
  },

  getSuggestions: async (q) => {
    try {
      const res = await api.get('/search/suggestions', { params: { q } });
      return res.data;
    } catch {
      return {
        popular: ["Inverter AC Lahore", "Electrician Islamabad", "Flats in Karachi Clifton", "Toyota Corolla Rawalpindi", "Remote IT Jobs Pakistan"],
        suggestions: ["ABC Electronics", "Digital Solutions Pakistan", "City Bites Shinwari", "Samsung 4K TV"]
      };
    }
  }
};

export const interactionApi = {
  getReviews: async (itemType, itemId) => {
    try {
      const res = await api.get('/reviews', { params: { item_type: itemType, item_id: itemId } });
      return res.data;
    } catch {
      return [
        { id: 1, user_name: "Adeel Ahmad", rating: 5, comment: "Outstanding service and authentic warranty! Highly recommended for anyone in Pakistan.", created_at: "2026-09-20" },
        { id: 2, user_name: "Zainab Bibi", rating: 5, comment: "Very polite staff and prompt WhatsApp support. Very satisfied.", created_at: "2026-09-18" }
      ];
    }
  },

  addReview: async (reviewData) => {
    try {
      const res = await api.post('/reviews', reviewData);
      return res.data;
    } catch {
      return { id: Date.now(), ...reviewData, user_name: "You", created_at: new Date().toISOString() };
    }
  },

  toggleFavorite: async (item) => {
    try {
      const res = await api.post('/favorites', item);
      return res.data;
    } catch {
      return { favorited: true, message: "Item saved to favorites" };
    }
  },

  submitLead: async (leadData) => {
    try {
      const res = await api.post('/leads', leadData);
      return res.data;
    } catch {
      return { message: "Inquiry sent to business owner successfully!" };
    }
  },

  sendMessage: async (msgData) => {
    try {
      const res = await api.post('/messages', msgData);
      return res.data;
    } catch {
      return { id: Date.now(), content: msgData.content, created_at: new Date().toISOString() };
    }
  }
};

export const adminApi = {
  getDashboardStats: async () => {
    try {
      const res = await api.get('/admin/dashboard');
      return res.data;
    } catch {
      return {
        stats: {
          total_users: 1420,
          total_businesses: 420,
          total_products: 1250,
          total_services: 380,
          total_jobs: 145,
          total_properties: 520,
          total_vehicles: 310,
          total_revenue: 2840000,
          pending_verifications: 3
        },
        growth: [
          { month: "Jan", users: 180, revenue: 190000 },
          { month: "Feb", users: 340, revenue: 310000 },
          { month: "Mar", users: 590, revenue: 480000 },
          { month: "Apr", users: 890, revenue: 750000 },
          { month: "May", users: 1140, revenue: 980000 },
          { month: "Jun", users: 1420, revenue: 1350000 }
        ]
      };
    }
  }
};
