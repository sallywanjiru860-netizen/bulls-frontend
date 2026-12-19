import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import boutiqueHeroBackground from "../../Assets/boutique-hero-background.svg";
import { resolveMediaUrl } from "../../Api/storefront";
import { useStorefront } from "../../Context/StorefrontContext";
import { useHeroSlideshow } from "../../Hooks/useHeroSlideshow";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  backgroundImage?: string;
  cta?: { label: string; to: string };
}

export function PageHero({
  eyebrow,
  title,
  intro,
  backgroundImage,
  cta,
}: PageHeroProps) {
  const { data } = useStorefront();
  const images = useMemo(() => {
    const pageHeroImages = data?.siteContent.images.pageHeroImages;
    const heroImages = Array.isArray(pageHeroImages)
      ? pageHeroImages.filter(Boolean)
      : data?.siteContent.images.heroImages?.filter(Boolean) ?? [];
    const configuredImages = heroImages.length
      ? heroImages.map(resolveMediaUrl)
      : data?.siteContent.images.hero
        ? [resolveMediaUrl(data.siteContent.images.hero)]
        : [boutiqueHeroBackground];
    return [...new Set([
      ...(backgroundImage ? [resolveMediaUrl(backgroundImage)] : []),
      ...configuredImages,
    ])];
  }, [
    backgroundImage,
    data?.siteContent.images.hero,
    data?.siteContent.images.heroImages,
    data?.siteContent.images.pageHeroImages,
  ]);
  const { activeIndex, incomingIndex, transitioning } = useHeroSlideshow(images);

  return (
    <section className="page-hero HomeHero relative isolate w-full min-h-[620px] overflow-hidden bg-[#211d19] text-white max-[1020px]:min-h-[570px] max-[760px]:min-h-[410px]">
      <img
        className={`absolute inset-0 h-full w-full object-cover object-[center_43%] transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
          transitioning ? "opacity-0" : "opacity-100"
        }`}
        src={images[activeIndex]}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      {incomingIndex !== null && (
        <img
          className={`absolute inset-0 z-[1] h-full w-full object-cover object-[center_43%] transition-opacity duration-[2500ms] ease-in-out motion-reduce:transition-none ${
            transitioning ? "opacity-100" : "opacity-0"
          }`}
          src={images[incomingIndex]}
          alt=""
          aria-hidden="true"
          decoding="async"
        />
      )}
      <div
        className="page-hero-shade absolute inset-0 z-[1]"
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto flex min-h-[620px] w-full max-w-[1600px] items-center px-[clamp(24px,8vw,128px)] py-[70px] max-[1020px]:min-h-[570px] max-[1020px]:px-[clamp(28px,5vw,62px)] max-[760px]:min-h-[410px] max-[760px]:px-6 max-[760px]:py-[54px]">
        <div className="max-w-[760px]">
          <span className="mb-[17px] inline-flex items-center gap-[10px] text-[10px] font-bold uppercase tracking-[.18em] text-[#f0b64d] max-[760px]:mb-[13px]">
            <span className="h-px w-8 bg-[#f0b64d]" />
            {eyebrow}
          </span>
          <h1 className="mb-[14px] font-serif text-[clamp(38px,5.3vw,68px)] font-medium leading-[.98] tracking-[-.055em] text-white max-[760px]:text-[clamp(34px,10vw,48px)]">
            {title}
          </h1>
          <p className="mb-0 max-w-[610px] text-[14px] leading-[1.75] text-[#e3dcd4] max-[760px]:text-[12px]">
            {intro}
          </p>
          {cta && (
            <Link
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#f0b64d] px-5 text-[12px] font-bold text-[#29231b] shadow-[0_8px_24px_#f0b64d26] transition-[transform,background,box-shadow] hover:-translate-y-0.5 hover:bg-[#f6c469] hover:shadow-[0_10px_28px_#f0b64d40]"
              to={cta.to}
            >
              {cta.label} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
