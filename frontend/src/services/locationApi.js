import api from './api';
import { generateCityProfile, getCityAreas as getFallbackAreas } from '../data/cityDataGenerator';

export const locationApi = {
  getProvinces: async () => {
    try {
      const response = await api.get('/provinces');
      return response.data;
    } catch (error) {
      console.warn('Backend provinces unavailable, using fallback', error);
      return [];
    }
  },

  getProvince: async (slug) => {
    try {
      const response = await api.get(`/provinces/${slug}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching province:', error);
      throw error;
    }
  },

  getCities: async (params = {}) => {
    try {
      const response = await api.get('/cities', { params });
      return response.data;
    } catch (error) {
      console.warn('Backend cities unavailable, using fallback', error);
      return [];
    }
  },

  getCity: async (slug) => {
    try {
      const response = await api.get(`/cities/${slug}`);
      if (response.data && response.data.name_en) {
        return response.data;
      }
      return generateCityProfile(slug);
    } catch (error) {
      console.warn(`Backend city API for ${slug} unavailable, generating local rich profile:`, error);
      return generateCityProfile(slug);
    }
  },

  getCityLiveOnline: async (slug) => {
    try {
      const response = await api.get(`/cities/${slug}/live-online`);
      return response.data;
    } catch (error) {
      console.warn('Live online city endpoint unavailable, using cached profile', error);
      const profile = generateCityProfile(slug);
      return {
        real_osm_places: profile.online_places,
        wiki_summary: profile.wiki_summary
      };
    }
  },

  getCityAreas: async (slug) => {
    try {
      const response = await api.get(`/cities/${slug}/areas`);
      if (response.data && response.data.length > 0) return response.data;
      return getFallbackAreas(slug).map((a, i) => ({ id: i + 1, name_en: a, name_ur: a }));
    } catch (error) {
      return getFallbackAreas(slug).map((a, i) => ({ id: i + 1, name_en: a, name_ur: a }));
    }
  },

  adminCreateCity: async (data) => {
    const response = await api.post('/admin/cities', data);
    return response.data;
  },

  adminDeleteCity: async (id) => {
    const response = await api.delete(`/admin/cities/${id}`);
    return response.data;
  }
};

export default locationApi;
