import api from './api';
import { PRODUCTS } from '../data/products';

export const productApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/products', { params });
      if (res.data && res.data.length > 0) return res.data;
      return PRODUCTS;
    } catch {
      let filtered = [...PRODUCTS];
      if (params.city && params.city !== 'all') {
        const citySpecific = filtered.filter(p => p.city.toLowerCase().includes(params.city.toLowerCase()));
        if (citySpecific.length > 0) {
          filtered = citySpecific;
        } else {
          filtered = filtered.map(p => ({ ...p, city: params.city }));
        }
      }
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase().includes(params.category.toLowerCase()));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }
      if (params.sort === 'price_low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (params.sort === 'price_high') {
        filtered.sort((a, b) => b.price - a.price);
      }
      return filtered;
    }
  },

  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/products/${idOrSlug}`);
      return res.data;
    } catch {
      return PRODUCTS.find(p => String(p.id) === String(idOrSlug) || p.slug === idOrSlug) || PRODUCTS[0];
    }
  }
};
