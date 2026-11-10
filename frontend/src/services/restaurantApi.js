import api from './api';
import { RESTAURANTS } from '../data/restaurants';
import { generateCityProfile } from '../data/cityDataGenerator';

export const restaurantApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/restaurants', { params });
      if (res.data && res.data.length > 0) return res.data;
      if (params.city && params.city !== 'all') {
        const profile = generateCityProfile(params.city);
        if (profile.featured?.restaurants?.length > 0) {
          return profile.featured.restaurants;
        }
      }
      return RESTAURANTS;
    } catch {
      let filtered = [...RESTAURANTS];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(r => r.city.toLowerCase().includes(params.city.toLowerCase()));
        if (filtered.length === 0) {
          const profile = generateCityProfile(params.city);
          filtered = profile.featured?.restaurants || [];
        }
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(r => r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q));
      }
      return filtered;
    }
  },

  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/restaurants/${idOrSlug}`);
      return res.data;
    } catch {
      return RESTAURANTS.find(r => String(r.id) === String(idOrSlug) || r.slug === idOrSlug) || RESTAURANTS[0];
    }
  }
};
