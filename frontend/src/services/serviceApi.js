import api from './api';
import { SERVICES } from '../data/services';
import { generateCityProfile } from '../data/cityDataGenerator';

export const serviceApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/services', { params });
      if (res.data && res.data.length > 0) return res.data;
      if (params.city && params.city !== 'all') {
        const prof = generateCityProfile(params.city);
        if (prof.featured?.services?.length > 0) return prof.featured.services;
      }
      return SERVICES;
    } catch {
      let filtered = [...SERVICES];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(s => s.city.toLowerCase().includes(params.city.toLowerCase()));
        if (filtered.length === 0) {
          const prof = generateCityProfile(params.city);
          filtered = prof.featured?.services || [];
        }
      }
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter(s => s.category.toLowerCase().includes(params.category.toLowerCase()));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
      }
      return filtered;
    }
  },

  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/services/${idOrSlug}`);
      return res.data;
    } catch {
      return SERVICES.find(s => String(s.id) === String(idOrSlug) || s.slug === idOrSlug) || SERVICES[0];
    }
  }
};
