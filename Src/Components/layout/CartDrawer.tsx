import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { getProductId } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, subtotalKes, setQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!open) return null;

  function goToCheckout() {
    onClose();
    navigate("/checkout");
  }

  return (
    <div className="drawer-layer [position:fixed] [z-index:40] [inset:0] [display:flex] [justify-content:flex-end] [background:#17141178] [animation:fade-in_.18s_ease-out]" role="presentation" onMouseDown={onClose}>
      <aside
        className="cart-drawer [display:flex] [width:min(440px,_100%)] [height:100%] [flex-direction:column] [padding:25px] [background:#fffdfa] [box-shadow:-10px_0_35px_#1b150c1a] [animation:slide-in_.22s_ease-out]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-heading"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading [display:flex] [align-items:flex-start] [justify-content:space-between] [border-bottom:1px_solid_var(--line)] [padding-bottom:19px] [&_h2]:[margin:4px_0_0] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:25px]">
          <div>
            <p className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">YOUR EDIT</p>
            <h2 id="cart-heading">Shopping bag</h2>
          </div>
          <button type="button" className="icon-button [display:inline-grid] [width:38px] [height:38px] [place-items:center] [border:0] [border-radius:50%] [color:var(--ink)] [background:transparent] [&:hover]:[background:var(--paper)]" aria-label="Close bag" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="empty-state cart-empty [flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [color:#80776e] [text-align:center] [&>_svg]:[color:#b2894b] [&_h1]:[margin:13px_0_6px] [&_h1]:[color:var(--ink)] [&_h1]:[font-family:var(--serif)] [&_h3]:[margin:13px_0_6px] [&_h3]:[color:var(--ink)] [&_h3]:[font-family:var(--serif)] [&_p]:[max-width:270px] [&_p]:[margin:0_0_18px] [&_p]:[color:#817970] [&_p]:[font-size:12px] [&_p]:[line-height:1.6] [&.button]:[margin-top:2px]">
            <ShoppingBag size={28} />
            <h3>Your bag is waiting</h3>
            <p>Discover something you love and it will appear here.</p>
            <Link className="button [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469]" to="/shop" onClick={onClose}>
              Explore the collection <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-lines [flex:1] [overflow-y:auto] [padding-block:5px]">
              {lines.map(({ product, quantity }) => {
                const id = getProductId(product);
                return (
                  <div className="cart-line [position:relative] [display:grid] [grid-template-columns:76px_1fr_auto] [gap:13px] [border-bottom:1px_solid_#eee8e1] [padding-block:16px]" key={id}>
                    <Link
                      className="cart-line-image image-blank [display:block] [width:76px] [height:86px] [overflow:hidden] [border-radius:8px] [background:#f2efeb] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover]"
                      to={`/products/${encodeURIComponent(product.slug)}`}
                      onClick={onClose}
                      aria-label={product.name}
                    >
                      {product.images?.[0] && (
                        <img src={resolveMediaUrl(product.images[0])} alt="" loading="lazy" />
                      )}
                    </Link>
                    <div className="cart-line-details [display:flex] [flex-direction:column] [align-items:flex-start] [gap:5px] [&>_a]:[font-family:var(--serif)] [&>_a]:[font-size:15px] [&>_a]:[font-weight:600] [&>_strong]:[color:#735326] [&>_strong]:[font-size:12px]">
                      <Link to={`/products/${encodeURIComponent(product.slug)}`} onClick={onClose}>
                        {product.name}
                      </Link>
                      <strong>{formatKes(product.priceKes)}</strong>
                      <div className="quantity-control [display:inline-flex] [height:27px] [align-items:center] [border:1px_solid_#e5ded5] [border-radius:999px] [background:#fff] [&_button]:[display:grid] [&_button]:[width:28px] [&_button]:[height:25px] [&_button]:[place-items:center] [&_button]:[border:0] [&_button]:[color:#625b53] [&_button]:[background:transparent] [&_button:disabled]:[opacity:.35] [&_span]:[min-width:20px] [&_span]:[color:#302b25] [&_span]:[font-size:11px] [&_span]:[text-align:center]">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name} quantity`}
                          onClick={() => setQuantity(id, quantity - 1)}
                          disabled={quantity <= 1}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name} quantity`}
                          onClick={() => setQuantity(id, quantity + 1)}
                          disabled={quantity >= Math.min(product.stockQuantity, 99)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-button cart-remove [padding:0] [border:0] [color:#776b5e] [background:none] [font-size:11px] [font-weight:600] [&:hover]:[color:var(--danger)] [&:hover]:[text-decoration:underline] [align-self:start] [font-size:10px]"
                      onClick={() => removeFromCart(id)}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="drawer-summary [border-top:1px_solid_var(--line)] [padding-top:18px] [&>_small]:[display:block] [&>_small]:[margin:7px_0_16px] [&>_small]:[color:#817970] [&>_small]:[font-size:10px]">
              <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]">
                <span>Subtotal</span>
                <strong>{formatKes(subtotalKes)}</strong>
              </div>
              <small>Delivery and pickup options are shown at checkout.</small>
              <Link className="drawer-full-cart [display:inline-flex] [margin:-5px_0_13px] [color:#8a642a] [font-size:10px] [font-weight:700] [&:hover]:[text-decoration:underline] [&:hover]:[text-underline-offset:3px]" to="/cart" onClick={onClose}>
                View full bag
              </Link>
              <button type="button" className="button button-full [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [width:100%]" onClick={goToCheckout}>
                Continue to checkout <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
