// Simple local-first data layer for PakTrend saved items & favorites

const STORAGE_KEY = 'paktrend_favorites_v2';

// Initial starter mock data if empty
const DEFAULT_FAVORITES = [
  {
    id: 1,
    type: 'business',
    title: 'Super Asia Group of Industries',
    name: 'Super Asia Appliances',
    category: 'Manufacturing & Home Appliances',
    city: 'Gujranwala',
    province: 'Punjab',
    rating: 4.8,
    reviews_count: 312,
    image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
    verified: true,
    phone: '055-111-787-372',
    whatsapp: '923001234567',
    saved_at: new Date().toISOString()
  },
  {
    id: 2,
    type: 'business',
    title: 'Gourmet Bakers & Sweets',
    name: 'Gourmet Foods',
    category: 'Bakery & Confectionery',
    city: 'Lahore',
    province: 'Punjab',
    rating: 4.7,
    reviews_count: 540,
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800',
    verified: true,
    phone: '042-111-468-763',
    whatsapp: '923009876543',
    saved_at: new Date().toISOString()
  },
  {
    id: 101,
    type: 'product',
    title: 'Inverex Nitrox 6kW On-Grid Solar Inverter',
    name: 'Inverex Nitrox 6kW Inverter',
    price: 245000,
    category: 'Solar & Renewable Energy',
    city: 'Gujranwala',
    rating: 4.9,
    image_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800',
    saved_at: new Date().toISOString()
  },
  {
    id: 201,
    type: 'restaurant',
    title: 'Shahbaz Tikka & BBQ Special',
    name: 'Shahbaz Tikka',
    cuisine_type: 'Desi Barbecue & Karahi',
    city: 'Gujranwala',
    rating: 4.9,
    reviews_count: 890,
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
    saved_at: new Date().toISOString()
  }
];

export const favoritesData = {
  getAll: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_FAVORITES));
        return DEFAULT_FAVORITES;
      }
      return JSON.parse(stored);
    } catch {
      return DEFAULT_FAVORITES;
    }
  },

  getByType: (type) => {
    const all = favoritesData.getAll();
    if (!type || type === 'all') return all;
    return all.filter(item => (item.type || 'business').toLowerCase() === type.toLowerCase());
  },

  isSaved: (id, type = 'business') => {
    const all = favoritesData.getAll();
    return all.some(item => String(item.id) === String(id) && (item.type || 'business').toLowerCase() === type.toLowerCase());
  },

  toggle: (item) => {
    let all = favoritesData.getAll();
    const type = item.type || 'business';
    const exists = all.some(i => String(i.id) === String(item.id) && (i.type || 'business').toLowerCase() === type.toLowerCase());

    if (exists) {
      all = all.filter(i => !(String(i.id) === String(item.id) && (i.type || 'business').toLowerCase() === type.toLowerCase()));
    } else {
      all.unshift({
        ...item,
        type,
        saved_at: new Date().toISOString()
      });
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      window.dispatchEvent(new CustomEvent('paktrend_favorites_updated', { detail: { count: all.length } }));
    } catch (e) {
      console.error('Failed to save favorite', e);
    }

    return !exists;
  },

  remove: (id, type = 'business') => {
    let all = favoritesData.getAll();
    all = all.filter(i => !(String(i.id) === String(id) && (i.type || 'business').toLowerCase() === type.toLowerCase()));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      window.dispatchEvent(new CustomEvent('paktrend_favorites_updated', { detail: { count: all.length } }));
    } catch (e) {
      console.error('Failed to remove favorite', e);
    }
    return all;
  },

  getCount: () => {
    return favoritesData.getAll().length;
  }
};

export default favoritesData;
