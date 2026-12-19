import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Laptop, MapPin, Menu, Monitor, Moon, Search, ShoppingBag, Sun, Truck, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import boutiqueMark from "../../Assets/boutique-mark.svg";
import { useCart } from "../../Context/CartContext";
import { useStorefront } from "../../Context/StorefrontContext";
import { resolveMediaUrl } from "../../Api/storefront";
import { formatKes } from "../../Utils/formatKes";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";
import { useTheme, type ThemePreference } from "../../Context/ThemeContext";

const navLinkClass =
  "main-nav-link inline-flex items-center gap-[3px] text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[#ab7626] max-[1020px]:text-[10px] max-[760px]:min-h-[44px] max-[760px]:border-b max-[760px]:border-[var(--border)] max-[760px]:text-xs";
const activeNavLinkClass = `${navLinkClass} [&.active]:text-[#ab7626]`;

export function BrandMark({ light = false }: { light?: boolean }) {
  const { data } = useStorefront();
  const content = data?.siteContent;

  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-[9px] text-ink" aria-label="Go to home">
      <img
        className="h-14 w-14 rounded-xl object-contain max-[1020px]:h-12 max-[1020px]:w-12 max-[760px]:h-10 max-[760px]:w-10"
        src={content?.branding.logoUrl ? resolveMediaUrl(content.branding.logoUrl) : boutiqueMark}
        alt={content?.branding.logoUrl ? `${data?.storefront.name || "Boutique"} logo` : ""}
        aria-hidden={!content?.branding.logoUrl}
        onError={(event) => {
          event.currentTarget.src = boutiqueMark;
          event.currentTarget.alt = "";
          event.currentTarget.setAttribute("aria-hidden", "true");
        }}
      />
      <span className="flex flex-col leading-[1.1]">
        <strong
          style={light ? { color: "#fff" } : content?.branding.primaryColor ? { color: content.branding.primaryColor } : undefined}
          className="brand-name font-serif text-xl font-bold tracking-[-.04em] max-[1020px]:text-[17px] max-[760px]:text-base"
        >
          {data?.storefront.name || "Boutique"}
        </strong>
        <small
          style={light ? { color: "#aaa197" } : content?.branding.primaryColor ? { color: content.branding.primaryColor } : undefined}
          className="brand-tagline mt-1 text-[9px] tracking-[.04em] opacity-70 max-[760px]:text-[8px] max-[390px]:hidden"
        >
          {content?.branding.tagline || "Shop Smart. Live Elegant."}
        </small>
      </span>
    </Link>
  );
}

