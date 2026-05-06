import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryRow from './components/CategoryRow'
import FeaturedProducts from './components/FeaturedProducts'
import SuggestedProducts from './components/SuggestedProducts'
import ActiveOrderTracker from './components/ActiveOrderTracker'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import CategoryPage from './pages/CategoryPage'
import ShopPage from './pages/ShopPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ProfilePage from './pages/ProfilePage'
import MyOrdersPage from './pages/MyOrdersPage'
import OrderDetailPage from './pages/OrderDetailPage'
import AddressPage from './pages/AddressPage'
import SavedCardsPage from './pages/SavedCardsPage'
import LanguagePage from './pages/LanguagePage'
import NotificationSettingsPage from './pages/NotificationSettingsPage'
import TermsPage from './pages/TermsPage'
import AboutUsPage from './pages/AboutUsPage'
import ContactUsPage from './pages/ContactUsPage'
import HelpCenterPage from './pages/HelpCenterPage'
import AdminDashboard from './pages/AdminDashboard'
import ManageProducts from './pages/ManageProducts'
import ProductForm from './pages/ProductForm'
import ManageUsers from './pages/ManageUsers'
import { CartProvider } from './context/CartContext'

// We group all your homepage components into one mini-component
const HomePage = () => (
  <>
    <Hero />
    <CategoryRow />
    <FeaturedProducts />
    <SuggestedProducts />
    <ActiveOrderTracker />
    {/* Spacer to prevent content from being hidden by the sticky ActiveOrderTracker */}
    <div className="h-28" />
  </>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 pb-16">
          <Navbar />
          <main>
            <Routes>
              {/* Traffic Cop Rules */}
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/orders" element={<MyOrdersPage />} />
              <Route path="/orders/:id" element={<OrderDetailPage />} />
              {/* New Profile Setting Routes */}
              <Route path="/profile/addresses" element={<AddressPage />} />
              <Route path="/profile/cards" element={<SavedCardsPage />} />
              <Route path="/profile/language" element={<LanguagePage />} />
              <Route path="/profile/notifications" element={<NotificationSettingsPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/contact" element={<ContactUsPage />} />
              <Route path="/help" element={<HelpCenterPage />} />
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<ManageProducts />} />
              <Route path="/admin/products/new" element={<ProductForm />} />
              <Route path="/admin/products/edit/:id" element={<ProductForm />} />
              <Route path="/admin/users" element={<ManageUsers />} />
            </Routes>
          </main>
          <Footer />
          <ChatBot />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
