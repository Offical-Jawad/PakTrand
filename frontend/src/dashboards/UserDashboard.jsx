import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeart,
  faStar,
  faBagShopping,
  faFileContract,
  faMessage,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';

export const UserDashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: "Saved Favorites", count: 4, icon: faHeart, link: "/favorites" },
    { label: "My Reviews", count: 2, icon: faStar, link: "/dashboard" },
    { label: "Active Orders", count: 1, icon: faBagShopping, link: "/orders" },
    { label: "Job Applications", count: 2, icon: faFileContract, link: "/jobs" },
    { label: "Inquiries & Chats", count: 3, icon: faMessage, link: "/messages" }
  ];

  return (
    <div className="stack" style={{ gap: '24px' }}>
      {/* Welcome Banner */}
      <div className="card" style={{ background: 'var(--brand)', color: 'var(--on-brand)', border: 'none' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="badge" style={{ alignSelf: 'flex-start' }}>User Portal</span>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800 }}>Welcome back, {user?.name || "Customer"}!</h1>
          <p style={{ margin: 0, opacity: 0.85, maxWidth: '60ch', fontSize: '15px' }}>
            Manage your saved listings, active product purchases, and service communications across Pakistani cities.
          </p>
          <div style={{ marginTop: '12px' }}>
            <Link to="/businesses" className="btn btn-gold btn-sm">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid c4">
        {stats.map((s, idx) => (
          <Link
            key={idx}
            to={s.link}
            className="card hover"
            style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--brand)' }}>{s.count}</span>
              <FontAwesomeIcon icon={s.icon} style={{ color: 'var(--gold)', fontSize: '20px' }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--muted)' }}>{s.label}</span>
          </Link>
        ))}
      </div>

      {/* Recent Activity Table */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Recent Marketplace Activity</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '13px' }}>Real-time updates across your orders and inquiries</p>
          </div>
          <span className="badge green">Live Sync</span>
        </div>

        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Activity Description</th>
                <th>Category</th>
                <th>Timestamp</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Inquiry with ABC Electronics</strong>
                  <div className="muted" style={{ fontSize: '13px' }}>5.2kW Inverex Solar Inverter availability</div>
                </td>
                <td><span className="badge soft">Product</span></td>
                <td className="muted">Today, 10:45 AM</td>
                <td>
                  <Link to="/messages" className="btn btn-ghost btn-sm">View Chat</Link>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Applied for Senior Full Stack Engineer</strong>
                  <div className="muted" style={{ fontSize: '13px' }}>Digital Solutions Pakistan (Arfa Tower Lahore)</div>
                </td>
                <td><span className="badge soft">Job</span></td>
                <td className="muted">Yesterday</td>
                <td>
                  <Link to="/jobs" className="btn btn-ghost btn-sm">Application</Link>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Booked Service with Lahore HVAC Masters</strong>
                  <div className="muted" style={{ fontSize: '13px' }}>AC Master Chemical Service & Gas Refill</div>
                </td>
                <td><span className="badge soft">Service</span></td>
                <td className="muted">3 days ago</td>
                <td>
                  <Link to="/bookings" className="btn btn-ghost btn-sm">Booking</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