export function SiteHeader({ onOpenCart }: { onOpenCart: () => void }) {
  const { data } = useStorefront();
  const { preference, resolvedTheme, setPreference } = useTheme();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const currentSearch = new URLSearchParams(location.search).get("search") ?? "";
  const [searchText, setSearchText] = useState(currentSearch);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const store = data?.storefront;
  const freeDelivery = store?.freeDeliveryFromKes;

  useEffect(() => {
    setSearchText(currentSearch);
  }, [currentSearch]);
  useEffect(() => {
    if (!themeMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setThemeMenuOpen(false);
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!themeMenuRef.current?.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, [themeMenuOpen]);
  const mainNavClass = `flex items-center gap-[22px] whitespace-nowrap max-[1020px]:gap-[14px] max-[760px]:absolute max-[760px]:right-0 max-[760px]:top-full max-[760px]:z-10 max-[760px]:hidden max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-0 max-[760px]:border-b max-[760px]:border-line max-[760px]:bg-[var(--surface-raised)] max-[760px]:px-4 max-[760px]:pb-[14px] max-[760px]:pt-[6px] max-[760px]:shadow-[0_8px_15px_rgba(var(--shadow),.18)]${mobileMenuOpen ? " max-[760px]:!flex" : ""}`;

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setMobileMenuOpen(false);
  }

  const themeOptions: Array<{
    value: ThemePreference;
    label: string;
    description: string;
    icon: typeof Sun;
  }> = [
    { value: "light", label: "Light", description: "Always bright", icon: Sun },
    { value: "system", label: "System", description: resolvedTheme === "light" ? "Device · light" : "Device · dark", icon: Laptop },
    { value: "dark", label: "Dark", description: "Low light", icon: Moon },
    { value: "oled", label: "OLED", description: "Pure black", icon: Monitor },
  ];

  function chooseTheme(value: ThemePreference) {
    setPreference(value);
    setThemeMenuOpen(false);
  }

  return (
    <>
      <div className="min-h-[29px] bg-[#171512] text-[10px] text-[#f6f1e8]">
        <div className="container flex min-h-[29px] items-center justify-between gap-5 max-[760px]:justify-center [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <span className="flex items-center gap-[7px] max-[760px]:hidden">
            <MapPin className="text-gold-bright" size={12} /> {store?.address || "Your local boutique"}
          </span>
          <span className="mx-auto flex items-center gap-[10px] max-[760px]:hidden [&_a]:opacity-[.85]">
            {store?.phone && <a href={`tel:${store.phone}`}>{store.phone}</a>}
            {store?.email && <a href={`mailto:${store.email}`}>{store.email}</a>}
          </span>
          <span className="flex items-center gap-[7px] text-center font-semibold">
            {VISIT_ONLY_MODE ? (
              <>
                <MapPin className="text-gold-bright" size={13} />
                Visit our shop to view and buy in person
              </>
            ) : (
              <>
                <Truck className="text-gold-bright" size={13} />
                {freeDelivery != null
                  ? `Free delivery on orders above ${formatKes(freeDelivery)}`
                  : store?.announcement || "Thoughtful style, delivered with care"}
              </>
            )}
          </span>
        </div>
      </div>
      <header className="site-header [position:sticky] [top:0] [z-index:20] [border-bottom:1px_solid_var(--border)] [backdrop-filter:blur(14px)]">
        <div className="container flex min-h-[73px] items-center justify-between gap-[25px] max-[1020px]:gap-4 max-[760px]:min-h-[66px] max-[760px]:gap-[9px] max-[390px]:gap-[5px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <button
            type="button"
            className="hidden h-[38px] w-[38px] place-items-center rounded-full border-0 bg-transparent text-ink hover:bg-paper max-[760px]:inline-grid max-[760px]:h-[35px] max-[760px]:w-[31px]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <BrandMark />
          <nav className={mainNavClass} aria-label="Main menu">
            <NavLink className={activeNavLinkClass} to="/" end onClick={() => setMobileMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink className={activeNavLinkClass} to="/shop" onClick={() => setMobileMenuOpen(false)}>
              Shop
            </NavLink>
            <NavLink className={activeNavLinkClass} to="/about" onClick={() => setMobileMenuOpen(false)}>
              Our story
            </NavLink>
            <NavLink className={activeNavLinkClass} to="/contact" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </NavLink>
            {!VISIT_ONLY_MODE && (
              <NavLink className={activeNavLinkClass} to="/track-order" onClick={() => setMobileMenuOpen(false)}>
                Track order
              </NavLink>
            )}
          </nav>
          <form
            className="header-search flex h-10 w-[min(245px,22vw)] overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-raised)] transition-[border-color,box-shadow] focus-within:border-[#d3a85e] focus-within:shadow-[0_0_0_3px_#d3a85e26] max-[1020px]:w-[185px] max-[760px]:ml-auto max-[760px]:h-[35px] max-[760px]:w-[min(36vw,190px)] max-[390px]:w-[32vw]"
            onSubmit={submitSearch}
            role="search"
          >
            <input
              className="min-w-0 flex-1 border-0 bg-transparent px-[13px] text-[11px] text-ink outline-none placeholder:text-[#aaa39c] max-[760px]:px-[10px] max-[760px]:text-[10px]"
              aria-label="Search products"
              placeholder="Search products..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
            <button className="grid w-[39px] place-items-center border-0 bg-gold-bright text-ink max-[760px]:w-[33px]" type="submit" aria-label="Search">
              <Search size={17} />
            </button>
          </form>
          <div className="relative shrink-0" ref={themeMenuRef}>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--text-secondary)] transition-[transform,border-color,background,color] hover:-translate-y-px hover:border-[#d3a85e] hover:text-[#a77728]"
              aria-label={`Theme: ${preference}. Current theme: ${resolvedTheme}`}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              onClick={() => setThemeMenuOpen((open) => !open)}
            >
              {preference === "oled" ? <Monitor size={16} /> : preference === "dark" ? <Moon size={16} /> : preference === "light" ? <Sun size={16} /> : resolvedTheme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            {themeMenuOpen && (
              <div
                className="theme-menu absolute right-0 top-[calc(100%+10px)] z-30 w-[210px] rounded-2xl border p-2"
                role="menu"
                aria-label="Choose theme"
              >
                <div className="px-2 pb-2 pt-1 text-[9px] font-bold uppercase tracking-[.16em] text-[var(--text-secondary)]">
                  Appearance
                </div>
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  const selected = preference === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="menuitem"
                      aria-pressed={selected}
                      className="theme-option flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors"
                      onClick={() => chooseTheme(option.value)}
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)]">
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[11px]">{option.label}</strong>
                        <small className="block text-[9px] opacity-75">{option.description}</small>
                      </span>
                      {selected && <Check size={14} className="text-gold" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {!VISIT_ONLY_MODE && (
            <div className="flex items-center gap-[13px] max-[760px]:gap-[3px]">
              <button
                type="button"
                className="relative inline-flex h-10 min-w-[72px] items-center justify-center gap-[7px] rounded-full border border-[#e8e1d9] bg-white px-3 text-[#322e29] transition-all hover:-translate-y-px hover:border-[#d3a85e] hover:bg-[#fffaf0] hover:text-[#a77728] hover:shadow-[0_4px_12px_#3a28130d] focus-visible:outline-2 focus-visible:outline-[#b27b27] focus-visible:outline-offset-[3px] max-[760px]:h-[34px] max-[760px]:min-w-[34px] max-[760px]:px-0"
                aria-label={`Shopping bag, ${itemCount} items`}
                onClick={onOpenCart}
              >
                <ShoppingBag className="text-[#a77728]" size={19} strokeWidth={1.8} />
                <span className="text-[11px] font-bold max-[760px]:hidden">Bag</span>
                {itemCount > 0 && <span className="cart-count [position:absolute] [top:-4px] [right:-3px] [display:grid] [min-width:18px] [height:18px] [place-items:center] [border:2px_solid_#fffefa] [border-radius:99px] [padding-inline:4px] [color:white] [background:#a04b35] [font-size:9px] [font-weight:700]" aria-hidden="true">{itemCount}</span>}
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
