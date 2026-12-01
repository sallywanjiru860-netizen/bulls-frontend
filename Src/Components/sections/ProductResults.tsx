import { ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductCard } from "../ui/ProductCard";
import type { Product } from "../../Types/Types";

export function ProductResults({
  products,
  loading,
  error,
  onRetry,
  emptyTitle,
  emptyDescription,
}: {
  products: Product[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-4 gap-4 max-[1020px]:gap-3 max-[760px]:grid-cols-2 max-[760px]:gap-[11px]"
        aria-label="Loading products"
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div className="product-skeleton [display:grid] [gap:9px] [&_div]:[aspect-ratio:1.2] [&_div]:[border-radius:11px] [&_div]:[background:linear-gradient(90deg,_#f1eee9_25%,_#f8f6f3_50%,_#f1eee9_75%)] [&_div]:[background-size:200%_100%] [&_div]:[animation:shimmer_1.2s_infinite] [&_span]:[height:10px] [&_span]:[border-radius:10px] [&_span]:[background:#f1eee9] [&_span:last-child]:[width:56%]" key={index}>
            <div />
            <span />
            <span />
          </div>
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="grid justify-items-center gap-3 rounded-[14px] border border-[#eee5d9] bg-[radial-gradient(ellipse_at_50%_0,#fbf3e7,transparent_70%),#fff] px-6 py-10 text-center">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[#f6ebd9] text-[#946a2b]">
          <RefreshCw size={19} />
        </span>
        <div>
          <h3 className="mb-1 font-serif text-[21px] text-ink">The collection is taking a moment</h3>
          <p className="mb-0 text-[12px] leading-[1.6] text-muted">
            Please try loading the pieces again. You can also explore categories while we reconnect.
          </p>
        </div>
        <p className="mb-0 max-w-[500px] text-[10px] leading-[1.5] text-[#9a6d65]" role="status">{error}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            className="inline-flex min-h-[37px] items-center gap-2 rounded-full bg-ink px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#44382b]"
            type="button"
            onClick={onRetry}
          >
            Try again <RefreshCw size={13} />
          </button>
          <Link className="inline-flex min-h-[37px] items-center gap-2 rounded-full border border-line bg-white px-4 text-[11px] font-semibold text-ink transition-colors hover:border-[#d7b678]" to="/shop">
            Browse the shop <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    );
  }
  if (products.length === 0) {
    return (
      <div className="empty-products [display:flex] [min-height:215px] [flex-direction:column] [align-items:center] [justify-content:center] [border:1px_solid_#eee5d9] [border-radius:14px] [padding:28px] [color:#a77728] [background:radial-gradient(ellipse_at_50%_0,_#fbf3e7,_transparent_70%),_#fff] [text-align:center] [&>_svg]:[width:38px] [&>_svg]:[height:38px] [&>_svg]:[padding:9px] [&>_svg]:[border-radius:50%] [&>_svg]:[color:#946a2b] [&>_svg]:[background:#f6ebd9] [&_h3]:[margin:13px_0_6px] [&_h3]:[color:var(--ink)] [&_h3]:[font-family:var(--serif)] [&_h3]:[font-size:22px] [&_p]:[max-width:390px] [&_p]:[margin:0_0_15px] [&_p]:[color:var(--muted)] [&_p]:[font-size:12px] [&_p]:[line-height:1.6] [&.button]:[min-height:35px]">
        <Sparkles size={24} />
        <h3>{emptyTitle ?? "A new collection is on its way"}</h3>
        <p>{emptyDescription ?? "There are no products to show here just yet. Please check back soon."}</p>
        <Link className="button button-light button-small [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0] [min-height:33px] [padding:0_14px] [font-size:11px]" to="/shop">
          Browse the collection <ArrowRight size={14} />
        </Link>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-4 gap-4 max-[1020px]:gap-3 max-[760px]:grid-cols-2 max-[760px]:gap-[11px]">
      {products.map((product) => (
        <ProductCard key={product._id ?? product.id ?? product.slug} product={product} />
      ))}
    </div>
  );
}
