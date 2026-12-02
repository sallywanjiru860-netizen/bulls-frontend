import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getStorefront } from "../Api/storefront";
import { API_BASE_URL } from "../Config/api";
import type { StorefrontResponse } from "../Types/Types";

interface StorefrontContextValue {
  data: StorefrontResponse | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);
const storefrontCacheKey = `boutique-storefront-v1:${API_BASE_URL}`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStorefrontResponse(value: unknown): value is StorefrontResponse {
  if (
    !isRecord(value) ||
    !isRecord(value.storefront) ||
    !isRecord(value.siteContent) ||
    !isRecord(value.paymentOptions)
  ) {
    return false;
  }

  const { branding, images, home, footer, pages } = value.siteContent;
  return (
    typeof value.storefront.name === "string" &&
    isRecord(branding) &&
    typeof branding.logoUrl === "string" &&
    isRecord(images) &&
    isRecord(home) &&
    isRecord(footer) &&
    isRecord(pages) &&
    typeof value.paymentOptions.mpesa === "boolean" &&
    typeof value.paymentOptions.payOnDelivery === "boolean"
  );
}

function readCachedStorefront(): StorefrontResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const cachedValue = window.localStorage.getItem(storefrontCacheKey);
    if (!cachedValue) return null;
    const parsed: unknown = JSON.parse(cachedValue);
    if (isStorefrontResponse(parsed)) return parsed;
    window.localStorage.removeItem(storefrontCacheKey);
  } catch (cacheError) {
    console.warn("Could not read cached storefront data.", cacheError);
  }
  return null;
}

function cacheStorefront(response: StorefrontResponse): void {
  try {
    window.localStorage.setItem(storefrontCacheKey, JSON.stringify(response));
  } catch (cacheError) {
    console.warn("Could not cache storefront data.", cacheError);
  }
}

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StorefrontResponse | null>(readCachedStorefront);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getStorefront()
      .then((response) => {
        if (!active) return;
        setData(response);
        cacheStorefront(response);
        setError(null);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setError(
          requestError instanceof Error ? requestError.message : "Could not load shop details.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const value = useMemo(
    () => ({ data, loading, error, refresh: () => setReloadKey((key) => key + 1) }),
    [data, error, loading],
  );
  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontContextValue {
  const context = useContext(StorefrontContext);
  if (!context) throw new Error("useStorefront must be used within StorefrontProvider.");
  return context;
}
