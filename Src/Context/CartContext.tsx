import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "../Types/Types";
import { getProductId } from "../Types/Types";

const CART_STORAGE_KEY = "boutique.cart";

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotalKes: number;
  addToCart: (product: Product, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function isStoredLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as { product?: unknown; quantity?: unknown };
  if (!line.product || typeof line.product !== "object") return false;
  const product = line.product as Partial<Product>;
  return (
    typeof product.name === "string" &&
    typeof product.slug === "string" &&
    typeof product.priceKes === "number" &&
    typeof product.stockQuantity === "number" &&
    typeof line.quantity === "number" &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0
  );
}

function readCart(): CartLine[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter(isStoredLine) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    const id = getProductId(product);
    const maxQuantity = Math.min(product.stockQuantity, 99);
    if (!id || maxQuantity < 1) return;
    setLines((current) => {
      const existing = current.find((line) => getProductId(line.product) === id);
      if (!existing) {
        return [...current, { product, quantity: Math.min(Math.max(1, quantity), maxQuantity) }];
      }
      return current.map((line) =>
        getProductId(line.product) === id
          ? {
              ...line,
              product,
              quantity: Math.min(line.quantity + quantity, maxQuantity),
            }
          : line,
      );
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((current) =>
      current
        .map((line) =>
          getProductId(line.product) === productId
            ? {
                ...line,
                quantity: Math.min(Math.max(1, quantity), line.product.stockQuantity, 99),
              }
            : line,
        )
        .filter((line) => line.product.stockQuantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setLines((current) =>
      current.filter((line) => getProductId(line.product) !== productId),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const value = useMemo(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotalKes: lines.reduce((sum, line) => sum + line.product.priceKes * line.quantity, 0),
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
    }),
    [addToCart, clearCart, lines, removeFromCart, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider.");
  return context;
}
