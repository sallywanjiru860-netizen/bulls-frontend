import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./Context/CartContext";
import { StorefrontProvider } from "./Context/StorefrontContext";
import { ThemeProvider } from "./Context/ThemeContext";
import { AppRoutes } from "./Routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <StorefrontProvider>
            <AppRoutes />
          </StorefrontProvider>
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
