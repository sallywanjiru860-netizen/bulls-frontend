import { ArrowLeft, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { PageHero } from "../Components/sections/PageHero";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <>
      <PageHero
        eyebrow="THIS PAGE ISN’T IN THE COLLECTION"
        title="We couldn’t find that page."
        intro={`The address ${location.pathname} may be incorrect or the page may have moved.`}
      />
      <section className="container mx-auto flex min-h-[35vh] flex-col items-center justify-center py-[38px] text-center [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
      <span className="font-serif text-[clamp(70px,14vw,110px)] font-bold leading-[.9] tracking-[-.09em] text-[#ead9bc]">404</span>
      <div className="mt-[22px] flex flex-wrap justify-center gap-[9px]">
        <Link className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" to="/"><ArrowLeft size={16} /> Back home</Link>
        <Link className="button button-light [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0]" to="/shop"><Search size={16} /> Browse the shop</Link>
      </div>
      </section>
    </>
  );
}
