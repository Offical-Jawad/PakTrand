import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBox,
  faCheck,
  faXmark,
  faTruck,
  faPrint,
  faPhone,
  faFilter,
  faClock,
  faReceipt
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import { useToast } from '../context/ToastContext';

export const SellerOrders = () => {
  const { showToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getSellerOrders();
      setOrders(res.data || []);
    } catch (err) {
      console.warn("Using sample seller orders");
      setOrders([
        {
          id: 1,
          order_number: "PKT-20261003-A8F291",
          customer_name: "Muhammad Ali",
          customer_phone: "0300-1234567",
          city: "Islamabad",
          total_amount: 4500,
          status: "Processing",
          payment_method: "Cash on Delivery",
          delivery_status: "Pending",
          created_at: new Date().toISOString(),
          items_count: 2
        },
        {
          id: 2,
          order_number: "PKT-20261002-C7D194",
          customer_name: "Fatima Noor",
          customer_phone: "0321-9876543",
          city: "Lahore",
          total_amount: 8900,
          status: "Payment Pending",
          payment_method: "JazzCash",
          delivery_status: "Pending",
          created_at: new Date(Date.now() - 86400000).toISOString(),
          items_count: 3
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await v2Api.updateSellerOrderStatus(orderId, newStatus);
      showToast?.(`Order updated to '${newStatus}'`, "success");
      fetchOrders();
    } catch (err) {
      showToast?.("Error updating order status", "error");
    }
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(o => o.status.toLowerCase().includes(statusFilter.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-pakgreen-600 flex items-center justify-center text-white text-lg">
              <FontAwesomeIcon icon={faBox} />
            </span>
            Seller Order Management / آرڈرز مینجمنٹ
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Fulfill marketplace orders, update delivery milestones, and coordinate courier dispatch.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 text-xs">
          {['all', 'processing', 'packed', 'shipped', 'delivered', 'cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-xl font-semibold capitalize whitespace-nowrap transition-colors ${statusFilter === tab ? 'bg-pakgreen-600 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-600 dark:text-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading orders...</div>
      ) : filteredOrders.length > 0 ? (
        <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-navy-800 text-gray-600 dark:text-gray-300 font-bold border-b border-gray-200 dark:border-navy-700">
                <tr>
                  <th className="p-4">Order Ref</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">City</th>
                  <th className="p-4">Total (PKR)</th>
                  <th className="p-4">Payment</th>
                  <th className="p-4">Current Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50 dark:hover:bg-navy-800/40">
                    <td className="p-4 font-mono font-bold text-gray-900 dark:text-white">
                      {o.order_number}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-gray-900 dark:text-white">{o.customer_name}</p>
                      <p className="text-gray-400 font-mono text-[11px] flex items-center gap-1 mt-0.5">
                        <FontAwesomeIcon icon={faPhone} className="text-emerald-500" />
                        {o.customer_phone}
                      </p>
                    </td>
                    <td className="p-4 text-gray-600 dark:text-gray-300 font-medium">
                      {o.city}
                    </td>
                    <td className="p-4 font-extrabold text-gray-900 dark:text-white">
                      PKR {o.total_amount?.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 font-semibold text-[11px]">
                        {o.payment_method}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${o.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : o.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {o.status === "Payment Pending" && (
                          <button
                            onClick={() => handleUpdateStatus(o.id, "Processing")}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
                            title="Accept Order"
                          >
                            Accept
                          </button>
                        )}
                        {o.status === "Processing" && (
                          <button
                            onClick={() => handleUpdateStatus(o.id, "Packed")}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
                          >
                            Mark Packed
                          </button>
                        )}
                        {o.status === "Packed" && (
                          <button
                            onClick={() => handleUpdateStatus(o.id, "Shipped")}
                            className="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                          >
                            <FontAwesomeIcon icon={faTruck} />
                            Dispatch
                          </button>
                        )}
                        {o.status === "Shipped" && (
                          <button
                            onClick={() => handleUpdateStatus(o.id, "Delivered")}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                          >
                            <FontAwesomeIcon icon={faCheck} />
                            Delivered
                          </button>
                        )}
                        <button
                          onClick={() => window.print()}
                          className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-navy-800 hover:bg-gray-200 text-gray-600 flex items-center justify-center text-xs"
                          title="Print Slip"
                        >
                          <FontAwesomeIcon icon={faPrint} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-2xl">
          <p className="text-sm font-semibold text-gray-500">No orders matching the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default SellerOrders;
