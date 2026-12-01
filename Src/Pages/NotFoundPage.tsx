import { ArrowLeft, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function NotFoundPage() {
  const location = useLocation();

  return (
    <section className="container mx-auto flex min-h-[58vh] flex-col items-center justify-center py-[55px] text-center [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
      <span className="font-serif text-[clamp(90px,20vw,150px)] font-bold leading-[.9] tracking-[-.09em] text-[#ead9bc]">
        404
      </span>
      <span className="eyebrow mt-[17px] [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">THIS PAGE ISN’T IN THE COLLECTION</span>
      <h1 className="my-2 font-serif text-[clamp(28px,5vw,40px)] tracking-[-.04em]">
        We couldn’t find that page.
      </h1>
      <p className="mb-0 max-w-[460px] text-[12px] leading-[1.65] text-[#817970]">
        The address <code>{location.pathname}</code> may be incorrect or the page may have moved.
      </p>
      <div className="mt-[22px] flex flex-wrap justify-center gap-[9px]">
        <Link className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" to="/"><ArrowLeft size={16} /> Back home</Link>
        <Link className="button button-light [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0]" to="/shop"><Search size={16} /> Browse the shop</Link>
      </div>
    </section>
  );
}
