import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import CategoryPage from './pages/CategoryPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import WishlistPage from './pages/WishlistPage'
import NewArrivalsPage from './pages/NewArrivalsPage'
import BrandsPage from './pages/BrandsPage'
import ProfilePage from './pages/ProfilePage'
import LegalPage from './pages/LegalPage'
import PaymentMethodsPage from './pages/PaymentMethodsPage'
import TransactionHistoryPage from './pages/TransactionHistoryPage'
import OrdersPage from './pages/OrdersPage'
import OrdersListPage from './pages/OrdersListPage'
import ReturnServicePage from './pages/ReturnServicePage'
import ReturnRequestPage from './pages/ReturnRequestPage'
import ReturnPackagePage from './pages/ReturnPackagePage'
import ReturnPhotosPage from './pages/ReturnPhotosPage'
import ReturnDetailsPage from './pages/ReturnDetailsPage'
import CreateAccountPage from './pages/CreateAccountPage'
import CheckEmailPage from './pages/CheckEmailPage'
import EmailVerifyPage from './pages/EmailVerifyPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import LoginPage from './pages/LoginPage'
import PasswordResetSuccessPage from './pages/PasswordResetSuccessPage'
import SetNewPasswordPage from './pages/SetNewPasswordPage'
import SetupProfilePage from './pages/SetupProfilePage'
import SuccessPage from './pages/SuccessPage'
import VerificationPage from './pages/VerificationPage'

export default function App() {
  return (
    <CartProvider>
    <WishlistProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/category" element={<CategoryPage />} />
        <Route path="/category/:style" element={<CategoryPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/new-arrivals" element={<NewArrivalsPage />} />
        <Route path="/brands" element={<BrandsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/orders" element={<OrdersListPage />} />
        <Route path="/profile/orders/:orderId" element={<OrdersPage />} />
        <Route path="/profile/orders/:orderId/return" element={<ReturnServicePage />} />
        <Route path="/profile/orders/:orderId/return/request" element={<ReturnRequestPage />} />
        <Route path="/profile/orders/:orderId/return/package" element={<ReturnPackagePage />} />
        <Route path="/profile/orders/:orderId/return/photos" element={<ReturnPhotosPage />} />
        <Route path="/profile/orders/:orderId/return/details" element={<ReturnDetailsPage />} />
        <Route path="/profile/payment-methods" element={<PaymentMethodsPage />} />
        <Route path="/profile/payment-methods/transactions" element={<TransactionHistoryPage />} />
        <Route path="/terms" element={<LegalPage page="terms" />} />
        <Route path="/terms-and-conditions" element={<LegalPage page="terms" />} />
        <Route path="/privacy" element={<LegalPage page="privacy" />} />
        <Route path="/privacy-policy" element={<LegalPage page="privacy" />} />
        <Route path="/faqs" element={<LegalPage page="faqs" />} />
        <Route path="/return-policy" element={<LegalPage page="returns" />} />
        <Route path="/product" element={<ProductDetailPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<CreateAccountPage />} />
        <Route path="/create-account" element={<CreateAccountPage />} />
        <Route path="/verify-email" element={<EmailVerifyPage />} />
        <Route path="/email-verify" element={<EmailVerifyPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route path="/setup-profile" element={<SetupProfilePage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/account-created" element={<SuccessPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/forgot-password/check-email" element={<CheckEmailPage />} />
        <Route path="/check-email" element={<CheckEmailPage />} />
        <Route path="/forgot-password/set-password" element={<SetNewPasswordPage />} />
        <Route path="/reset-password" element={<SetNewPasswordPage />} />
        <Route path="/forgot-password/success" element={<PasswordResetSuccessPage />} />
        <Route path="/password-reset-success" element={<PasswordResetSuccessPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </WishlistProvider>
    </CartProvider>
  )
}