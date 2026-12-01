import { Clock3, PackageCheck, RefreshCw } from "lucide-react";
import type { CustomerOrder } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";

interface OrderDetailsProps { order: CustomerOrder; refreshing: boolean; onRefresh: () => void; }

function readableStatus(status: string): string {
  return status.replaceAll("_", " ");
}

export function OrderDetails({ order, refreshing, onRefresh }: OrderDetailsProps) {
  return (
    <div className="order-detail-card [overflow:hidden] [border:1px_solid_var(--line)] [border-radius:12px] [background:white] [&>_.summary-totals]:[margin:0_20px] [&>_.summary-totals]:[padding-bottom:18px]">
              <div className="order-status-banner [display:flex] [align-items:center] [justify-content:space-between] [gap:15px] [border-bottom:1px_solid_var(--line)] [padding:17px_20px] [background:#fbf7f0] [&>_div]:[display:flex] [&>_div]:[flex-direction:column] [&>_div]:[align-items:flex-start] [&>_div]:[gap:7px] max-[760px]:[padding:14px]">
                <div><span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">ORDER STATUS</span><strong className="status-pill [display:inline-flex] [align-items:center] [border-radius:999px] [padding:5px_9px] [color:#75551f] [background:#f8edda] [font-size:9px] [font-weight:700] [text-transform:capitalize]">{readableStatus(order.status)}</strong></div>
                <button type="button" className="button button-light button-small [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0] [min-height:33px] [padding:0_14px] [font-size:11px]" onClick={onRefresh} disabled={refreshing}>
                  <RefreshCw size={14} className={refreshing ? "spin-icon" : ""} />
                  {refreshing ? "Checking…" : "Refresh"}
                </button>
              </div>
              <div className="order-info-grid [display:flex] [flex-wrap:wrap] [gap:28px] [border-bottom:1px_solid_var(--line)] [padding:17px_20px] [&>_div]:[display:grid] [&>_div]:[gap:5px] [&_span]:[color:#948a80] [&_span]:[font-size:9px] [&_span]:[text-transform:uppercase] [&_span]:[letter-spacing:.08em] [&_strong]:[display:flex] [&_strong]:[align-items:center] [&_strong]:[gap:5px] [&_strong]:[color:#443d34] [&_strong]:[font-size:11px] [&_strong]:[text-transform:capitalize] max-[760px]:[gap:16px] max-[760px]:[padding:14px]">
                <div><span>Payment</span><strong>{readableStatus(order.paymentStatus)}</strong></div>
                <div><span>Fulfilment</span><strong>{readableStatus(order.fulfillmentMethod)}</strong></div>
                {order.mpesaReceipt && <div><span>M-Pesa receipt</span><strong>{order.mpesaReceipt}</strong></div>}
                {order.expiresAt && order.paymentStatus === "pending" && (
                  <div><span>Payment window</span><strong><Clock3 size={14} /> Until {new Date(order.expiresAt).toLocaleTimeString()}</strong></div>
                )}
              </div>
              <div className="order-items [padding:18px_20px_4px] [&_h2]:[display:flex] [&_h2]:[align-items:center] [&_h2]:[gap:8px] [&_h2]:[margin-bottom:11px] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:17px]">
                <h2><PackageCheck size={18} /> Items</h2>
                {order.items.map((item, index) => (
                  <div className="order-line [display:flex] [justify-content:space-between] [gap:10px] [padding-block:8px] [color:#71685f] [font-size:11px] [&_strong]:[color:#342c23]" key={`${item.name}-${index}`}>
                    <span>{item.name} × {item.quantity}</span>
                    <strong>{formatKes(item.unitPriceKes * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="summary-totals [display:grid] [gap:11px] [border-top:1px_solid_var(--line)] [padding-top:15px]">
                <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]"><span>Subtotal</span><span>{formatKes(order.subtotalKes)}</span></div>
                <div className="summary-row [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px]"><span>Delivery</span><span>{order.deliveryFeeKes ? formatKes(order.deliveryFeeKes) : "Free"}</span></div>
                <div className="summary-row summary-total [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [color:#6f665d] [font-size:12px] [&_strong]:[color:#28231f] [&_strong]:[font-size:13px] [margin-top:3px] [border-top:1px_solid_var(--line)] [padding-top:12px] [color:#28231f] [&_strong]:[font-size:15px]"><strong>Total</strong><strong>{formatKes(order.totalKes)}</strong></div>
              </div>
           
    </div>
  );
}
