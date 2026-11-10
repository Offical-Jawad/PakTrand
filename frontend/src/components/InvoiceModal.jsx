import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faPrint, faDownload, faFileInvoice, faShieldHalved } from '@fortawesome/free-solid-svg-icons';

export const InvoiceModal = ({ isOpen, onClose, invoiceData }) => {
  const printRef = useRef(null);

  if (!isOpen || !invoiceData) return null;

  const handlePrint = () => {
    window.print();
  };

  const {
    invoice_number = "INV-2026-0001",
    order_number = "PKT-2026-0001",
    date = new Date().toLocaleDateString('en-GB'),
    customer = {},
    seller = { name: "PakTrend Verified Seller", country: "Pakistan" },
    items = [],
    subtotal = 0,
    discount = 0,
    tax = 0,
    delivery_fee = 0,
    total = 0,
    payment_method = "Cash on Delivery",
    status = "Paid"
  } = invoiceData;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-3xl w-full shadow-2xl border border-gray-200 dark:border-navy-700 overflow-hidden animate-fadeIn">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-navy-700 flex items-center justify-between bg-gray-50 dark:bg-navy-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pakgreen-600 flex items-center justify-center text-white text-sm font-bold">
              <FontAwesomeIcon icon={faFileInvoice} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base">Tax Invoice / رسید</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Order #{order_number}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-pakgreen-600 hover:bg-pakgreen-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <FontAwesomeIcon icon={faPrint} />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-navy-700 hover:bg-gray-200 dark:hover:bg-navy-600 flex items-center justify-center text-gray-500 dark:text-gray-300"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        </div>

        {/* Printable Invoice Container */}
        <div ref={printRef} className="p-8 text-gray-800 dark:text-gray-200 space-y-6 printable-area bg-white dark:bg-navy-900">
          {/* Brand & Invoice Meta */}
          <div className="flex justify-between items-start border-b border-gray-200 dark:border-navy-700 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-pakgreen-600 tracking-wider">PAKTREND</span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">🇵🇰 V2</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Pakistan's Premier Local Marketplace & Discovery Platform
              </p>
              <p className="text-xs text-gray-400">NTN: 8934201-9 | Sales Tax Registered</p>
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-amber-100 text-amber-800'}`}>
                {status}
              </span>
              <p className="text-sm font-bold text-gray-900 dark:text-white">Invoice: {invoice_number}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Date: {date}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Payment: {payment_method}</p>
            </div>
          </div>

          {/* Customer & Seller Addresses */}
          <div className="grid grid-cols-2 gap-6 text-xs">
            <div className="p-3 bg-gray-50 dark:bg-navy-800/60 rounded-xl border border-gray-100 dark:border-navy-800">
              <p className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Billed To (Customer):</p>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">{customer.name || "Customer"}</p>
              <p className="text-gray-600 dark:text-gray-300">{customer.address || "Shipping Address"}</p>
              <p className="text-gray-600 dark:text-gray-300">{customer.city || "Pakistan"}</p>
              <p className="text-gray-600 dark:text-gray-300">Phone: {customer.phone || "03XXXXXXXXX"}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-navy-800/60 rounded-xl border border-gray-100 dark:border-navy-800">
              <p className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Sold By (Marketplace Seller):</p>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">{seller.name || "PakTrend Verified Merchant"}</p>
              <p className="text-gray-600 dark:text-gray-300">Fulfilled via PakTrend Pakistan Logistics</p>
              <p className="text-gray-600 dark:text-gray-300">100% Authentic Guaranteed</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="border border-gray-200 dark:border-navy-700 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100 dark:bg-navy-800 text-gray-600 dark:text-gray-300 font-bold border-b border-gray-200 dark:border-navy-700">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Item Description</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3 text-right">Unit Price</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Amount (PKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                {items.length > 0 ? (
                  items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-navy-800/40">
                      <td className="p-3 text-gray-400">{idx + 1}</td>
                      <td className="p-3 font-medium text-gray-900 dark:text-white">{item.name || item.product_name}</td>
                      <td className="p-3 font-mono text-gray-500 text-[11px]">{item.sku || `SKU-${idx + 1}`}</td>
                      <td className="p-3 text-right">PKR {(item.unit_price || 0).toLocaleString()}</td>
                      <td className="p-3 text-center">{item.quantity || 1}</td>
                      <td className="p-3 text-right font-semibold">PKR {((item.unit_price || 0) * (item.quantity || 1)).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-gray-400">No items listed.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Totals Summary */}
          <div className="flex justify-end">
            <div className="w-72 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-gray-900 dark:text-white">PKR {subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount:</span>
                  <span className="font-semibold">- PKR {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Delivery Fee:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {delivery_fee === 0 ? "FREE" : `PKR ${delivery_fee.toLocaleString()}`}
                </span>
              </div>
              {tax > 0 && (
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Sales Tax (GST):</span>
                  <span className="font-semibold text-gray-900 dark:text-white">PKR {tax.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-navy-700 text-sm font-bold text-gray-900 dark:text-white">
                <span>Grand Total:</span>
                <span className="text-pakgreen-600 dark:text-emerald-400">PKR {total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Footer Notes */}
          <div className="pt-4 border-t border-gray-200 dark:border-navy-700 text-center text-[11px] text-gray-400">
            <p>Thank you for shopping on PakTrend — Pakistan's Trusted National Marketplace.</p>
            <p>For questions or disputes, visit <span className="text-pakgreen-600">paktrend.pk/disputes</span> or contact our 24/7 helpline.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
