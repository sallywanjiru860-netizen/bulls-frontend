import { useEffect, useState, type CSSProperties } from "react";
import { Outlet } from "react-router-dom";
import { resolveMediaUrl } from "../../Api/storefront";
import { useStorefront } from "../../Context/StorefrontContext";
import boutiqueMark from "../../Assets/boutique-mark.svg";
import { CartDrawer } from "./CartDrawer";
import { FloatingContactButton } from "./FloatingContactButton";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

export function SiteShell() {
  const [cartOpen, setCartOpen] = useState(false);
  const { data } = useStorefront();
  const siteContent = data?.siteContent;
  const whatsapp = data?.storefront.whatsapp.replace(/\D/g, "") ?? "";
  const themeStyle = {
    "--brand-primary": siteContent?.branding.primaryColor || "#211d19",
    "--brand-accent": siteContent?.branding.accentColor || "#f0b64d",
    "--color-ink": "var(--brand-primary)",
    "--color-gold": "var(--brand-accent)",
    "--color-gold-bright": "var(--brand-accent)",
    "--ink": "var(--brand-primary)",
    "--gold": "var(--brand-accent)",
    "--gold-bright": "var(--brand-accent)",
  } as CSSProperties;

  useEffect(() => {
    const name = data?.storefront.name;
    if (!name) return;
    document.title = `${name} — ${siteContent?.branding.tagline || "Shop Smart. Live Elegant."}`;
    let icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.append(icon);
    }
    icon.href = siteContent?.branding.logoUrl
      ? resolveMediaUrl(siteContent.branding.logoUrl)
      : boutiqueMark;
  }, [data, siteContent]);
  const supportHref = /^254[17]\d{8}$/.test(whatsapp)
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I have a question about the shop.")}`
    : data?.storefront.phone
      ? `tel:${data.storefront.phone}`
      : null;

  return (
    <div className="app-frame [min-height:100vh] [overflow:clip]" style={themeStyle}>
      <SiteHeader onOpenCart={() => setCartOpen(true)} />
      <main><Outlet /></main>
      <SiteFooter />
      {!VISIT_ONLY_MODE && <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />}
      <FloatingContactButton href={supportHref} />
    </div>
  );
}
