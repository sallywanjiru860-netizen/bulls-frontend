import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./Context/CartContext";
import { StorefrontProvider } from "./Context/StorefrontContext";
import { AppRoutes } from "./Routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <StorefrontProvider>
          <AppRoutes />
        </StorefrontProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
