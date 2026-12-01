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
    <article className="group min-w-0 overflow-hidden rounded-xl border border-[#eee8e2] bg-white shadow-[0_2px_8px_#2b21100a] transition-[transform,box-shadow] duration-[220ms] hover:-translate-y-1 hover:shadow-[0_12px_30px_#38261213] focus-within:-translate-y-1 focus-within:shadow-[0_12px_30px_#38261213]">
      <div className="relative overflow-hidden px-[7px] pt-[7px] max-[760px]:px-[5px] max-[760px]:pt-[5px]">
        <Link
          className="block overflow-hidden rounded-lg"
          to={`/products/${encodeURIComponent(product.slug)}`}
          aria-label={`View ${product.name}`}
        >
          {image ? (
            <img
              className="aspect-[1.2] w-full bg-[#f4f1ed] object-cover transition-transform duration-[400ms] group-hover:scale-[1.035]"
              src={resolveMediaUrl(image)}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <span
              className="block aspect-[1.2] w-full bg-[linear-gradient(145deg,#f5f2ee,#eeebe6)]"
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
        <span className="product-category [margin-bottom:4px] [color:#9a8b7b] [font-size:9px] [font-weight:600] [letter-spacing:.08em] [text-transform:uppercase]">{product.category}</span>
        <Link
          className="line-clamp-2 min-h-9 overflow-hidden font-serif text-base font-semibold leading-[1.15] text-[#2b2723] hover:text-[#a77528] max-[760px]:min-h-[34px] max-[760px]:text-sm"
          to={`/products/${encodeURIComponent(product.slug)}`}
        >
          {product.name}
        </Link>
        <div className="my-[7px] flex items-center gap-2 max-[760px]:mb-2 max-[760px]:mt-[5px]">
          <strong className="text-[13px] text-[#30271f] max-[760px]:text-[11px]">
            {formatKes(product.priceKes)}
          </strong>
          {product.compareAtPriceKes && product.compareAtPriceKes > product.priceKes && (
            <del className="text-[10px] text-[#aaa29b]">{formatKes(product.compareAtPriceKes)}</del>
          )}
        </div>
        {VISIT_ONLY_MODE ? (
          <Link
            className="button button-small inline-flex w-full items-center justify-center gap-2 max-[760px]:!min-h-[31px] max-[760px]:!px-2 max-[760px]:!text-[9px]"
            to={`/products/${encodeURIComponent(product.slug)}`}
          >
            <MapPin size={14} /> View details
          </Link>
        ) : (
          <button
            className={`button button-small w-full max-[760px]:!min-h-[31px] max-[760px]:!px-2 max-[760px]:!text-[9px]${added ? " !bg-[#49765d] !text-white" : ""}`}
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
