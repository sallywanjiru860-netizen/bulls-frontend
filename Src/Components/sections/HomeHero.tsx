import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import boutiqueHeroBackground from "../../Assets/boutique-hero-background.svg";
import { useStorefront } from "../../Context/StorefrontContext";
import type { Product } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

export function HomeHero({ featuredProduct }: { featuredProduct?: Product }) {
  const { data } = useStorefront();
  const store = data?.storefront;
  const content = data?.siteContent.home;
  const branding = data?.siteContent.branding;
  const backgroundImages = useMemo(() => {
    const customHeroImages = data?.siteContent.images.heroImages?.filter(Boolean) ?? [];
    return customHeroImages.length > 0
      ? customHeroImages.map(resolveMediaUrl)
      : data?.siteContent.images.hero
        ? [resolveMediaUrl(data.siteContent.images.hero)]
        : featuredProduct?.images?.[0]
          ? [resolveMediaUrl(featuredProduct.images[0])]
          : [boutiqueHeroBackground];
  }, [data?.siteContent.images.hero, data?.siteContent.images.heroImages, featuredProduct?.images]);
  const backgroundImagesKey = backgroundImages.join("\n");
  const [slide, setSlide] = useState<{
    index: number;
    incomingIndex: number | null;
    transitioning: boolean;
  }>({
    index: 0,
    incomingIndex: null,
    transitioning: false,
  });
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
          if (!active) return;
          setSlide({ index: activeIndex, incomingIndex: nextIndex, transitioning: true });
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
    <section className="relative isolate min-h-[620px] overflow-hidden bg-[#211d19] text-white max-[1020px]:min-h-[570px] max-[760px]:min-h-0">
      <img
        className={`absolute inset-0 h-full w-full object-cover object-[center_43%] transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
          slide.transitioning ? "opacity-0" : "opacity-100"
        }`}
        src={backgroundImages[activeIndex]}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      {slide.incomingIndex !== null && (
        <img
          className={`absolute inset-0 z-[1] h-full w-full object-cover object-[center_43%] transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
            slide.transitioning ? "opacity-100" : "opacity-0"
          }`}
          src={backgroundImages[slide.incomingIndex]}
          alt=""
          aria-hidden="true"
          decoding="async"
        />
      )}
      <div className="relative z-[1] mx-auto grid min-h-[620px] max-w-[1440px] grid-cols-[minmax(0,1.1fr)_minmax(250px,.75fr)] items-center gap-8 px-[clamp(24px,8vw,128px)] py-[70px] max-[1020px]:min-h-[570px] max-[1020px]:grid-cols-[minmax(0,1fr)_minmax(230px,.75fr)] max-[1020px]:gap-5 max-[1020px]:px-[clamp(28px,5vw,62px)] max-[760px]:min-h-0 max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[760px]:px-6 max-[760px]:pb-9 max-[760px]:pt-[78px]">
        <div className="max-w-[620px]">
          <span className="mb-[21px] inline-flex items-center gap-[10px] text-[10px] font-bold uppercase tracking-[.18em] text-[#f0b64d] max-[760px]:mb-[15px]">
            <span className="h-px w-8 bg-[#f0b64d]" />
            {content?.heroEyebrow || "A little more you, every day"}
          </span>
          <h1 className="mb-[18px] font-serif text-[clamp(48px,6.2vw,82px)] font-medium leading-[.94] tracking-[-.065em] max-[1020px]:text-[clamp(48px,6vw,68px)] max-[760px]:mb-[13px] max-[760px]:text-[clamp(47px,12vw,66px)]">
            {content?.heroTitle || "Find your"} <br />
            <em className="font-medium" style={{ color: branding?.accentColor }}>{content?.heroAccent || "feel-good"}</em>{" "}
            {content?.heroEnding || "piece."}
          </h1>
          <p className="mb-[27px] max-w-[430px] text-[14px] leading-[1.75] text-[#e3dcd4] max-[760px]:mb-[20px] max-[760px]:text-[12px]">
            {VISIT_ONLY_MODE
              ? "Browse our collection online, then visit the shop to see and purchase your favourites in person."
              : store?.description || "Discover considered pieces for everyday moments, special plans, and everything in between."}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#f0b64d] px-[22px] text-[12px] font-bold text-[#29231b] shadow-[0_8px_24px_#f0b64d26] transition-[transform,background,box-shadow] hover:-translate-y-0.5 hover:bg-[#f6c469] hover:shadow-[0_10px_28px_#f0b64d40]"
              to="/shop"
            >
              {content?.heroPrimaryCta || "Explore the collection"} <ArrowRight size={16} />
            </Link>
            <Link
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/35 px-[17px] text-[11px] font-semibold text-[#f0e7db] transition-colors hover:border-[#f0b64d] hover:text-[#f0b64d]"
              to={VISIT_ONLY_MODE ? "/contact" : "/shop"}
            >
              {VISIT_ONLY_MODE ? "Plan your visit" : content?.heroSecondaryCta || "Browse categories"} <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mt-[34px] flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-[20px] max-[760px]:mt-[26px] max-[760px]:pt-[16px]">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium text-[#e0d8cd]">
              <Sparkles size={15} className="text-[#f0b64d]" />
              Thoughtful finds
            </span>
            <span className="inline-flex items-center gap-2 text-[10px] font-medium text-[#e0d8cd]">
              {VISIT_ONLY_MODE ? <MapPin size={16} className="text-[#f0b64d]" /> : <Truck size={16} className="text-[#f0b64d]" />}
              {VISIT_ONLY_MODE
                ? "Visit the boutique to view and buy"
                : store?.pickupEnabled ? "Delivery and pickup options" : "Delivery options at checkout"}
            </span>
          </div>
        </div>

        <div className="flex self-end justify-self-end max-[760px]:w-full max-[760px]:justify-start">
          {featuredProduct ? (
            <Link
              className="group/featured flex w-[min(100%,340px)] items-center gap-4 rounded-2xl border border-white/25 bg-[#201b16b8] p-5 text-white shadow-[0_18px_50px_#0c090730] backdrop-blur-md transition-[transform,border-color,background] hover:-translate-y-1 hover:border-[#e7b45e]/70 hover:bg-[#201b16e8] max-[760px]:w-full max-[760px]:max-w-[390px] max-[760px]:p-4"
              to={`/products/${encodeURIComponent(featuredProduct.slug)}`}
            >
              <span className="grid min-w-0 flex-1 gap-[6px]">
                <span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#f0b64d]">{content?.spotlightLabel || "In the spotlight"}</span>
                <strong className="overflow-hidden text-ellipsis whitespace-nowrap font-serif text-[20px]">{featuredProduct.name}</strong>
                <span className="text-[12px] font-semibold text-[#e8d8bd]">{formatKes(featuredProduct.priceKes)}</span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d6a14e]/50 text-[#f0b64d] transition-colors group-hover/featured:bg-[#f0b64d] group-hover/featured:text-[#211d19]">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ) : (
            <div className="w-[min(100%,340px)] rounded-2xl border border-white/20 bg-[#201b16b8] p-5 text-white shadow-[0_18px_50px_#0c090730] backdrop-blur-md max-[760px]:w-full max-[760px]:max-w-[390px] max-[760px]:p-4">
              <span className="mb-2 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.16em] text-[#f0b64d]">
                <Sparkles size={14} /> {content?.spotlightEmptyTitle || "A thoughtful edit"}
              </span>
              <p className="mb-0 text-[12px] leading-[1.65] text-[#e8ded0]">
                {content?.spotlightEmptyText || "Find something for the everyday and the moments worth dressing up for."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
