import { lazy, Suspense, type ComponentType } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SiteShell } from "../Components/layout/SiteShell";
import { HomePage } from "../Pages/HomePage";
import { VISIT_ONLY_MODE } from "../Utils/storefrontMode";

const AboutPage = lazy(() =>
  import("../Pages/AboutPage").then((module) => ({ default: module.AboutPage })),
);
const CartPage = lazy(() =>
  import("../Pages/CartPage").then((module) => ({ default: module.CartPage })),
);
const CheckoutPage = lazy(() =>
  import("../Pages/CheckoutPage").then((module) => ({ default: module.CheckoutPage })),
);
const ContactPage = lazy(() =>
  import("../Pages/ContactPage").then((module) => ({ default: module.ContactPage })),
);
const DeliveryReturnsPage = lazy(() =>
  import("../Pages/DeliveryReturnsPage").then((module) => ({ default: module.DeliveryReturnsPage })),
);
const FaqPage = lazy(() =>
  import("../Pages/FaqPage").then((module) => ({ default: module.FaqPage })),
);
const NotFoundPage = lazy(() =>
  import("../Pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage })),
);
const OrderTrackingPage = lazy(() =>
  import("../Pages/OrderTrackingPage").then((module) => ({ default: module.OrderTrackingPage })),
);
const PrivacyPage = lazy(() =>
  import("../Pages/PrivacyPage").then((module) => ({ default: module.PrivacyPage })),
);
const ProductPage = lazy(() =>
  import("../Pages/ProductPage").then((module) => ({ default: module.ProductPage })),
);
const TermsPage = lazy(() =>
  import("../Pages/TermsPage").then((module) => ({ default: module.TermsPage })),
);
const TrackOrderPage = lazy(() =>
  import("../Pages/TrackOrderPage").then((module) => ({ default: module.TrackOrderPage })),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<HomePage shopMode />} />
        <Route path="/about" element={suspendedPage(AboutPage)} />
        <Route path="/contact" element={suspendedPage(ContactPage)} />
        <Route path="/faq" element={suspendedPage(FaqPage)} />
        <Route path="/delivery-returns" element={suspendedPage(DeliveryReturnsPage)} />
        <Route path="/privacy" element={suspendedPage(PrivacyPage)} />
        <Route path="/terms" element={suspendedPage(TermsPage)} />
        <Route path="/cart" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : suspendedPage(CartPage)} />
        <Route path="/products/:slug" element={suspendedPage(ProductPage)} />
        <Route path="/checkout" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : suspendedPage(CheckoutPage)} />
        <Route path="/track-order" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : suspendedPage(TrackOrderPage)} />
        <Route path="/order/:orderNumber" element={VISIT_ONLY_MODE ? <Navigate to="/shop" replace /> : suspendedPage(OrderTrackingPage)} />
        <Route path="*" element={suspendedPage(NotFoundPage)} />
      </Route>
    </Routes>
  );
}

function suspendedPage(Page: ComponentType) {
  return (
    <Suspense fallback={<div className="container py-10 text-center" role="status">Loading page...</div>}>
      <Page />
    </Suspense>
  );
}
