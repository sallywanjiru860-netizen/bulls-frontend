import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { InfoPageFrame } from "../Components/layout/InfoPageFrame";
import { useCart } from "../Context/CartContext";
import { getProductId } from "../Types/Types";
import { formatKes } from "../Utils/formatKes";
import { resolveMediaUrl } from "../Api/storefront";

export function CartPage() {
  const { lines, itemCount, subtotalKes, setQuantity, removeFromCart } = useCart();

  return (
    <InfoPageFrame
      eyebrow="YOUR EDIT"
      title="Shopping bag"
      intro={lines.length ? `${itemCount} ${itemCount === 1 ? "piece" : "pieces"} in your bag.` : "Your bag is ready for something lovely."}
    >
      {lines.length === 0 ? (
        <div className="empty-products cart-page-empty [display:flex] [min-height:215px] [flex-direction:column] [align-items:center] [justify-content:center] [border:1px_solid_#eee5d9] [border-radius:14px] [padding:28px] [color:#a77728] [background:radial-gradient(ellipse_at_50%_0,_#fbf3e7,_transparent_70%),_#fff] [text-align:center] [&>_svg]:[width:38px] [&>_svg]:[height:38px] [&>_svg]:[padding:9px] [&>_svg]:[border-radius:50%] [&>_svg]:[color:#946a2b] [&>_svg]:[background:#f6ebd9] [&_h3]:[margin:13px_0_6px] [&_h3]:[color:var(--ink)] [&_h3]:[font-family:var(--serif)] [&_h3]:[font-size:22px] [&_p]:[max-width:390px] [&_p]:[margin:0_0_15px] [&_p]:[color:var(--muted)] [&_p]:[font-size:12px] [&_p]:[line-height:1.6] [&.button]:[min-height:35px]">
          <ShoppingBag size={24} />
          <h3>Your bag is waiting</h3>
          <p>Explore the collection and add something you love.</p>
          <Link className="button button-dark button-small [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)] [min-height:33px] [padding:0_14px] [font-size:11px]" to="/shop">
            Browse the collection <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-[18px] [grid-template-columns:minmax(0,1.25fr)_minmax(260px,.75fr)] max-[1020px]:gap-3 max-[1020px]:[grid-template-columns:minmax(0,1fr)_260px] max-[760px]:grid-cols-1">
          <div className="overflow-hidden rounded-xl border border-line bg-[var(--surface-raised)]">
            {lines.map(({ product, quantity }) => {
              const productId = getProductId(product);
              return (
                <article className="grid grid-cols-[78px_minmax(0,1fr)_auto] items-center gap-[14px] border-b border-[#eee8e1] p-[14px] last:border-0 max-[760px]:grid-cols-[68px_minmax(0,1fr)_auto] max-[760px]:gap-[9px] max-[760px]:p-[11px]" key={productId}>
                  <Link
                    className="image-blank block h-[88px] w-[78px] overflow-hidden rounded-[7px] max-[760px]:h-[78px] max-[760px]:w-[68px] [background:#f2efeb] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover]"
                    to={`/products/${encodeURIComponent(product.slug)}`}
                    aria-label={`View ${product.name}`}
                  >
                    {product.images?.[0] && <img src={resolveMediaUrl(product.images[0])} alt="" loading="lazy" />}
                  </Link>
                  <div className="grid justify-items-start gap-[5px] [&_.product-category]:mb-0 [&_a:not(.text-button)]:text-[15px] [&_a:not(.text-button)]:font-semibold [&_a:not(.text-button)]:text-[#342d26] [&_strong]:text-[11px] [&_strong]:text-[#735326] max-[760px]:[&_a:not(.text-button)]:text-[13px] [padding:0] [border:0] [color:#776b5e] [background:none] [font-size:11px] [font-weight:600] [&:hover]:[color:var(--danger)] [&:hover]:[text-decoration:underline] [margin-bottom:4px] [color:#9a8b7b] [font-size:9px] [letter-spacing:.08em] [text-transform:uppercase]">
                    <span className="product-category !mb-0 [margin-bottom:4px] [color:#9a8b7b] [font-size:9px] [font-weight:600] [letter-spacing:.08em] [text-transform:uppercase]">{product.category}</span>
                    <Link to={`/products/${encodeURIComponent(product.slug)}`}>{product.name}</Link>
                    <strong>{formatKes(product.priceKes)}</strong>
                    <div className="quantity-control [display:inline-flex] [height:27px] [align-items:center] [border:1px_solid_#e5ded5] [border-radius:999px] [background:#fff] [&_button]:[display:grid] [&_button]:[width:28px] [&_button]:[height:25px] [&_button]:[place-items:center] [&_button]:[border:0] [&_button]:[color:#625b53] [&_button]:[background:transparent] [&_button:disabled]:[opacity:.35] [&_span]:[min-width:20px] [&_span]:[color:#302b25] [&_span]:[font-size:11px] [&_span]:[text-align:center]">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() => setQuantity(productId, quantity - 1)}
                        disabled={quantity <= 1}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => setQuantity(productId, quantity + 1)}
                        disabled={quantity >= Math.min(product.stockQuantity, 99)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="grid justify-items-end gap-[11px] [&_strong]:text-[11px] [&_strong]:text-[#342d26] max-[760px]:[&_strong]:text-[10px]">
                    <strong>{formatKes(product.priceKes * quantity)}</strong>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-button !text-[9px] hover:text-danger max-[760px]:!text-[0px] max-[760px]:[&_svg]:h-[15px] max-[760px]:[&_svg]:w-[15px] [padding:0] [border:0] [color:#776b5e] [background:none] [font-size:11px] [font-weight:600] [&:hover]:[color:var(--danger)] [&:hover]:[text-decoration:underline]"
                      onClick={() => removeFromCart(productId)}
                      aria-label={`Remove ${product.name} from bag`}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="sticky top-24 grid gap-[13px] rounded-xl border border-line bg-[var(--surface-raised)] p-5 max-[760px]:static">
            <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">ORDER SUMMARY</span>
            <h2 className="-mb-[2px] -mt-2 font-serif text-[23px]">Almost yours</h2>
            <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]">
              <span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
              <strong>{formatKes(subtotalKes)}</strong>
            </div>
            <p className="-mb-[2px] -mt-[3px] text-[10px] leading-[1.6] text-[#817970]">
              Delivery and pickup options are shown at checkout.
            </p>
            <p className="m-0 text-[10px] leading-[1.6] text-[#817970]">
              Have a question about payment or fulfilment?{" "}
              <Link className="font-semibold text-[#8a642a] underline underline-offset-2" to="/faq">See the FAQs</Link>.
            </p>
            <Link className="button button-dark button-full [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)] [width:100%]" to="/checkout">
              Continue to checkout <ArrowRight size={16} />
            </Link>
            <Link className="justify-self-center text-[10px] font-bold text-[#776b5e] hover:text-[#a77728]" to="/shop">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </InfoPageFrame>
  );
}
