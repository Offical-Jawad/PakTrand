import React, { createContext, useContext, useState, useEffect } from 'react';
import locationApi from '../services/locationApi';
import { CITIES as fallbackCities } from '../data/cities';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [currentCity, setCurrentCityState] = useState(() => {
    const saved = localStorage.getItem('paktrend_current_city');
    return saved ? JSON.parse(saved) : {
      name_en: "Gujranwala",
      name_ur: "گوجرانوالہ",
      slug: "gujranwala",
      province: "Punjab",
      tagline_en: "City of Wrestlers & Industrial Hub",
      tagline_ur: "پہلوانوں اور صنعتوں کا شہر"
    };
  });

  const [citiesList, setCitiesList] = useState(fallbackCities);
  const [provincesList, setProvincesList] = useState([]);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);

  useEffect(() => {
    const fetchLocationData = async () => {
      try {
        const [citiesData, provincesData] = await Promise.all([
          locationApi.getCities(),
          locationApi.getProvinces()
        ]);

        if (citiesData && citiesData.length > 0) {
          // Merge backend data with complete Pakistan cities dataset
          const map = new Map();
          fallbackCities.forEach(c => {
            const key = (c.slug || c.name_en || c.nameEn || '').toLowerCase();
            map.set(key, c);
          });
          citiesData.forEach(c => {
            const key = (c.slug || c.name_en || '').toLowerCase();
            const existing = map.get(key) || {};
            map.set(key, { ...existing, ...c });
          });
          setCitiesList(Array.from(map.values()));
        } else {
          setCitiesList(fallbackCities);
        }

        if (provincesData && provincesData.length > 0) {
          setProvincesList(provincesData);
        }
      } catch (err) {
        console.warn('Using fallback location data', err);
        setCitiesList(fallbackCities);
      } finally {
        setIsLoadingLocations(false);
      }
    };

    fetchLocationData();
  }, []);

  const setCurrentCity = (cityObj) => {
    let resolved = cityObj;
    if (typeof cityObj === 'string') {
      const match = citiesList.find(
        c => (c.name_en && c.name_en.toLowerCase() === cityObj.toLowerCase()) ||
             (c.nameEn && c.nameEn.toLowerCase() === cityObj.toLowerCase()) ||
             (c.slug && c.slug.toLowerCase() === cityObj.toLowerCase()) ||
             c.name_ur === cityObj ||
             c.nameUr === cityObj
      );
      if (match) {
        resolved = match;
      } else {
        resolved = { name_en: cityObj, name_ur: cityObj, slug: cityObj.toLowerCase(), province: "Pakistan" };
      }
    }
    setCurrentCityState(resolved);
    localStorage.setItem('paktrend_current_city', JSON.stringify(resolved));
    setIsLocationModalOpen(false);
  };

  const openLocationModal = () => setIsLocationModalOpen(true);
  const closeLocationModal = () => setIsLocationModalOpen(false);

  return (
    <LocationContext.Provider value={{
      currentCity,
      setCurrentCity,
      citiesList,
      provincesList,
      isLocationModalOpen,
      openLocationModal,
      closeLocationModal,
      isLoadingLocations
    }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocationContext = () => useContext(LocationContext);
export default LocationContext;
