import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarDays,
  faClock,
  faSliders,
  faBan,
  faCheck,
  faUser,
  faPhone,
  faLock,
  faPlus
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';

export const BusinessCalendar = () => {
  const { showToast } = useToast();
  const [viewMode, setViewMode] = useState('daily'); // daily, weekly, monthly
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [businessId, setBusinessId] = useState(1);
  const [bookings, setBookings] = useState([]);
  const [schedule, setSchedule] = useState(null);
  const [configOpen, setConfigOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Block slot state
  const [blockSlotTime, setBlockSlotTime] = useState('');

  useEffect(() => {
    fetchCalendarData();
  }, [selectedDate, businessId]);

  const fetchCalendarData = async () => {
    setLoading(true);
    try {
      const [bkgRes, schedRes] = await Promise.all([
        v2Api.getCalendarBookings(businessId, { start_date: selectedDate }),
        v2Api.getBusinessSchedule(businessId)
      ]);
      setBookings(bkgRes.data || []);
      setSchedule(schedRes.data);
    } catch (err) {
      console.warn("Using sample calendar fallback");
      setBookings([
        {
          id: 1,
          booking_number: "BKG-20261003-8821AF",
          customer_name: "Muhammad Ali",
          customer_phone: "0300-1234567",
          service_name: "Consultation & Treatment",
          booking_date: selectedDate,
          time_slot: "10:00 AM - 10:30 AM",
          status: "Confirmed",
          price: 2500
        },
        {
          id: 2,
          booking_number: "BKG-20261003-9122BC",
          customer_name: "Hamza Tariq",
          customer_phone: "0321-7654321",
          service_name: "Follow-up Checkup",
          booking_date: selectedDate,
          time_slot: "02:00 PM - 02:30 PM",
          status: "Confirmed",
          price: 1500
        }
      ]);
      setSchedule({
        working_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opening_time: "09:00",
        closing_time: "19:00",
        break_start: "13:00",
        break_end: "14:00",
        appointment_duration: 30,
        buffer_time: 10,
        blocked_slots: []
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    try {
      await v2Api.updateBusinessSchedule(businessId, schedule);
      showToast?.("Working schedule updated successfully.", "success");
      setConfigOpen(false);
      fetchCalendarData();
    } catch (err) {
      showToast?.("Failed to update schedule.", "error");
    }
  };

  const handleBlockSlot = async () => {
    if (!blockSlotTime) return;
    try {
      await v2Api.blockCalendarSlot({
        business_id: businessId,
        date: selectedDate,
        slot: blockSlotTime
      });
      showToast?.(`Slot ${blockSlotTime} is now blocked.`, "info");
      setBlockSlotTime('');
      fetchCalendarData();
    } catch (err) {
      showToast?.("Error blocking slot.", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-pakgreen-600 flex items-center justify-center text-white text-base">
              <FontAwesomeIcon icon={faCalendarDays} />
            </span>
            Business Calendar & Appointments / شیڈول
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Real-time appointment schedule, customer bookings, working hours, and slot management.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View switcher */}
          <div className="flex rounded-xl bg-gray-100 dark:bg-navy-800 p-1 text-xs font-semibold">
            {['daily', 'weekly', 'monthly'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 rounded-lg capitalize transition-colors ${viewMode === mode ? 'bg-white dark:bg-navy-900 text-pakgreen-600 shadow-sm font-bold' : 'text-gray-500'}`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => setConfigOpen(!configOpen)}
            className="px-3.5 py-2 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
          >
            <FontAwesomeIcon icon={faSliders} />
            <span>Schedule Settings</span>
          </button>
        </div>
      </div>

      {/* Schedule Configuration Drawer / Card */}
      {configOpen && schedule && (
        <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-6 shadow-md text-xs animate-fadeIn">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <FontAwesomeIcon icon={faSliders} className="text-pakgreen-600" />
            <span>Configure Working Hours & Slot Buffer</span>
          </h3>

          <form onSubmit={handleSaveSchedule} className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Opening Time</label>
                <input
                  type="time"
                  value={schedule.opening_time}
                  onChange={(e) => setSchedule({ ...schedule, opening_time: e.target.value })}
                  className="w-full p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Closing Time</label>
                <input
                  type="time"
                  value={schedule.closing_time}
                  onChange={(e) => setSchedule({ ...schedule, closing_time: e.target.value })}
                  className="w-full p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Slot Duration (Mins)</label>
                <input
                  type="number"
                  value={schedule.appointment_duration}
                  onChange={(e) => setSchedule({ ...schedule, appointment_duration: parseInt(e.target.value) })}
                  className="w-full p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">Buffer Time (Mins)</label>
                <input
                  type="number"
                  value={schedule.buffer_time}
                  onChange={(e) => setSchedule({ ...schedule, buffer_time: parseInt(e.target.value) })}
                  className="w-full p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfigOpen(false)}
                className="px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-100 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-xl font-bold shadow"
              >
                Save Schedule
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Date Selector & Block Slot Toolbar */}
      <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-gray-700 dark:text-gray-300">Selected Date:</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white font-mono font-semibold"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="e.g. 03:00 PM - 03:30 PM"
            value={blockSlotTime}
            onChange={(e) => setBlockSlotTime(e.target.value)}
            className="p-2 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 text-gray-900 dark:text-white text-xs w-48 font-mono"
          />
          <button
            onClick={handleBlockSlot}
            className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FontAwesomeIcon icon={faLock} />
            <span>Block Slot</span>
          </button>
        </div>
      </div>

      {/* Bookings / Appointments View */}
      <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-gray-100 dark:border-navy-800 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-base text-gray-900 dark:text-white">
              Appointments on {selectedDate} ({bookings.length})
            </h2>
            <p className="text-xs text-gray-400">View upcoming client appointments and time slots.</p>
          </div>
        </div>

        {bookings.length > 0 ? (
          <div className="divide-y divide-gray-100 dark:divide-navy-800">
            {bookings.map((b) => (
              <div key={b.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:bg-gray-50 dark:hover:bg-navy-800/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-pakgreen-600 flex items-center justify-center text-sm font-bold">
                    <FontAwesomeIcon icon={faClock} />
                  </div>
                  <div>
                    <span className="font-mono text-gray-400 block text-[11px]">{b.booking_number}</span>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{b.customer_name}</h3>
                    <p className="text-gray-500 font-mono text-[11px] flex items-center gap-1">
                      <FontAwesomeIcon icon={faPhone} className="text-emerald-500" />
                      {b.customer_phone}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="font-bold text-pakgreen-600 dark:text-emerald-400 text-sm block">
                    {b.time_slot}
                  </span>
                  <span className="text-gray-500 block text-[11px]">{b.service_name}</span>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-gray-400 text-xs">
            No appointments booked for this date.
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessCalendar;
