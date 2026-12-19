import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const categoryAccents = ["sand", "rose", "sage", "honey", "stone", "sky", "clay"];

export function CategoryGrid({ categories }: { categories: string[] }) {
  return (
    <div className="category-page-grid [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:14px] max-[760px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[760px]:[gap:10px]">
      {categories.map((category, index) => (
        <Link
          className="category-page-card [overflow:hidden] [border:1px_solid_var(--line)] [border-radius:12px] [background:#fff] [transition:transform_.2s,_box-shadow_.2s] [&:hover]:[transform:translateY(-3px)] [&:hover]:[box-shadow:0_10px_24px_#38261213] [&:focus-visible]:[transform:translateY(-3px)] [&:focus-visible]:[box-shadow:0_10px_24px_#38261213] [&>_.category-image-blank]:[display:grid] [&>_.category-image-blank]:[width:100%] [&>_.category-image-blank]:[aspect-ratio:1.15] [&>_.category-image-blank]:[place-items:center] [&>_.category-image-blank]:[border-radius:0] [&>_.category-image-blank]:[color:#a77728]"
          to={`/shop?category=${encodeURIComponent(category)}`}
          key={category}
        >
          <span
            className={`category-image-blank ${categoryAccents[index % categoryAccents.length]}`}
            aria-hidden="true"
          >
            <Sparkles size={21} />
          </span>
          <span className="category-page-card-copy [display:flex] [align-items:center] [justify-content:space-between] [gap:8px] [padding:13px] [&_strong]:[color:#342d26] [&_strong]:[font-family:var(--serif)] [&_strong]:[font-size:17px] [&_small]:[display:flex] [&_small]:[align-items:center] [&_small]:[gap:3px] [&_small]:[color:#8b7654] [&_small]:[font-size:11px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column] max-[760px]:[padding:10px] max-[760px]:[&_strong]:[font-size:16px]">
            <strong>{category}</strong>
            <small>Explore this category <ArrowUpRight size={13} /></small>
          </span>
        </Link>
      ))}
    </div>
  );
}
