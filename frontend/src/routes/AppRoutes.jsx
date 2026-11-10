import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import { MainLayout } from '../layouts/MainLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { AdminLayout } from '../layouts/AdminLayout';

// Existing Pages
import { Home } from '../pages/Home';
import { Businesses } from '../pages/Businesses';
import { BusinessDetail } from '../pages/BusinessDetail';
import { AddBusiness } from '../pages/AddBusiness';
import { Products } from '../pages/Products';
import { ProductDetail } from '../pages/ProductDetail';
import { Cart } from '../pages/Cart';
import { Checkout } from '../pages/Checkout';
import { Services } from '../pages/Services';
import { Restaurants } from '../pages/Restaurants';
import { RestaurantDetail } from '../pages/RestaurantDetail';
import { Jobs } from '../pages/Jobs';
import { JobDetail } from '../pages/JobDetail';
import { Property } from '../pages/Property';
import { PropertyDetail } from '../pages/PropertyDetail';
import { Vehicles } from '../pages/Vehicles';
import { VehicleDetail } from '../pages/VehicleDetail';
import { Deals } from '../pages/Deals';
import { UniversalSearch } from '../pages/UniversalSearch';
import { Favorites } from '../pages/Favorites';
import { Notifications } from '../pages/Notifications';
import { Messages } from '../pages/Messages';
import { Subscriptions } from '../pages/Subscriptions';
import { Settings } from '../pages/Settings';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { ForgotPassword } from '../pages/ForgotPassword';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { FAQ } from '../pages/FAQ';
import { TermsPrivacy } from '../pages/TermsPrivacy';
import { NotFound404 } from '../pages/NotFound404';
import AllPakistan from '../pages/AllPakistan';
import CityDetail from '../pages/CityDetail';
import AboutOwner from '../pages/AboutOwner';
import OwnerDashboard from '../dashboards/OwnerDashboard';
import { Careers } from '../pages/Careers';
import { Cookies } from '../pages/Cookies';
import MapPage from '../pages/MapPage';
import Compare from '../pages/Compare';

// Dashboards
import { UserDashboard } from '../dashboards/UserDashboard';
import { BusinessDashboard } from '../dashboards/BusinessDashboard';
import { AdminDashboard } from '../admin/AdminDashboard';

