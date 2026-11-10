import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBox,
  faTruckFast,
  faCheckCircle,
  faClock,
  faFileInvoice,
  faBan,
  faRotateLeft,
  faArrowLeft,
  faLocationDot,
  faReceipt,
  faTriangleExclamation
} from '@fortawesome/free-solid-svg-icons';
import v2Api from '../services/v2Api';
import InvoiceModal from '../components/InvoiceModal';
import { useToast } from '../context/ToastContext';
import { PageHead } from '../components/PageHead';

export const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  // Refund modal state
  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [refundReason, setRefundReason] = useState('Damaged or Defective Item');
  const [refundDesc, setRefundDesc] = useState('');
  const [submittingRefund, setSubmittingRefund] = useState(false);

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  const fetchOrderDetail = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getOrderDetail(id);
      setOrder(res.data);
    } catch (err) {
      console.warn("Using sample order fallback");
      setOrder({
        id: parseInt(id) || 1,
        order_number: "PKT-20261003-A8F291",
        status: "Processing",
        subtotal: 4300,
        discount_amount: 0,
        tax_amount: 0,
        delivery_fee: 200,
        total_amount: 4500,
        payment_method: "Cash on Delivery",
        payment_status: "Pending",
        customer_name: "Muhammad Ali",
        customer_email: "ali@example.pk",
        customer_phone: "0300-1234567",
        shipping_address: "House 14, Street 6, Sector F-8/2",
        city: "Islamabad",
        postal_code: "44000",
        notes: "Please call before arrival.",
        delivery_method: "Standard Courier (TCS / Leopards)",
        delivery_status: "Assigned",
        tracking_number: "TRK-LEOPARD-98214",
        created_at: new Date().toISOString(),
        items: [
          {
            id: 101,
            product_id: 1,
            product_name: "Wireless ANC Bluetooth Headphones",
            sku: "SKU-00101",
            unit_price: 3500,
            quantity: 1,
            total_price: 3500,
            image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
          },
          {
            id: 102,
            product_id: 2,
            product_name: "Fast Charging Braided Cable (Type-C)",
            sku: "SKU-00102",
            unit_price: 800,
            quantity: 1,
            total_price: 800,
            image_url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400"
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenInvoice = async () => {
    try {
      const res = await v2Api.getOrderInvoice(id);
      setInvoiceData(res.data);
    } catch (err) {
      setInvoiceData({
        invoice_number: `INV-2026-${order.id}`,
        order_number: order.order_number,
        date: new Date().toLocaleDateString('en-GB'),
        customer: {
          name: order.customer_name,
          phone: order.customer_phone,
          address: order.shipping_address,
          city: order.city
        },
        seller: {
          name: "PakTrend Verified Seller",
          country: "Pakistan"
        },
        items: order.items,
        subtotal: order.subtotal,
        discount: order.discount_amount,
        delivery_fee: order.delivery_fee,
        tax: order.tax_amount,
        total: order.total_amount,
        payment_method: order.payment_method,
        status: order.payment_status === "Paid" ? "Paid" : "Issued"
      });
    }
    setInvoiceOpen(true);
  };

  const handleCancelOrder = async () => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      await v2Api.cancelOrder(order.id);
      showToast?.("Order cancelled successfully.", "info");
      fetchOrderDetail();
    } catch (err) {
      showToast?.(err.response?.data?.detail || "Could not cancel order.", "error");
    }
  };

  const handleRefundSubmit = async (e) => {
    e.preventDefault();
    setSubmittingRefund(true);
    try {
      await v2Api.requestRefund(order.id, {
        reason: refundReason,
        description: refundDesc,
        amount: order.total_amount
      });
      showToast?.("Refund request submitted to PakTrend resolution team.", "success");
      setRefundModalOpen(false);
      fetchOrderDetail();
    } catch (err) {
      showToast?.(err.response?.data?.detail || "Error submitting refund request.", "error");
    } finally {
      setSubmittingRefund(false);
    }
  };

  if (loading || !order) {
    return (
      <div className="wrap" style={{ padding: '40px 0' }}>
        <div className="skel" style={{ height: '300px' }} />
      </div>
    );
  }

  const steps = [
    { title: "Placed" },
    { title: "Confirmed" },
    { title: "Processing" },
    { title: "Packed" },
    { title: "Shipped" },
    { title: "Delivered" },
    { title: "Completed" }
  ];

  return (
    <div className="wrap">
      <PageHead
        title={`Order #${order.order_number}`}
        subtitle={`Placed on ${new Date(order.created_at).toLocaleDateString('en-GB')}`}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Orders', to: '/orders' },
          { label: `#${order.order_number}` }
        ]}
      />

      <div className="detail">
        {/* Main Content (Left) */}
        <div className="stack" style={{ gap: '20px' }}>
          {/* Status and Action Strip */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="badge green" style={{ marginBottom: '6px' }}>Status: {order.status}</span>
                <h2 style={{ margin: 0, fontSize: '22px' }}>Order Tracking & Timeline</h2>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button onClick={handleOpenInvoice} className="btn btn-ghost btn-sm">
                  <FontAwesomeIcon icon={faFileInvoice} />
                  <span>Tax Invoice</span>
                </button>
                {order.status !== "Cancelled" && order.status !== "Delivered" && order.status !== "Completed" && (
                  <button onClick={handleCancelOrder} className="btn btn-ghost btn-sm" style={{ color: 'var(--rose)' }}>
                    Cancel Order
                  </button>
                )}
                {order.status === "Delivered" && (
                  <button onClick={() => setRefundModalOpen(true)} className="btn btn-gold btn-sm">
                    <FontAwesomeIcon icon={faRotateLeft} />
                    <span>Return / Refund</span>
                  </button>
                )}
              </div>
            </div>

            {/* Tracking Banner if courier assigned */}
            {order.tracking_number && (
              <div style={{ padding: '14px', borderRadius: '14px', background: 'var(--chip)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FontAwesomeIcon icon={faTruckFast} style={{ color: 'var(--brand)', fontSize: '18px' }} />
                  <div>
                    <span className="muted" style={{ display: 'block', fontSize: '12px' }}>Courier & Tracking:</span>
                    <strong style={{ fontFamily: 'monospace' }}>{order.delivery_method} — {order.tracking_number}</strong>
                  </div>
                </div>
                <span className="badge green">Delivery: {order.delivery_status}</span>
              </div>
            )}
          </div>

          {/* Purchased Items List */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Purchased Items ({order.items?.length || 0})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {order.items?.map((item) => (
                <div
                  key={item.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '14px', borderBottom: '1px solid var(--line)' }}
                >
                  <img
                    src={item.image_url || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100"}
                    alt={item.product_name}
                    style={{ width: '64px', height: '64px', borderRadius: '14px', objectFit: 'cover', background: 'var(--chip)' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '15px' }}>{item.product_name}</div>
                    <div className="muted" style={{ fontSize: '13px', marginTop: '2px' }}>
                      Qty: {item.quantity} × PKR {item.unit_price?.toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--brand)' }}>
                    PKR {item.total_price?.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dispute resolution alert */}
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', background: 'var(--chip)', border: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FontAwesomeIcon icon={faTriangleExclamation} style={{ color: 'var(--gold)', fontSize: '20px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '14px' }}>Have an issue with this package?</strong>
                <span className="muted" style={{ fontSize: '13px' }}>PakTrend Dispute Center protects your payments.</span>
              </div>
            </div>
            <Link to={`/disputes?order_id=${order.id}`} className="btn btn-ghost btn-sm">
              Open Dispute
            </Link>
          </div>
        </div>

        {/* Sticky Sidebar (Right) */}
        <aside className="stack" style={{ gap: '18px' }}>
          {/* Shipping Address */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FontAwesomeIcon icon={faLocationDot} style={{ color: 'var(--brand)' }} />
              <h3 style={{ margin: 0, fontSize: '16px' }}>Delivery Address</h3>
            </div>
            <dl className="kv" style={{ margin: 0, fontSize: '14px' }}>
              <dt>Name</dt>
              <dd>{order.customer_name}</dd>
              <dt>Address</dt>
              <dd>{order.shipping_address}</dd>
              <dt>City</dt>
              <dd>{order.city}, Pakistan</dd>
              <dt>Phone</dt>
              <dd>{order.customer_phone}</dd>
            </dl>
          </div>

          {/* Payment Summary */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FontAwesomeIcon icon={faReceipt} style={{ color: 'var(--brand)' }} />
              <h3 style={{ margin: 0, fontSize: '16px' }}>Payment Summary</h3>
            </div>
            <dl className="kv" style={{ margin: 0, fontSize: '14px' }}>
              <dt>Method</dt>
              <dd>{order.payment_method}</dd>
              <dt>Status</dt>
              <dd><span className="badge soft">{order.payment_status}</span></dd>
              <dt>Subtotal</dt>
              <dd>PKR {order.subtotal?.toLocaleString()}</dd>
              <dt>Delivery</dt>
              <dd>{order.delivery_fee === 0 ? "FREE" : `PKR ${order.delivery_fee?.toLocaleString()}`}</dd>
              <dt>Total</dt>
              <dd style={{ fontWeight: 800, fontSize: '18px', color: 'var(--brand)' }}>
                PKR {order.total_amount?.toLocaleString()}
              </dd>
            </dl>
          </div>
        </aside>
      </div>

      {/* Tax Invoice Modal */}
      <InvoiceModal
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        invoiceData={invoiceData}
      />

      {/* Refund Modal */}
      {refundModalOpen && (
        <div className="overlay">
          <div className="modal">
            <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>Request Refund / Return</h3>
            <p className="muted" style={{ margin: '0 0 16px', fontSize: '14px' }}>
              Submit your reason for refunding Order #{order.order_number}.
            </p>

            <form onSubmit={handleRefundSubmit} className="stack" style={{ gap: '14px' }}>
              <div className="field">
                <label>Reason for Return</label>
                <select
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="select"
                >
                  <option>Damaged or Defective Item</option>
                  <option>Item Not as Described</option>
                  <option>Wrong Product Delivered</option>
                  <option>Missing Accessories / Parts</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="field">
                <label>Detailed Explanation</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Describe the issue in detail..."
                  value={refundDesc}
                  onChange={(e) => setRefundDesc(e.target.value)}
                  className="textarea"
                />
              </div>

              <div className="row" style={{ justifyContent: 'flex-end', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setRefundModalOpen(false)}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingRefund}
                  className="btn btn-primary btn-sm"
                >
                  {submittingRefund ? "Submitting..." : "Submit Refund Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
