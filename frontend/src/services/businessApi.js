import api from './api';
import { BUSINESSES } from '../data/businesses';
import { generateCityProfile } from '../data/cityDataGenerator';

export const businessApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/businesses', { params });
      if (res.data && res.data.length > 0) return res.data;
      if (params.city && params.city !== 'all') {
        const profile = generateCityProfile(params.city);
        if (profile.featured?.businesses?.length > 0) {
          return profile.featured.businesses;
        }
      }
      return BUSINESSES;
    } catch {
      let filtered = [...BUSINESSES];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(b => b.city.toLowerCase().includes(params.city.toLowerCase()));
        if (filtered.length === 0) {
          const profile = generateCityProfile(params.city);
          filtered = profile.featured?.businesses || [];
        }
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(b => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q));
      }
      if (params.sort === 'highest_rated') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (params.sort === 'most_reviewed') {
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      }
      return filtered;
    }
  },

  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/businesses/${idOrSlug}`);
      return res.data;
    } catch {
      return BUSINESSES.find(b => String(b.id) === String(idOrSlug) || b.slug === idOrSlug) || BUSINESSES[0];
    }
  },

  create: async (data) => {
    try {
      const res = await api.post('/businesses', data);
      return res.data;
    } catch {
      const newBiz = {
        ...data,
        id: Date.now(),
        slug: data.name.toLowerCase().replace(/\s+/g, '-'),
        rating: 5.0,
        reviewCount: 0,
        isVerified: false,
        isOpen: true
      };
      BUSINESSES.unshift(newBiz);
      return newBiz;
    }
  }
};