// PAKTREND V2 Production Pages
import Orders from '../pages/Orders';
import OrderDetail from '../pages/OrderDetail';
import SellerOrders from '../pages/SellerOrders';
import AdminOrders from '../admin/AdminOrders';
import SellerCenter from '../pages/SellerCenter';
import SellerEarnings from '../pages/SellerEarnings';
import SellerPayouts from '../pages/SellerPayouts';
import Bookings from '../pages/Bookings';
import BookAppointment from '../pages/BookAppointment';
import BusinessCalendar from '../dashboards/BusinessCalendar';
import BusinessGrowth from '../dashboards/BusinessGrowth';
import Events from '../pages/Events';
import EventDetail from '../pages/EventDetail';
import Disputes from '../pages/Disputes';
import AdminDisputes from '../admin/AdminDisputes';
import PrivacyCenter from '../pages/PrivacyCenter';
import SecuritySettings from '../pages/SecuritySettings';
import ProgrammaticSEOPage from '../pages/ProgrammaticSEOPage';
import AdminAuditLogs from '../admin/AdminAuditLogs';
import AdminSystemHealth from '../admin/AdminSystemHealth';
import AdminRevenue from '../admin/AdminRevenue';
import ProvincePage from '../pages/ProvincePage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages wrapped in MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/businesses" element={<Businesses />} />
        <Route path="/business/:id" element={<BusinessDetail />} />
        <Route path="/add-business" element={<AddBusiness />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/services" element={<Services />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/food" element={<Restaurants />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/property" element={<Property />} />
        <Route path="/property/:id" element={<PropertyDetail />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/vehicle/:id" element={<VehicleDetail />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/pakistan" element={<AllPakistan />} />
        <Route path="/cities" element={<AllPakistan />} />
        <Route path="/city/:slug" element={<CityDetail />} />
        <Route path="/province/:slug" element={<ProvincePage />} />
        <Route path="/punjab" element={<ProvincePage />} />
        <Route path="/sindh" element={<ProvincePage />} />
        <Route path="/kpk" element={<ProvincePage />} />
        <Route path="/balochistan" element={<ProvincePage />} />
        <Route path="/ajk" element={<ProvincePage />} />
        <Route path="/gb" element={<ProvincePage />} />
        <Route path="/about-owner" element={<AboutOwner />} />
        <Route path="/owner/dashboard" element={<OwnerDashboard />} />
        <Route path="/search" element={<UniversalSearch />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/pricing" element={<Subscriptions />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/privacy" element={<PrivacyCenter />} />
        <Route path="/settings/security" element={<SecuritySettings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<TermsPrivacy />} />
        <Route path="/terms" element={<TermsPrivacy />} />
        <Route path="/cookies" element={<Cookies />} />

        {/* V2 Order Lifecycle & Invoices */}
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:id" element={<OrderDetail />} />

        {/* V2 Seller Center & Financial Payouts */}
        <Route path="/seller/dashboard" element={<SellerCenter />} />
        <Route path="/seller/orders" element={<SellerOrders />} />
        <Route path="/seller/earnings" element={<SellerEarnings />} />
        <Route path="/seller/payouts" element={<SellerPayouts />} />

        {/* V2 Universal Booking & Appointment */}
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/business/:slug/book" element={<BookAppointment />} />
        <Route path="/service/:slug/book" element={<BookAppointment />} />

        {/* V2 Events & Expos */}
        <Route path="/events" element={<Events />} />
        <Route path="/event/:slug" element={<EventDetail />} />

        {/* V2 Disputes & Resolution */}
        <Route path="/disputes" element={<Disputes />} />

        {/* V2 Programmatic SEO Pages */}
        <Route path="/businesses/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/restaurants/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/services/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/jobs/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/property/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/cars/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/deals/:city" element={<ProgrammaticSEOPage />} />
        <Route path="/:city/:category" element={<ProgrammaticSEOPage />} />
      </Route>

      {/* User Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout type="user" />}>
        <Route index element={<UserDashboard />} />
        <Route path="profile" element={<Settings />} />
        <Route path="reviews" element={<UserDashboard />} />
        <Route path="applications" element={<UserDashboard />} />
      </Route>

      {/* Business Owner Dashboard */}
      <Route path="/business-dashboard" element={<DashboardLayout type="business" />}>
        <Route index element={<BusinessDashboard />} />
        <Route path="listings" element={<BusinessDashboard />} />
        <Route path="leads" element={<BusinessDashboard />} />
        <Route path="reviews" element={<BusinessDashboard />} />
        <Route path="ads" element={<BusinessDashboard />} />
        <Route path="calendar" element={<BusinessCalendar />} />
        <Route path="growth" element={<BusinessGrowth />} />
      </Route>

      {/* Admin Console */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="verifications" element={<AdminDashboard />} />
        <Route path="users" element={<AdminDashboard />} />
        <Route path="businesses" element={<AdminDashboard />} />
        <Route path="products" element={<AdminDashboard />} />
        <Route path="services" element={<AdminDashboard />} />
        <Route path="restaurants" element={<AdminDashboard />} />
        <Route path="jobs" element={<AdminDashboard />} />
        <Route path="properties" element={<AdminDashboard />} />
        <Route path="vehicles" element={<AdminDashboard />} />
        <Route path="deals" element={<AdminDashboard />} />
        <Route path="ads" element={<AdminDashboard />} />
        <Route path="payments" element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="disputes" element={<AdminDisputes />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
        <Route path="system-health" element={<AdminSystemHealth />} />
        <Route path="revenue" element={<AdminRevenue />} />
        <Route path="settings" element={<AdminDashboard />} />
      </Route>

      {/* Catch-all 404 */}
      <Route path="*" element={<NotFound404 />} />
    </Routes>
  );
};
