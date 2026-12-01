import { Navigate, Route, Routes } from "react-router-dom";
import { SiteShell } from "../Components/layout/SiteShell";
import { AboutPage } from "../Pages/AboutPage";
import { CartPage } from "../Pages/CartPage";
import { CheckoutPage } from "../Pages/CheckoutPage";
import { ContactPage } from "../Pages/ContactPage";
import { DeliveryReturnsPage } from "../Pages/DeliveryReturnsPage";
import { FaqPage } from "../Pages/FaqPage";
import { HomePage } from "../Pages/HomePage";
import { NotFoundPage } from "../Pages/NotFoundPage";
import { OrderTrackingPage } from "../Pages/OrderTrackingPage";
import { PrivacyPage } from "../Pages/PrivacyPage";
import { ProductPage } from "../Pages/ProductPage";
import { TermsPage } from "../Pages/TermsPage";
import { TrackOrderPage } from "../Pages/TrackOrderPage";
import { VISIT_ONLY_MODE } from "../Utils/storefrontMode";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<HomePage shopMode />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/delivery-returns" element={<DeliveryReturnsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cart" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : <CartPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/checkout" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : <CheckoutPage />} />
        <Route path="/track-order" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : <TrackOrderPage />} />
        <Route path="/order/:orderNumber" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : <OrderTrackingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
