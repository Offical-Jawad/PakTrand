import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEye,
  faPhone,
  faGlobe,
  faUsers,
  faStar,
  faPlus,
  faArrowUpRightFromSquare,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const BusinessDashboard = () => {
  const chartData = [
    { day: "Mon", views: 240, calls: 14, whatsapp: 38 },
    { day: "Tue", views: 380, calls: 22, whatsapp: 52 },
    { day: "Wed", views: 510, calls: 35, whatsapp: 78 },
    { day: "Thu", views: 460, calls: 28, whatsapp: 64 },
    { day: "Fri", views: 690, calls: 44, whatsapp: 95 },
    { day: "Sat", views: 820, calls: 58, whatsapp: 124 },
    { day: "Sun", views: 950, calls: 62, whatsapp: 140 }
  ];

  const metrics = [
    { label: "Profile Views", value: "4,050", change: "+18%", icon: faEye },
    { label: "WhatsApp Leads", value: "591", change: "+24%", icon: faWhatsapp },
    { label: "Phone Calls", value: "263", change: "+12%", icon: faPhone },
    { label: "Website Clicks", value: "812", change: "+8%", icon: faGlobe },
    { label: "Direct Leads", value: "84", change: "+31%", icon: faUsers },
    { label: "Average Rating", value: "4.9 ★", change: "128 Reviews", icon: faStar }
  ];

  const recentLeads = [
    { name: "Muhammad Hamza", phone: "03217654321", interest: "Inverex 5.2kW Solar Inverter", date: "Today, 10:45 AM", status: "New" },
    { name: "Sikandar Hayat", phone: "03009988776", interest: "Haier 1.5 Ton T3 AC", date: "Yesterday", status: "Contacted" },
    { name: "Fatima Noor", phone: "03335551122", interest: "Samsung 65 Inch UHD TV", date: "2 days ago", status: "Converted" }
  ];

  return (
    <div className="stack" style={{ gap: '26px' }}>
      {/* Top Banner Card */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img
              src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=150"
              alt="Business Logo"
              style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover', border: '2px solid var(--gold)' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>
                  ABC Electronics Gujranwala
                </h1>
                <span className="badge green">Verified</span>
              </div>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
                Model Town, Gujranwala • Membership: Professional Growth Plan
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/business/abc-electronics-gujranwala"
              className="btn btn-ghost btn-sm"
            >
              <span>Public Profile</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} style={{ fontSize: '11px' }} />
            </Link>
            <Link
              to="/add-business"
              className="btn btn-primary btn-sm"
            >
              <FontAwesomeIcon icon={faPlus} />
              <span>Add Item / Deal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Cards (.grid.c4 + c3) */}
      <div className="grid c4">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="card"
            style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <FontAwesomeIcon icon={m.icon} style={{ color: 'var(--brand)', fontSize: '18px' }} />
              <span className="badge soft">{m.change}</span>
            </div>
            <div>
              <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--ink)', display: 'block' }}>{m.value}</span>
              <span className="muted" style={{ fontSize: '13px' }}>{m.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Chart */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Customer Engagement & Inquiries (Weekly)</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>
              Total profile views and direct WhatsApp conversion leads
            </p>
          </div>
          <div style={{ display: 'flex', gap: '16px', fontSize: '13px', fontWeight: 700 }}>
            <span style={{ color: 'var(--brand)' }}>● Views</span>
            <span style={{ color: 'var(--gold)' }}>● WhatsApp Clicks</span>
          </div>
        </div>

        <div style={{ height: '280px', width: '100%', paddingTop: '10px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0E4B36" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0E4B36" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorWa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F2A900" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#F2A900" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="day" stroke="var(--muted)" fontSize={12} />
              <YAxis stroke="var(--muted)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--line)', borderRadius: '14px', color: 'var(--ink)', fontSize: '13px' }} />
              <Area type="monotone" dataKey="views" stroke="#0E4B36" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="whatsapp" stroke="#F2A900" strokeWidth={2} fillOpacity={1} fill="url(#colorWa)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Leads Table */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Customer Leads & Enquiries</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>Recent inbound prospective buyers</p>
          </div>
          <span className="badge green">Live Inquiries</span>
        </div>

        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Phone / WhatsApp</th>
                <th>Item of Interest</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads.map((l, i) => (
                <tr key={i}>
                  <td><strong>{l.name}</strong></td>
                  <td style={{ color: 'var(--brand)', fontFamily: 'monospace', fontWeight: 700 }}>{l.phone}</td>
                  <td>{l.interest}</td>
                  <td className="muted">{l.date}</td>
                  <td>
                    <span className={`badge ${l.status === 'Converted' ? 'green' : l.status === 'New' ? '' : 'soft'}`}>
                      {l.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Plan Tiers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <span className="badge">Growth & Visibility</span>
          <h3 style={{ margin: '6px 0 4px', fontSize: '22px', fontWeight: 800 }}>Business Promotion & Subscription Plans</h3>
          <p className="muted" style={{ margin: 0, fontSize: '14px' }}>
            Boost customer leads, unlock direct WhatsApp click analytics, and rank top of your city.
          </p>
        </div>

        <div className="grid c3">
          {/* Basic Free */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px' }}>
            <div>
              <span className="badge soft">Basic Free</span>
              <div style={{ margin: '14px 0 8px' }}>
                <span style={{ fontSize: '28px', fontWeight: 800 }}>PKR 0</span>
                <span className="muted" style={{ fontSize: '13px' }}> / forever</span>
              </div>
              <p className="muted" style={{ fontSize: '13px' }}>Essential local presence for independent providers.</p>
              <ul style={{ paddingInlineStart: '18px', fontSize: '13px', lineHeight: 1.8, margin: '14px 0 0' }}>
                <li>Standard City Search Listing</li>
                <li>Phone Number & Address Display</li>
                <li>Customer Reviews & Ratings</li>
              </ul>
            </div>
            <button disabled className="btn btn-ghost btn-sm" style={{ width: '100%' }}>
              Current Plan
            </button>
          </div>

          {/* Featured Growth */}
          <div className="card" style={{ border: '2px solid var(--gold)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px', background: 'var(--surface)' }}>
            <div>
              <span className="badge">Featured Growth • Recommended</span>
              <div style={{ margin: '14px 0 8px' }}>
                <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--brand)' }}>PKR 4,999</span>
                <span className="muted" style={{ fontSize: '13px' }}> / month</span>
              </div>
              <p className="muted" style={{ fontSize: '13px' }}>Rank top 3 in your city category with 5x customer inquiries.</p>
              <ul style={{ paddingInlineStart: '18px', fontSize: '13px', lineHeight: 1.8, margin: '14px 0 0' }}>
                <li><strong>Top 3 Category Ranking</strong> in Your City</li>
                <li><strong>Verified Badge</strong> (Trust Trustmark)</li>
                <li>Direct One-Click WhatsApp CTA</li>
                <li>Up to 15 Photo Showcases</li>
              </ul>
            </div>
            <button
              onClick={() => alert("Upgrade to Featured Plan requested! Invoice generated.")}
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
            >
              Upgrade to Featured
            </button>
          </div>

          {/* Premium Enterprise */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px' }}>
            <div>
              <span className="badge green">Premium Brand</span>
              <div style={{ margin: '14px 0 8px' }}>
                <span style={{ fontSize: '28px', fontWeight: 800 }}>PKR 12,999</span>
                <span className="muted" style={{ fontSize: '13px' }}> / month</span>
              </div>
              <p className="muted" style={{ fontSize: '13px' }}>National spotlight, homepage banner placement, and priority support.</p>
              <ul style={{ paddingInlineStart: '18px', fontSize: '13px', lineHeight: 1.8, margin: '14px 0 0' }}>
                <li><strong>Homepage Trending Spotlight</strong></li>
                <li>Nationwide Province Level Priority</li>
                <li>Video Showcase & Unlimited Items</li>
                <li>Dedicated Account Representative</li>
              </ul>
            </div>
            <button
              onClick={() => alert("Upgrade to Premium Plan requested! Dedicated manager assigned.")}
              className="btn btn-gold btn-sm"
              style={{ width: '100%' }}
            >
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;
