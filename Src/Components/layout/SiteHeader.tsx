import { useEffect, useState, type FormEvent } from "react";
import { MapPin, Menu, Search, ShoppingBag, Truck, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import boutiqueMark from "../../Assets/boutique-mark.svg";
import { useCart } from "../../Context/CartContext";
import { useStorefront } from "../../Context/StorefrontContext";
import { resolveMediaUrl } from "../../Api/storefront";
import { formatKes } from "../../Utils/formatKes";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

const navLinkClass =
  "inline-flex items-center gap-[3px] text-[11px] font-semibold text-[#403a34] transition-colors hover:text-[#ab7626] max-[1020px]:text-[10px] max-[760px]:min-h-[38px] max-[760px]:border-b max-[760px]:border-[#f2eee8] max-[760px]:text-xs";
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
        <strong style={{ color: light ? "#fff" : content?.branding.primaryColor }} className="font-serif text-xl font-bold tracking-[-.04em] max-[1020px]:text-[17px] max-[760px]:text-base">
          {data?.storefront.name || "Boutique"}
        </strong>
        <small style={{ color: light ? "#aaa197" : content?.branding.primaryColor }} className="mt-1 text-[9px] tracking-[.04em] opacity-70 max-[760px]:text-[8px] max-[390px]:hidden">
          {content?.branding.tagline || "Shop Smart. Live Elegant."}
        </small>
      </span>
    </Link>
  );
}

export function SiteHeader({ onOpenCart }: { onOpenCart: () => void }) {
  const { data } = useStorefront();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const currentSearch = new URLSearchParams(location.search).get("search") ?? "";
  const [searchText, setSearchText] = useState(currentSearch);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const store = data?.storefront;
  const freeDelivery = store?.freeDeliveryFromKes;

  useEffect(() => {
    setSearchText(currentSearch);
  }, [currentSearch]);
  const mainNavClass = `flex items-center gap-[22px] whitespace-nowrap max-[1020px]:gap-[14px] max-[760px]:absolute max-[760px]:right-0 max-[760px]:top-full max-[760px]:z-10 max-[760px]:hidden max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-0 max-[760px]:border-b max-[760px]:border-line max-[760px]:bg-[#fffefa] max-[760px]:px-4 max-[760px]:pb-[14px] max-[760px]:pt-[6px] max-[760px]:shadow-[0_8px_15px_#24190c0d]${mobileMenuOpen ? " max-[760px]:!flex" : ""}`;

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setMobileMenuOpen(false);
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
      <header className="site-header [position:sticky] [top:0] [z-index:20] [border-bottom:1px_solid_#eee9e2] [background:#fffefaf2] [backdrop-filter:blur(14px)]">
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
            <Link className={navLinkClass} to="/about" onClick={() => setMobileMenuOpen(false)}>
              Our story
            </Link>
            <Link className={navLinkClass} to="/contact" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
            {!VISIT_ONLY_MODE && (
              <Link className={navLinkClass} to="/track-order" onClick={() => setMobileMenuOpen(false)}>
                Track order
              </Link>
            )}
          </nav>
          <form
            className="flex h-9 w-[min(245px,22vw)] overflow-hidden rounded-full border border-[#e8e1d9] bg-white transition-[border-color,box-shadow] focus-within:border-[#d3a85e] focus-within:shadow-[0_0_0_3px_#d3a85e26] max-[1020px]:w-[185px] max-[760px]:ml-auto max-[760px]:h-[33px] max-[760px]:w-[min(36vw,190px)] max-[390px]:w-[32vw]"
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
