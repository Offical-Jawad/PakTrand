import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faBolt, faStar, faCrown } from '@fortawesome/free-solid-svg-icons';
import { Breadcrumb } from '../components/Breadcrumb';
import { useToast } from '../context/ToastContext';

export const Subscriptions = () => {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'
  const { success } = useToast();

  const plans = [
    {
      name: "Free Starter",
      tagline: "Basic Pakistani Business Listing",
      monthlyPrice: 0,
      yearlyPrice: 0,
      icon: faBolt,
      popular: false,
      features: [
        "1 Verified Business Listing",
        "Public Phone & WhatsApp buttons",
        "Map location pin",
        "Community customer reviews",
        "Standard search placement"
      ]
    },
    {
      name: "Professional Growth",
      tagline: "Boost leads and local visibility",
      monthlyPrice: 2999,
      yearlyPrice: 28990,
      icon: faStar,
      popular: true,
      features: [
        "Verified Green Checkmark Badge",
        "Featured on City Category Page",
        "Unlimited Product & Service Catalog",
        "WhatsApp Direct Click Analytics",
        "Priority Customer Support",
        "Direct Lead Management CRM"
      ]
    },
    {
      name: "Premium Enterprise",
      tagline: "Dominant marketplace exposure",
      monthlyPrice: 6999,
      yearlyPrice: 69990,
      icon: faCrown,
      popular: false,
      features: [
        "Top Homepage Banner Carousel Placement",
        "Sponsored Universal Search Ranking #1",
        "Verified Video Tour & Image Gallery",
        "Custom Deal & Coupon Publishing",
        "Dedicated Account Growth Manager",
        "SMS & WhatsApp Notification Integration"
      ]
    }
  ];

  const handleSubscribe = (planName) => {
    success(`Selected ${planName} (${billingCycle}). Proceeding to payment gateway.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Breadcrumb items={[{ label: "Subscriptions & Pricing" }]} />

      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-bold text-pakgreen-600 dark:text-pakgreen-400 uppercase tracking-widest block">
          PakTrend Business Membership
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
          Accelerate Your Business Across Pakistan
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Transparent pricing designed for Pakistani shop owners, service providers, and brands.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-gray-100 dark:bg-navy-900 border border-gray-200 dark:border-navy-800">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${billingCycle === 'monthly' ? 'bg-white dark:bg-navy-800 text-pakgreen-700 dark:text-emerald-400 shadow-sm' : 'text-gray-500'}`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${billingCycle === 'yearly' ? 'bg-white dark:bg-navy-800 text-pakgreen-700 dark:text-emerald-400 shadow-sm' : 'text-gray-500'}`}
          >
            Annual Billing <span className="text-emerald-500 font-extrabold ml-1">(Save 20%)</span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((p) => {
          const price = billingCycle === 'monthly' ? p.monthlyPrice : p.yearlyPrice;
          return (
            <div
              key={p.name}
              className={`relative bg-white dark:bg-navy-900 rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${p.popular ? 'border-pakgreen-500 ring-2 ring-pakgreen-500/20 shadow-2xl scale-105' : 'border-gray-100 dark:border-navy-800 shadow-sm hover:shadow-xl'}`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pakgreen-600 to-emerald-400 text-white font-extrabold text-[11px] px-4 py-1 rounded-full uppercase tracking-wider shadow">
                  Most Popular for Local Businesses
                </div>
              )}

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-pakgreen-600 dark:text-emerald-400 flex items-center justify-center text-lg">
                    <FontAwesomeIcon icon={p.icon} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{p.name}</h3>
                    <p className="text-xs text-gray-500">{p.tagline}</p>
                  </div>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    PKR {price.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    / {billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>

                <ul className="space-y-3 text-xs text-gray-600 dark:text-gray-300">
                  {p.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <FontAwesomeIcon icon={faCheck} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSubscribe(p.name)}
                  className={`w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${p.popular ? 'bg-pakgreen-600 hover:bg-pakgreen-700 text-white shadow-lg shadow-pakgreen-600/30' : 'bg-gray-100 hover:bg-gray-200 dark:bg-navy-800 dark:hover:bg-navy-700 text-gray-800 dark:text-gray-200'}`}
                >
                  Choose {p.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
