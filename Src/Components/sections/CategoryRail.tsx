import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../Types/Types";
import { useStorefront } from "../../Context/StorefrontContext";
import { resolveMediaUrl } from "../../Api/storefront";

const categoryAccents = [
  "bg-[#f0e9e1] text-[#987347]",
  "bg-[#f1e6e1] text-[#a06e61]",
  "bg-[#e7e8df] text-[#687354]",
  "bg-[#f1e8d9] text-[#a27b3e]",
  "bg-[#e9e7e5] text-[#716a61]",
  "bg-[#e4e9ec] text-[#667d88]",
  "bg-[#efe5dc] text-[#936e54]",
];

export function CategoryRail({ categories, products }: { categories: string[]; products: Product[] }) {
  const { data } = useStorefront();
  const content = data?.siteContent.home;
  if (categories.length === 0) {
    return (
      <section className="container mt-[42px] flex items-center justify-between gap-[22px] rounded-[13px] border border-line bg-[linear-gradient(110deg,#fbf7f0,#fffdfa)] px-[25px] py-[22px] max-[760px]:mt-[27px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[14px] max-[760px]:p-[18px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]" id="categories">
        <div>
          <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{content?.categoriesEyebrow || "A THOUGHTFUL EDIT"}</span>
          <h2 className="mb-[5px] mt-1 font-serif text-2xl tracking-[-.03em] max-[760px]:text-[21px]">
            {content?.categoriesTitle || "Explore the collection"}
          </h2>
          <p className="mb-0 max-w-[460px] text-[11px] leading-[1.6] text-muted">
            {content?.categoriesEmptyText || "Our categories are being refreshed. Browse the shop to see everything currently available."}
          </p>
        </div>
        <Link className="button button-light shrink-0 max-[760px]:min-h-[38px] [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0]" to="/shop">
          Shop all pieces <ArrowRight size={15} />
        </Link>
      </section>
    );
  }
  return (
    <section className="category-section container [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]" id="categories">
      <div className="section-heading centered-heading [margin-bottom:28px] [&_h2]:[margin:5px_0_0] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:29px] [&_h2]:[font-weight:600] [&_h2]:[letter-spacing:-.04em] [text-align:center] [&_h2]:[font-size:25px]">
        <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{content?.categoriesEyebrow || "THE GOOD THINGS, GROUPED"}</span>
        <h2>{data?.siteContent.pages.categories.title || "Shop by category"}</h2>
        <span className="heading-rule [display:block] [width:62px] [height:2px] [margin:11px_auto_0] [background:var(--gold)]" />
      </div>
      <div className="category-rail [display:grid] [grid-template-columns:repeat(8,_minmax(0,_1fr))] [gap:18px] max-[1020px]:[gap:12px] max-[760px]:[grid-template-columns:repeat(4,_minmax(0,_1fr))] max-[760px]:[row-gap:24px] max-[390px]:[gap:7px]">
        {categories.slice(0, 7).map((category, index) => {
          const image = products.find(
            (product) => product.category === category && product.images?.[0],
          )?.images[0];
          return (
          <Link
            className="category-tile [position:relative] [display:flex] [min-width:0] [flex-direction:column] [align-items:center] [gap:9px] [color:#3a342e] [&:hover_.category-image-blank]:[transform:translateY(-3px)] [&:hover_.category-image-blank]:[box-shadow:0_8px_19px_#5138151c] [&:hover_.category-arrow]:[opacity:1] [&:hover_.category-arrow]:[transform:translateY(0)]"
            to={`/shop?category=${encodeURIComponent(category)}`}
            key={category}
          >
            <span className={`category-image-blank relative grid aspect-square w-full max-w-[112px] place-items-center overflow-hidden rounded-full transition-transform max-[760px]:max-w-[82px] max-[390px]:max-w-[68px] ${image ? "bg-[#f0e9e1]" : categoryAccents[index % categoryAccents.length]}`}>
              {image ? (
                <img className="h-full w-full object-cover" src={resolveMediaUrl(image)} alt="" aria-hidden="true" loading="lazy" />
              ) : (
                <Sparkles size={24} strokeWidth={1.4} aria-hidden="true" />
              )}
            </span>
            <span className="category-name [max-width:100%] [overflow:hidden] [font-size:12px] [font-weight:700] [text-align:center] [text-overflow:ellipsis] [white-space:nowrap] max-[760px]:[font-size:11px] max-[390px]:[font-size:10px]">{category}</span>
            <span className="category-arrow [position:absolute] [top:4px] [right:calc(50%_-_48px)] [display:grid] [width:25px] [height:25px] [place-items:center] [border:1px_solid_#ebe4da] [border-radius:50%] [color:#916d36] [background:#fffefa] [opacity:0] [transform:translateY(3px)] [transition:.2s] max-[760px]:[right:calc(50%_-_38px)] max-[760px]:[width:21px] max-[760px]:[height:21px]" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </Link>
          );
        })}
        <Link className="category-tile category-all [position:relative] [display:flex] [min-width:0] [flex-direction:column] [align-items:center] [gap:9px] [color:#3a342e] [&:hover_.category-image-blank]:[transform:translateY(-3px)] [&:hover_.category-image-blank]:[box-shadow:0_8px_19px_#5138151c] [&:hover_.category-arrow]:[opacity:1] [&:hover_.category-arrow]:[transform:translateY(0)]" to="/shop">
          <span className="category-image-blank category-all-mark [display:block] [width:min(100%,_103px)] [aspect-ratio:1] [border-radius:50%] [background:#f0e9e1] [transition:transform_.2s,_box-shadow_.2s] [&.rose]:[background:#f1e6e1] [&.sage]:[background:#e7e8df] [&.honey]:[background:#f1e8d9] [&.stone]:[background:#e9e7e5] [&.sky]:[background:#e4e9ec] [&.clay]:[background:#efe5dc] max-[760px]:[width:min(100%,_76px)] max-[390px]:[width:62px] [position:relative] [display:grid] [place-items:center] [color:#c28b34] [background:#f7e5c4]">
            <span className="blank-hanger [width:39px] [height:19px] [border:2px_solid_currentColor] [border-top:0] [border-radius:0_0_4px_4px] [transform:perspective(35px)_rotateX(-4deg)] [&::before]:[position:absolute] [&::before]:[top:32%] [&::before]:[width:11px] [&::before]:[height:11px] [&::before]:[border:2px_solid_currentColor] [&::before]:[border-right-color:transparent] [&::before]:[border-bottom-color:transparent] [&::before]:[border-radius:50%] [&::before]:[content:''] [&::before]:[transform:translateY(-14px)_rotate(45deg)]" aria-hidden="true" />
          </span>
          <span className="category-name [max-width:100%] [overflow:hidden] [font-size:12px] [font-weight:700] [text-align:center] [text-overflow:ellipsis] [white-space:nowrap] max-[760px]:[font-size:11px] max-[390px]:[font-size:10px]">{data?.siteContent.home.closingCta || "View everything"}</span>
          <span className="category-arrow [position:absolute] [top:4px] [right:calc(50%_-_48px)] [display:grid] [width:25px] [height:25px] [place-items:center] [border:1px_solid_#ebe4da] [border-radius:50%] [color:#916d36] [background:#fffefa] [opacity:0] [transform:translateY(3px)] [transition:.2s] max-[760px]:[right:calc(50%_-_38px)] max-[760px]:[width:21px] max-[760px]:[height:21px]" aria-hidden="true">
            <ArrowRight size={14} />
          </span>
        </Link>
      </div>
    </section>
  );
}
