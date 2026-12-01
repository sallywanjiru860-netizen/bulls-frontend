import { getProductId, type CartLine } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";
import type { FulfillmentMethod } from "./CheckoutTypes";

interface CheckoutOrderSummaryProps { lines: CartLine[]; subtotalKes: number; deliveryFee: number; total: number; freeDelivery: number | null | undefined; method: FulfillmentMethod; }

export function CheckoutOrderSummary({ lines, subtotalKes, deliveryFee, total, freeDelivery, method }: CheckoutOrderSummaryProps) {
  return (
    <aside className="order-summary-card [position:sticky] [top:20px] [border:1px_solid_var(--line)] [border-radius:12px] [padding:20px] [background:#fff] max-[760px]:[position:static] max-[760px]:[grid-row:1]">
                        <div className="summary-card-heading [border-bottom:1px_solid_var(--line)] [padding-bottom:13px] [&_h2]:[margin:4px_0_0] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:21px]"><span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">YOUR EDIT</span><h2>Order summary</h2></div>
                        <div className="summary-product-list [display:grid] [gap:13px] [padding-block:16px]">
                          {lines.map(({ product, quantity }) => (
                            <div className="summary-product [display:grid] [grid-template-columns:49px_1fr_auto] [align-items:center] [gap:10px] [&>_div:nth-child(2)]:[display:grid] [&>_div:nth-child(2)]:[gap:4px] [&_strong]:[color:#40382f] [&_strong]:[font-family:var(--serif)] [&_strong]:[font-size:12px] [&_small]:[color:#8c8379] [&_small]:[font-size:9px] [&>_span]:[color:#5b4b34] [&>_span]:[font-size:10px] [&>_span]:[font-weight:600]" key={getProductId(product)}>
                              <div className="summary-product-image image-blank [background:#f2efeb] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [width:49px] [height:56px] [overflow:hidden] [border-radius:6px]">
                                {product.images?.[0] && <img src={resolveMediaUrl(product.images[0])} alt="" />}
                              </div>
                              <div><strong>{product.name}</strong><small>Qty {quantity}</small></div>
                              <span>{formatKes(product.priceKes * quantity)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="summary-totals [display:grid] [gap:11px] [border-top:1px_solid_var(--line)] [padding-top:15px]">
                          <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]"><span>Subtotal</span><span>{formatKes(subtotalKes)}</span></div>
                          <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]"><span>Delivery</span><span>{deliveryFee === 0 ? "Free" : formatKes(deliveryFee)}</span></div>
                          {method === "delivery" && freeDelivery != null && subtotalKes < freeDelivery && (
                            <p className="delivery-nudge [margin:-2px_0_0] [color:#967036] [font-size:9px] [line-height:1.45]">Add {formatKes(freeDelivery - subtotalKes)} more to qualify for free delivery.</p>
                          )}
                          <div className="summary-row summary-total [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px] [margin-top:3px] [border-top:1px_solid_var(--line)] [padding-top:12px] [color:#28231f] [&_strong]:[font-size:15px]"><strong>Total</strong><strong>{formatKes(total)}</strong></div>
                        </div>
                        <p className="summary-footnote [margin:14px_0_0] [color:#928a80] [font-size:9px] [line-height:1.45]">We’ll confirm delivery details and timing with you.</p>
                      </aside>
  );
}
