import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarCheck,
  faClock,
  faCalendarDays
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';
import { PageHead } from '../components/PageHead';

export const Bookings = () => {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Reschedule state
  const [rescheduleModal, setRescheduleModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getUserBookings();
      setBookings(res.data || []);
    } catch (err) {
      console.warn("Using sample bookings fallback");
      setBookings([
        {
          id: 1,
          booking_number: "BKG-20261003-8821AF",
          business_id: 1,
          business_name: "Al-Rehman Dental Care Clinic",
          business_city: "Lahore",
          service_name: "Dental Scaling & Polishing",
          booking_date: "2026-10-12",
          time_slot: "04:00 PM - 04:30 PM",
          status: "Confirmed",
          price: 3500,
          payment_status: "PayAtVenue"
        },
        {
          id: 2,
          booking_number: "BKG-20261001-9942BC",
          business_id: 2,
          business_name: "Luxe Salon & Spa",
          business_city: "Karachi",
          service_name: "Hair Styling & Treatment",
          booking_date: "2026-10-08",
          time_slot: "02:00 PM - 02:45 PM",
          status: "Pending",
          price: 5000,
          payment_status: "Pending"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await v2Api.cancelBooking(bookingId);
      showToast?.("Booking cancelled successfully.", "info");
      fetchBookings();
    } catch (err) {
      showToast?.("Error cancelling booking.", "error");
    }
  };

  const handleRescheduleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;
    setSubmitting(true);
    try {
      await v2Api.rescheduleBooking(selectedBooking.id, newDate, newTimeSlot);
      showToast?.("Appointment rescheduled successfully!", "success");
      setRescheduleModal(false);
      fetchBookings();
    } catch (err) {
      showToast?.(err.response?.data?.detail || "Could not reschedule appointment.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="wrap">
      <PageHead
        title="My Appointments / اپائنٹمنٹس"
        subtitle="Manage your scheduled doctor consultations, salon sessions, and repair visits across Pakistani cities."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Bookings' }
        ]}
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', margin: '14px 0' }}>
        <Link to="/services" className="btn btn-primary btn-sm">
          Book New Service →
        </Link>
      </div>

      <div className="stack" style={{ gap: '16px', margin: '10px 0 40px' }}>
        {loading ? (
          <div className="stack" style={{ gap: '14px' }}>
            <div className="skel" style={{ height: '90px' }} />
            <div className="skel" style={{ height: '90px' }} />
          </div>
        ) : bookings.length > 0 ? (
          bookings.map((b) => (
            <div key={b.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', paddingBottom: '14px', borderBottom: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--chip)', display: 'grid', placeItems: 'center', color: 'var(--brand)' }}>
                    <FontAwesomeIcon icon={faCalendarDays} />
                  </div>
                  <div>
                    <span className="muted" style={{ fontSize: '12px', display: 'block', fontFamily: 'monospace' }}>{b.booking_number}</span>
                    <strong style={{ fontSize: '16px' }}>{b.service_name}</strong>
                  </div>
                </div>

                <span className={`badge ${b.status === 'Confirmed' ? 'green' : b.status === 'Cancelled' ? 'rose' : 'soft'}`}>
                  {b.status}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', fontSize: '14px' }}>
                  <div>
                    <span className="muted" style={{ display: 'block', fontSize: '12px' }}>Service Provider</span>
                    <strong>{b.business_name}</strong>
                    <span className="muted" style={{ fontSize: '12px', display: 'block' }}>{b.business_city}</span>
                  </div>
                  <div>
                    <span className="muted" style={{ display: 'block', fontSize: '12px' }}>Date</span>
                    <strong>{b.booking_date}</strong>
                  </div>
                  <div>
                    <span className="muted" style={{ display: 'block', fontSize: '12px' }}>Time Slot</span>
                    <strong style={{ color: 'var(--brand)' }}>{b.time_slot}</strong>
                  </div>
                  <div>
                    <span className="muted" style={{ display: 'block', fontSize: '12px' }}>Fee</span>
                    <strong style={{ color: 'var(--brand)' }}>
                      {b.price ? `PKR ${b.price.toLocaleString()}` : 'Free Consultation'}
                    </strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {b.status !== "Cancelled" && (
                    <>
                      <button
                        onClick={() => {
                          setSelectedBooking(b);
                          setNewDate(b.booking_date);
                          setRescheduleModal(true);
                        }}
                        className="btn btn-ghost btn-sm"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => handleCancel(b.id)}
                        className="btn btn-ghost btn-sm"
                        style={{ color: 'var(--rose)' }}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty">
            <h3 style={{ margin: '0 0 8px' }}>No Scheduled Appointments</h3>
            <p className="muted" style={{ margin: '0 0 16px', maxWidth: '44ch', marginLeft: 'auto', marginRight: 'auto' }}>
              Book beauty salons, doctor visits, home repairs, or event specialists across Pakistan.
            </p>
            <Link to="/services" className="btn btn-primary">
              Explore Services
            </Link>
          </div>
        )}
      </div>

      {/* Reschedule Modal */}
      {rescheduleModal && (
        <div className="overlay">
          <div className="modal">
            <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>Reschedule Appointment</h3>
            <p className="muted" style={{ margin: '0 0 16px', fontSize: '14px' }}>
              Select your preferred new date and time slot for {selectedBooking?.service_name}.
            </p>

            <form onSubmit={handleRescheduleSubmit} className="stack" style={{ gap: '14px' }}>
              <div className="field">
                <label>New Date</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="input"
                />
              </div>

              <div className="field">
                <label>New Time Slot</label>
                <select
                  required
                  value={newTimeSlot}
                  onChange={(e) => setNewTimeSlot(e.target.value)}
                  className="select"
                >
                  <option value="">Select Slot...</option>
                  <option>10:00 AM - 10:30 AM</option>
                  <option>11:00 AM - 11:30 AM</option>
                  <option>02:00 PM - 02:30 PM</option>
                  <option>03:00 PM - 03:30 PM</option>
                  <option>04:00 PM - 04:30 PM</option>
                  <option>05:00 PM - 05:30 PM</option>
                </select>
              </div>

              <div className="row" style={{ justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setRescheduleModal(false)}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-sm"
                >
                  {submitting ? "Saving..." : "Confirm Reschedule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
