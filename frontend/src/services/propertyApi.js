import api from './api';
import { PROPERTIES } from '../data/properties';
import { VEHICLES } from '../data/vehicles';
import { DEALS } from '../data/deals';

export const propertyApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/properties', { params });
      if (res.data && res.data.length > 0) return res.data;
      return PROPERTIES;
    } catch {
      let filtered = [...PROPERTIES];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(p => p.city.toLowerCase().includes(params.city.toLowerCase()));
      }
      if (params.purpose && params.purpose !== 'all') {
        filtered = filtered.filter(p => p.purpose.toLowerCase() === params.purpose.toLowerCase());
      }
      return filtered;
    }
  },
  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/properties/${idOrSlug}`);
      return res.data;
    } catch {
      return PROPERTIES.find(p => String(p.id) === String(idOrSlug) || p.slug === idOrSlug) || PROPERTIES[0];
    }
  }
};

export const vehicleApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/vehicles', { params });
      if (res.data && res.data.length > 0) return res.data;
      return VEHICLES;
    } catch {
      let filtered = [...VEHICLES];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(v => v.city.toLowerCase().includes(params.city.toLowerCase()));
      }
      if (params.vehicleType && params.vehicleType !== 'all') {
        filtered = filtered.filter(v => v.vehicleType.toLowerCase() === params.vehicleType.toLowerCase());
      }
      return filtered;
    }
  },
  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/vehicles/${idOrSlug}`);
      return res.data;
    } catch {
      return VEHICLES.find(v => String(v.id) === String(idOrSlug) || v.slug === idOrSlug) || VEHICLES[0];
    }
  }
};

export const dealApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/deals', { params });
      if (res.data && res.data.length > 0) return res.data;
      return DEALS;
    } catch {
      return DEALS;
    }
  },
  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/deals/${idOrSlug}`);
      return res.data;
    } catch {
      return DEALS.find(d => String(d.id) === String(idOrSlug) || d.slug === idOrSlug) || DEALS[0];
    }
  }
};
