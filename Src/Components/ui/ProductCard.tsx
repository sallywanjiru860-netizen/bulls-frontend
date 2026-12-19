import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ShoppingBag } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import type { Product } from "../../Types/Types";
import { getProductId } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const discount =
    product.compareAtPriceKes && product.compareAtPriceKes > product.priceKes
      ? Math.round((1 - product.priceKes / product.compareAtPriceKes) * 100)
      : 0;
  const image = product.images?.[0];

  function addProduct() {
    if (product.stockQuantity < 1) return;
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="product-card group min-w-0 overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--surface-raised)] shadow-[0_3px_12px_rgba(var(--shadow),.08)] transition-[transform,box-shadow,border-color] duration-[240ms] hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_18px_38px_rgba(var(--shadow),.16)] focus-within:-translate-y-1 focus-within:shadow-[0_18px_38px_rgba(var(--shadow),.16)]">
      <div className="relative overflow-hidden px-[7px] pt-[7px] max-[760px]:px-[5px] max-[760px]:pt-[5px]">
        <Link
          className="block overflow-hidden rounded-lg"
          to={`/products/${encodeURIComponent(product.slug)}`}
          aria-label={`View ${product.name}`}
        >
          {image ? (
            <img
              className="product-card-image aspect-[4/5] w-full bg-[var(--surface-subtle)] object-cover transition-transform duration-[500ms] group-hover:scale-[1.035]"
              src={resolveMediaUrl(image)}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <span
              className="product-card-image block aspect-[4/5] w-full bg-[linear-gradient(145deg,#f5f2ee,#eeebe6)]"
              aria-hidden="true"
            />
          )}
        </Link>
        {discount > 0 && (
          <span className="absolute left-[14px] top-[14px] rounded bg-[#bd493f] px-[7px] py-1 text-[9px] font-bold text-white">
            -{discount}%
          </span>
        )}
        {product.stockQuantity === 0 && (
          <span className="absolute right-[14px] top-[14px] rounded bg-[#4a4741] px-[7px] py-1 text-[9px] font-bold text-white">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-col items-start px-[13px] pb-[14px] pt-3 max-[760px]:px-[9px] max-[760px]:pb-[10px] max-[760px]:pt-[9px]">
        <span className="product-category [margin-bottom:6px] [color:#9a8b7b] [font-size:10px] [font-weight:700] [letter-spacing:.1em] [text-transform:uppercase]">{product.category}</span>
        <Link
          className="product-card-title line-clamp-2 min-h-10 overflow-hidden font-serif text-[17px] font-semibold leading-[1.2] text-[var(--text-primary)] hover:text-[#a77528] max-[760px]:min-h-[38px] max-[760px]:text-[15px]"
          to={`/products/${encodeURIComponent(product.slug)}`}
        >
          {product.name}
        </Link>
        <div className="product-card-price my-[10px] flex items-center gap-2 max-[760px]:mb-2 max-[760px]:mt-[7px]">
          <strong className="text-[15px] text-[var(--text-primary)] max-[760px]:text-[13px]">
            {formatKes(product.priceKes)}
          </strong>
          {product.compareAtPriceKes && product.compareAtPriceKes > product.priceKes && (
            <del className="text-[11px] text-[#aaa29b]">{formatKes(product.compareAtPriceKes)}</del>
          )}
        </div>
        {VISIT_ONLY_MODE ? (
          <Link
            className="button button-small inline-flex w-full items-center justify-center gap-2 !min-h-[42px] max-[760px]:!min-h-[38px] max-[760px]:!px-2 max-[760px]:!text-[10px]"
            to={`/products/${encodeURIComponent(product.slug)}`}
          >
            <MapPin size={14} /> View details
          </Link>
        ) : (
          <button
            className={`button button-small w-full !min-h-[42px] max-[760px]:!min-h-[38px] max-[760px]:!px-2 max-[760px]:!text-[10px]${added ? " !bg-[#49765d] !text-white" : ""}`}
            type="button"
            onClick={addProduct}
            disabled={product.stockQuantity < 1}
          >
            <ShoppingBag size={15} strokeWidth={2} />
            {product.stockQuantity < 1 ? "Out of stock" : added ? "Added to bag" : "Add to bag"}
          </button>
        )}
      </div>
      <span className="sr-only">Product ID: {getProductId(product)}</span>
    </article>
  );
}
