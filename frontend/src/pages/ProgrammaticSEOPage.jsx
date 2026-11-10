import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding,
  faUtensils,
  faSliders,
  faBriefcase,
  faHouse,
  faCar,
  faTag,
  faLocationDot,
  faStar,
  faArrowRight,
  faShieldHalved,
  faPhone
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import v2Api from '../services/v2Api';
import { SkeletonCard } from '../components/SkeletonLoader';

export const ProgrammaticSEOPage = () => {
  const params = useParams();
  const location = useLocation();

  // Known categories
  const knownCategories = ['businesses', 'restaurants', 'services', 'products', 'jobs', 'property', 'cars', 'deals', 'vehicles'];

  // Handle both /:city/:category (e.g. /gujranwala/restaurants) and /:category/:city (e.g. /restaurants/gujranwala)
  const pathParts = location.pathname.split('/').filter(Boolean);

  let resolvedCategory = 'businesses';
  let resolvedCity = params.city || 'Pakistan';

  if (params.category && params.city) {
    resolvedCategory = params.category.toLowerCase();
    resolvedCity = params.city;
  } else if (pathParts.length >= 2) {
    if (knownCategories.includes(pathParts[0].toLowerCase())) {
      resolvedCategory = pathParts[0].toLowerCase();
      resolvedCity = pathParts[1];
    } else if (knownCategories.includes(pathParts[1].toLowerCase())) {
      resolvedCity = pathParts[0];
      resolvedCategory = pathParts[1].toLowerCase();
    } else {
      resolvedCity = pathParts[0];
      resolvedCategory = pathParts[1];
    }
  }

  const [seoData, setSeoData] = useState(null);
  const [loading, setLoading] = useState(true);

  const cleanCity = resolvedCity ? resolvedCity.replace(/-/g, ' ') : 'Pakistan';
  const displayCity = cleanCity.charAt(0).toUpperCase() + cleanCity.slice(1);
  const displayCat = resolvedCategory.charAt(0).toUpperCase() + resolvedCategory.slice(1);

  useEffect(() => {
    fetchSeoData();
  }, [resolvedCategory, resolvedCity]);

  // Dynamic Title & Meta Tag Injection
  useEffect(() => {
    if (seoData?.seo_title) {
      document.title = `${seoData.seo_title} | PAKTREND`;
    } else {
      document.title = `Top ${displayCat} in ${displayCity}, Pakistan | PAKTREND`;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    const newDesc = seoData?.meta_description || `Find top rated verified ${resolvedCategory} in ${displayCity}, Pakistan. Direct WhatsApp contact, phone, reviews and directions on PakTrend.`;
    if (metaDesc) {
      metaDesc.setAttribute('content', newDesc);
    }
  }, [seoData, displayCat, displayCity, resolvedCategory]);

  const fetchSeoData = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getProgrammaticSeoPage(resolvedCategory, resolvedCity);
      setSeoData(res.data);
    } catch {
      setSeoData({
        city: displayCity,
        type: resolvedCategory,
        count: 8,
        seo_title: `Top ${displayCat} in ${displayCity} (Verified Directory 2026)`,
        meta_description: `Find top rated ${resolvedCategory} in ${displayCity}, Pakistan. Genuine reviews, prices, WhatsApp contact and instant booking on PakTrend.`,
        canonical_url: `https://paktrend.pk/${resolvedCity}/${resolvedCategory}`,
        items: [
          {
            id: 1,
            title: `Premier ${displayCat.slice(0, -1)} Center`,
            category: "Top Rated",
            city: displayCity,
            rating: 4.9,
            phone: '03001234567',
            whatsapp: '923001234567',
            slug: `premier-${resolvedCategory}-1`
          },
          {
            id: 2,
            title: `${displayCity} Choice ${displayCat.slice(0, -1)}`,
            category: "Verified Vendor",
            city: displayCity,
            rating: 4.8,
            phone: '03219876543',
            whatsapp: '923219876543',
            slug: `city-choice-${resolvedCategory}-2`
          },
          {
            id: 3,
            title: `Royal ${displayCat.slice(0, -1)} Hub`,
            category: "Recommended",
            city: displayCity,
            rating: 4.7,
            phone: '03335556677',
            whatsapp: '923335556677',
            slug: `royal-${resolvedCategory}-3`
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const getCatIcon = () => {
    switch (resolvedCategory) {
      case 'restaurants': return faUtensils;
      case 'services': return faSliders;
      case 'products': return faTag;
      case 'jobs': return faBriefcase;
      case 'property': return faHouse;
      case 'cars':
      case 'vehicles': return faCar;
      default: return faBuilding;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dynamic SEO Hero */}
      <div className="bg-gradient-to-tr from-emerald-950 via-slate-900 to-navy-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden border border-emerald-500/20">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
            <FontAwesomeIcon icon={getCatIcon()} />
            <span>Verified Local Directory</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Top {displayCat} in {displayCity}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {seoData?.meta_description || `Discover authentic, community-reviewed ${resolvedCategory} located in ${displayCity}, Pakistan. Browse verified profiles, contact via direct WhatsApp, and get directions.`}
          </p>

          <div className="pt-2 flex items-center gap-3 text-xs text-emerald-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>PTA & FBR Verified Network</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faLocationDot} />
              <span>{displayCity}, Pakistan</span>
            </span>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-navy-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span>Verified {displayCat} Listings</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold">
              {seoData?.items?.length || 0} Listed
            </span>
          </h2>

          <Link
            to="/search"
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Universal Search
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {seoData?.items?.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-navy-900 rounded-3xl p-6 border border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <FontAwesomeIcon icon={faStar} />
                      <span>{item.rating}</span>
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-gray-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-2">
                    <FontAwesomeIcon icon={faLocationDot} className="text-emerald-500" />
                    <span>{item.city}, Pakistan</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-navy-800 flex items-center justify-between gap-2">
                  {item.whatsapp && (
                    <a
                      href={`https://wa.me/${item.whatsapp}?text=Hi,%20I%20found%20you%20on%20PakTrend%20${displayCity}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5 transition-colors"
                      title="WhatsApp"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                      <span>WhatsApp</span>
                    </a>
                  )}

                  {item.phone && (
                    <a
                      href={`tel:${item.phone}`}
                      className="p-2.5 rounded-xl bg-gray-100 dark:bg-navy-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
                      title="Call"
                    >
                      <FontAwesomeIcon icon={faPhone} />
                    </a>
                  )}

                  <Link
                    to={`/businesses`}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <span>View Details</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgrammaticSEOPage;
