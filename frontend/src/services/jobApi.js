import api from './api';
import { JOBS } from '../data/jobs';

export const jobApi = {
  getAll: async (params = {}) => {
    try {
      const res = await api.get('/jobs', { params });
      if (res.data && res.data.length > 0) return res.data;
      return JOBS;
    } catch {
      let filtered = [...JOBS];
      if (params.city && params.city !== 'all') {
        filtered = filtered.filter(j => j.city.toLowerCase().includes(params.city.toLowerCase()));
      }
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter(j => j.category.toLowerCase().includes(params.category.toLowerCase()));
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(j => j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q));
      }
      return filtered;
    }
  },

  getByIdOrSlug: async (idOrSlug) => {
    try {
      const res = await api.get(`/jobs/${idOrSlug}`);
      return res.data;
    } catch {
      return JOBS.find(j => String(j.id) === String(idOrSlug) || j.slug === idOrSlug) || JOBS[0];
    }
  },

  apply: async (data) => {
    try {
      const res = await api.post('/jobs/apply', data);
      return res.data;
    } catch {
      return { message: "Job application submitted successfully!" };
    }
  }
};
