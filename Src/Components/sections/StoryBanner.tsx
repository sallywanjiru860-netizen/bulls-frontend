import { ArrowDownRight, MapPin, Sparkles, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useStorefront } from "../../Context/StorefrontContext";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

export function StoryBanner() {
  const { data } = useStorefront();
  const threshold = data?.storefront.freeDeliveryFromKes;
  const store = data?.storefront;
  const content = data?.siteContent;
  const home = content?.home;
  const image = content?.images.story;
  return (
    <section className="story-banner container relative mt-[47px] flex min-h-[180px] items-center justify-between gap-[30px] overflow-hidden rounded-[15px] bg-[radial-gradient(ellipse_at_85%_130%,#6f451d_0,transparent_36%),linear-gradient(100deg,#1d1a17,#30251b)] px-[42px] py-[33px] text-white max-[760px]:mt-[35px] max-[760px]:min-h-[250px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:justify-center max-[760px]:gap-[17px] max-[760px]:px-[21px] max-[760px]:py-[28px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [&_h2_em]:[color:var(--brand-accent)] [&_h2_em]:[font-weight:500] [&::after]:[position:absolute] [&::after]:[right:12%] [&::after]:[bottom:-130px] [&::after]:[width:240px] [&::after]:[height:240px] [&::after]:[border:1px_solid_var(--brand-accent)] [&::after]:[border-radius:50%] [&::after]:[content:''] [&::after]:[opacity:.55]" id="about">
      {image && <img src={resolveMediaUrl(image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" decoding="async" />}
      <div className="relative z-[1] max-w-[490px]">
        <span className="eyebrow text-[#f1bc59] [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{VISIT_ONLY_MODE ? "A CLOSER LOOK IN PERSON" : home?.storyEyebrow || "MADE FOR YOUR EVERYDAY"}</span>
        <h2 className="mb-[6px] mt-[7px] font-serif text-[31px] font-semibold tracking-[-.035em] max-[760px]:text-[26px]">
          {VISIT_ONLY_MODE ? "See what speaks to you." : home?.storyTitle || "Good style should feel easy."}
        </h2>
        <p className="mb-0 text-xs text-[#ded4ca] max-[760px]:max-w-[250px] max-[760px]:text-[10px] max-[760px]:leading-[1.5]">
          {VISIT_ONLY_MODE
            ? "Browse the collection online, then visit the boutique to explore pieces up close."
            : home?.storyText || "Explore a thoughtful edit of the pieces you’ll reach for again and again."}
        </p>
      </div>
      <div className="relative z-[1] flex max-w-[320px] items-center gap-3 max-[760px]:max-w-[280px]">
        {VISIT_ONLY_MODE ? (
          <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full border border-[#ce9c4a] text-[#f0ba52]"><MapPin size={21} /></span>
        ) : threshold != null ? (
          <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full border border-[#ce9c4a] text-[#f0ba52]"><Truck size={21} /></span>
        ) : (
          <span className="grid h-[43px] w-[43px] shrink-0 place-items-center rounded-full border border-[#ce9c4a] text-[#f0ba52]"><Sparkles size={21} /></span>
        )}
        <span className="grid gap-1">
          <strong className="text-xs">{VISIT_ONLY_MODE ? "See it in person" : threshold ? "A little delivery treat" : home?.storyCardTitle || "Find your new favourite"}</strong>
          <small className="text-[10px] leading-[1.5] text-[#d1c5b7]">
            {VISIT_ONLY_MODE
              ? store?.address || "Visit the shop to view and purchase pieces."
              : threshold != null
              ? `Enjoy free delivery on orders from ${formatKes(threshold)}.`
              : home?.storyCardText || "Browse the latest pieces, chosen with care."}
          </small>
        </span>
      </div>
      <Link className="relative z-[1] grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-gold-bright text-[#29231b] max-[760px]:absolute max-[760px]:bottom-[18px] max-[760px]:right-[18px] max-[760px]:h-[35px] max-[760px]:w-[35px]" to="/shop" aria-label="Shop the collection">
        <ArrowDownRight size={22} />
      </Link>
    </section>
  );
}
