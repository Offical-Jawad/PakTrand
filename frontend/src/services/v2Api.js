import api from './api';

export const v2Api = {
  // --- Orders ---
  placeOrder: (data, idempotencyKey) => api.post('/orders', data, {
    headers: idempotencyKey ? { 'X-Idempotency-Key': idempotencyKey } : {}
  }),
  getUserOrders: () => api.get('/orders'),
  getOrderDetail: (id) => api.get(`/orders/${id}`),
  getOrderInvoice: (id) => api.get(`/orders/${id}/invoice`),
  cancelOrder: (id) => api.post(`/orders/${id}/cancel`),
  requestRefund: (id, data) => api.post(`/orders/${id}/refund`, data),
  getSellerOrders: () => api.get('/seller/orders'),
  updateSellerOrderStatus: (id, status, notes) => api.put(`/seller/orders/${id}/status`, { status, notes }),
  getAdminOrders: (params) => api.get('/admin/orders', { params }),
  getAdminOrderAnalytics: () => api.get('/admin/order-analytics'),

  // --- Payments ---
  getPaymentMethods: () => api.get('/payments/methods'),
  initiatePayment: (orderId, provider, idempotencyKey) => api.post('/payments/initiate', { order_id: orderId, provider }, {
    headers: idempotencyKey ? { 'X-Idempotency-Key': idempotencyKey } : {}
  }),
  verifyPayment: (provider, payload) => api.post('/payments/verify', { provider, payload }),

  // --- Seller Center ---
  getSellerDashboardStats: () => api.get('/seller/dashboard-stats'),
  getSellerEarnings: () => api.get('/seller/earnings'),
  getSellerPayouts: () => api.get('/seller/payouts'),
  requestPayout: (data) => api.post('/seller/payouts', data),
  getSellerInventory: () => api.get('/seller/inventory'),
  updateProductInventory: (productId, data) => api.put(`/seller/inventory/${productId}`, data),
  getCommissionConfig: () => api.get('/seller/commissions/config'),
  updateCommissionConfig: (platform_commission_pct) => api.put('/seller/commissions/config', { platform_commission_pct }),

  // --- Bookings & Calendar ---
  getAvailableSlots: (businessId, date) => api.get(`/businesses/${businessId}/available-slots`, { params: { date } }),
  bookAppointment: (data) => api.post('/bookings', data),
  getUserBookings: () => api.get('/bookings'),
  getBookingDetail: (id) => api.get(`/bookings/${id}`),
  rescheduleBooking: (id, newDate, newTimeSlot) => api.put(`/bookings/${id}/reschedule`, { new_date: newDate, new_time_slot: newTimeSlot }),
  cancelBooking: (id) => api.put(`/bookings/${id}/cancel`),
  getBusinessSchedule: (businessId) => api.get(`/business-dashboard/schedule/${businessId}`),
  updateBusinessSchedule: (businessId, data) => api.put(`/business-dashboard/schedule/${businessId}`, data),
  getCalendarBookings: (businessId, params) => api.get(`/business-dashboard/calendar-bookings/${businessId}`, { params }),
  blockCalendarSlot: (data) => api.post('/business-dashboard/block-slot', data),

  // --- Events ---
  listEvents: (params) => api.get('/events', { params }),
  getEventDetail: (slugOrId) => api.get(`/events/${slugOrId}`),
  createEvent: (data) => api.post('/events', data),

  // --- Disputes ---
  openDispute: (data) => api.post('/disputes', data),
  getUserDisputes: () => api.get('/disputes'),
  getDisputeDetail: (id) => api.get(`/disputes/${id}`),
  sellerRespondDispute: (id, response) => api.post(`/disputes/${id}/respond`, { response }),
  adminResolveDispute: (id, data) => api.put(`/admin/disputes/${id}/resolve`, data),

  // --- Team & Business Claim ---
  getTeamMembers: (businessId) => api.get(`/business-dashboard/team/${businessId}`),
  inviteTeamMember: (data) => api.post('/business-dashboard/team', data),
  removeTeamMember: (memberId) => api.delete(`/business-dashboard/team/${memberId}`),
  submitClaim: (businessId, data) => api.post(`/businesses/${businessId}/claim`, data),
  listClaims: () => api.get('/admin/claims'),
  reviewClaim: (claimId, data) => api.put(`/admin/claims/${claimId}/review`, data),

  // --- AI V2 ---
  generateListingContent: (data) => api.post('/ai/generate-listing', data),
  askBusinessAssistant: (businessId, query) => api.post('/ai/business-assistant', { business_id: businessId, query }),
  getRecommendations: (params) => api.get('/ai/recommendations', { params }),
  checkFraud: (text, entity_name) => api.post('/ai/fraud-check', { text, entity_name }),

  // --- Growth, SEO, City Hub, Revenue, Health, Audit ---
  getBusinessGrowthMetrics: (businessId) => api.get(`/business-dashboard/growth/${businessId}`),
  getProgrammaticSeoPage: (typeSlug, citySlug) => api.get(`/seo/category-city/${typeSlug}/${citySlug}`),
  getCityHub: (slug) => api.get(`/city-hub/${slug}`),
  getAdminRevenue: (period) => api.get('/admin/revenue', { params: { period } }),
  getSystemHealth: () => api.get('/admin/system-health'),
  getAuditLogs: (params) => api.get('/admin/audit-logs', { params }),

  // --- Security & Privacy ---
  getSessions: () => api.get('/security/sessions'),
  revokeSession: (sessionId) => api.post('/security/sessions/logout', { session_id: sessionId }),
  logoutAllSessions: () => api.post('/security/sessions/logout-all'),
  get2FAStatus: () => api.get('/security/2fa/status'),
  toggle2FA: (enable, method) => api.post('/security/2fa/toggle', { enable, method }),
  getPrivacySettings: () => api.get('/settings/privacy'),
  exportUserData: () => api.post('/settings/privacy/export-data'),
  deleteAccount: (reason) => api.post('/settings/privacy/delete-account', { reason })
};

export default v2Api;
