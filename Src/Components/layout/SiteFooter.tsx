import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import footerBackground from "../../Assets/boutique-footer.svg";
import { useStorefront } from "../../Context/StorefrontContext";
import { resolveMediaUrl } from "../../Api/storefront";
import { BrandMark } from "./SiteHeader";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";
import { useTheme, type ThemePreference } from "../../Context/ThemeContext";

export function SiteFooter() {
  const { data } = useStorefront();
  const { preference, setPreference } = useTheme();
  const store = data?.storefront;
  const content = data?.siteContent;
  const backgroundImages = useMemo(() => {
    const footerImages = content?.images.footerImages?.filter(Boolean) ?? [];
    const configuredImages = footerImages.length
      ? footerImages
      : content?.images.footer
        ? [content.images.footer]
        : [];
    const uniqueImages = [...new Set(configuredImages.map(resolveMediaUrl))];
    return uniqueImages.length > 0 ? uniqueImages : [footerBackground];
  }, [content?.images.footer, content?.images.footerImages]);
  const backgroundImagesKey = backgroundImages.join("\n");
  const [slide, setSlide] = useState<{
    index: number;
    incomingIndex: number | null;
    transitioning: boolean;
  }>({ index: 0, incomingIndex: null, transitioning: false });
  const activeIndex = slide.index % backgroundImages.length;

  useEffect(() => {
    setSlide({ index: 0, incomingIndex: null, transitioning: false });
  }, [backgroundImagesKey]);

  useEffect(() => {
    if (backgroundImages.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let active = true;
    let transitionFrame = 0;
    let transitionEnd = 0;
    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % backgroundImages.length;
      const nextImage = new Image();
      const startTransition = () => {
        if (!active) return;
        setSlide({ index: activeIndex, incomingIndex: nextIndex, transitioning: false });
        transitionFrame = window.requestAnimationFrame(() => {
          if (active) {
            setSlide({ index: activeIndex, incomingIndex: nextIndex, transitioning: true });
          }
        });
        transitionEnd = window.setTimeout(() => {
          if (active) {
            setSlide({ index: nextIndex, incomingIndex: null, transitioning: false });
          }
        }, 2500);
      };
      nextImage.onload = startTransition;
      nextImage.onerror = startTransition;
      nextImage.src = backgroundImages[nextIndex];
    }, 6000);

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(transitionFrame);
      window.clearTimeout(transitionEnd);
    };
  }, [activeIndex, backgroundImages, backgroundImagesKey]);

  return (
    <footer className="site-footer relative isolate overflow-hidden bg-[#191714] text-[#eee8df]" id="contact">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
            slide.transitioning ? "opacity-0" : "opacity-50"
          }`}
          src={backgroundImages[activeIndex]}
          alt=""
        />
        <img
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
            slide.transitioning ? "opacity-50" : "opacity-0"
          }`}
          src={backgroundImages[slide.incomingIndex ?? activeIndex]}
          alt=""
        />
      </div>
      <div className="relative z-[1] container grid grid-cols-[1.1fr_.7fr_.9fr_1.15fr_1.4fr] gap-[30px] py-[49px] pb-[43px] max-[1020px]:gap-[22px] max-[760px]:grid-cols-2 max-[760px]:gap-x-[18px] max-[760px]:gap-y-6 max-[760px]:py-[36px] max-[760px]:pb-[30px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
        <div className="col-span-1 max-w-[240px] max-[760px]:col-span-full max-[760px]:max-w-[330px] [&_a]:text-white [&_small]:text-[#aaa197]">
          <BrandMark light />
          {!VISIT_ONLY_MODE && (
            <p className="mb-0 mt-[14px] text-[11px] leading-[1.65] text-[#aaa39a]">
              {content?.footer.aboutText || store?.description || "A considered collection for the way you live."}
            </p>
          )}
        </div>
        <div className="flex flex-col items-start gap-2 [&_h3]:mb-1 [&_h3]:mt-[2px] [&_h3]:text-xs [&_h3]:text-[#f8f4ed] [&_a]:text-[10px] [&_a]:leading-[1.45] [&_a]:text-[#bdb5ab] [&_a:hover]:text-gold-bright">
          <h3 className="font-semibold">{content?.footer.exploreTitle || "Explore"}</h3>
          <Link to="/shop">Shop all</Link>
          <Link to="/about">Our story</Link>
        </div>
        <div className="flex flex-col items-start gap-2 [&_h3]:mb-1 [&_h3]:mt-[2px] [&_h3]:text-xs [&_h3]:text-[#f8f4ed] [&_a]:text-[10px] [&_a]:leading-[1.45] [&_a]:text-[#bdb5ab] [&_a:hover]:text-gold-bright [&_span]:text-[10px] [&_span]:leading-[1.45] [&_span]:text-[#bdb5ab]">
          <h3 className="font-semibold">{content?.footer.contactTitle || "Contact"}</h3>
          {store?.phone && <a href={`tel:${store.phone}`}>{store.phone}</a>}
          {store?.email && <a href={`mailto:${store.email}`}>{store.email}</a>}
          <span>{store?.address || "Visit our boutique in town"}</span>
        </div>
        <div className="flex flex-col items-start gap-2 [&_h3]:mb-1 [&_h3]:mt-[2px] [&_h3]:text-xs [&_h3]:text-[#f8f4ed] [&_a]:text-[10px] [&_a]:leading-[1.45] [&_a]:text-[#bdb5ab] [&_a:hover]:text-gold-bright">
          <h3 className="font-semibold">{content?.footer.helpTitle || "Help & information"}</h3>
          <Link to="/contact">Contact the shop</Link>
          <Link to="/faq">Frequently asked questions</Link>
          {!VISIT_ONLY_MODE && <Link to="/track-order">Track an order</Link>}
          <Link to="/delivery-returns">{VISIT_ONLY_MODE ? "Plan your visit" : "Delivery & returns"}</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
        <div className="max-[760px]:col-span-full [&_h3]:mb-1 [&_h3]:mt-[2px] [&_h3]:text-xs [&_h3]:text-[#f8f4ed] [&_p]:mb-[10px] [&_p]:text-[10px] [&_p]:leading-[1.5] [&_p]:text-[#bdb5ab]">
          <h3 className="font-semibold">{content?.footer.connectedTitle || "Stay connected"}</h3>
          <p>{VISIT_ONLY_MODE
            ? "Questions about a piece or planning a visit? We’d love to hear from you."
            : content?.footer.connectedText || "Questions about a piece or an order? We’d love to hear from you."}</p>
          {store?.email ? (
            <a className="footer-contact-link [display:inline-flex] [align-items:center] [gap:7px] [color:var(--gold-bright)] [font-size:10px] [font-weight:700] [&:hover]:[color:#ffe0a2] [&.is-disabled]:[color:#867d72] [&.is-disabled]:[font-weight:500]" href={`mailto:${store.email}`}>
              Email the shop <ArrowRight size={14} />
            </a>
          ) : (
            <span className="footer-contact-link is-disabled [display:inline-flex] [align-items:center] [gap:7px] [color:var(--gold-bright)] [font-size:10px] [font-weight:700] [&:hover]:[color:#ffe0a2] [&.is-disabled]:[color:#867d72] [&.is-disabled]:[font-weight:500]">Contact details coming soon</span>
          )}
        </div>
      </div>
      <div className="relative z-[1] border-t border-[#39352f]">
        <div className="container flex min-h-[37px] items-center justify-between gap-5 text-[9px] text-[#a69d92] max-[760px]:min-h-[43px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:justify-center max-[760px]:gap-1 max-[760px]:py-2 max-[760px]:text-[8px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <span>© {new Date().getFullYear()} {store?.name || "Boutique"}. All rights reserved.</span>
          <div className="flex items-center gap-1" aria-label="Theme preferences">
            {([
              ["light", "Light"],
              ["system", "System"],
              ["dark", "Dark"],
              ["oled", "OLED"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`rounded-full border px-2 py-1 text-[8px] font-bold transition-colors ${
                  preference === value
                    ? "border-gold-bright text-gold-bright"
                    : "border-[#57514a] text-[#aaa197] hover:border-gold-bright hover:text-gold-bright"
                }`}
                aria-pressed={preference === value}
                onClick={() => setPreference(value as ThemePreference)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
