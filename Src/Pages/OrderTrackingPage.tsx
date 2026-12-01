import { useCallback, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getCustomerOrder } from "../Api/orders";
import { OrderDetails } from "../Components/sections/OrderDetails";
import { getOrderToken } from "../Api/orderSession";
import type { CustomerOrder } from "../Types/Types";

export function OrderTrackingPage() {
  const { orderNumber = "" } = useParams();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;
  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshOrder = useCallback(async (background = false) => {
    const token = getOrderToken(orderNumber);
    if (!token) {
      setError("Order access is available only in the browser used to place the order. Contact the shop if you need help.");
      setLoading(false);
      return;
    }
    if (background) setRefreshing(true);
    else setLoading(true);
    try {
      const response = await getCustomerOrder(orderNumber, token);
      setOrder(response.order);
      setError(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Could not retrieve this order.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [orderNumber]);

  useEffect(() => {
    void refreshOrder();
  }, [refreshOrder]);

  if (loading) {
    return <div className="container page-state [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [display:flex] [min-height:380px] [flex-direction:column] [align-items:center] [justify-content:center] [gap:18px] [color:#71685f] [font-size:13px]"><span className="loading-spinner [width:20px] [height:20px] [border:2px_solid_#e9dfd0] [border-top-color:#b47d2b] [border-radius:50%] [animation:spin_.75s_linear_infinite]" /> Loading your order…</div>;
  }

  return (
    <section className="order-page container [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [max-width:780px] [padding-block:50px_75px] [&>_.inline-alert]:[margin-bottom:13px] max-[760px]:[padding-block:34px_49px]">
      <div className="order-page-heading [display:flex] [flex-direction:column] [align-items:center] [margin-bottom:24px] [text-align:center] [&_h1]:[margin:7px_0] [&_h1]:[font-family:var(--serif)] [&_h1]:[font-size:35px] [&_h1]:[letter-spacing:-.04em] [&_p]:[margin:0] [&_p]:[color:#777068] [&_p]:[font-size:12px] [&_p_strong]:[color:#342b21] max-[760px]:[&_h1]:[font-size:30px]">
        <span className="success-icon [display:grid] [width:56px] [height:56px] [margin-bottom:15px] [place-items:center] [border-radius:50%] [color:#49795e] [background:#e7f2e9]"><CheckCircle2 size={26} /></span>
        <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">THANK YOU FOR SHOPPING WITH US</span>
        <h1>Your order is in good hands.</h1>
        <p>Order <strong>{orderNumber}</strong></p>
      </div>
      {notice && <div className="inline-alert info-alert [display:flex] [align-items:flex-start] [gap:8px] [border:1px_solid] [border-radius:10px] [padding:12px_14px] [font-size:12px] [line-height:1.6] [color:#76551e] [border-color:#ecd9b5] [background:#fff9ec]">{notice}</div>}
      {error && (
        <div className="inline-alert error-alert [display:flex] [align-items:flex-start] [gap:8px] [border:1px_solid] [border-radius:10px] [padding:12px_14px] [font-size:12px] [line-height:1.6] [color:#8e352e] [border-color:#efd0cb] [background:#fff5f3]" role="alert">
          <span>{error}</span>{" "}
          <Link to="/track-order">Try order lookup</Link>
        </div>
      )}
      {order && (
        <OrderDetails order={order} refreshing={refreshing} onRefresh={() => void refreshOrder(true)} />
      )}
      <div className="order-next-steps [display:flex] [align-items:center] [justify-content:space-between] [gap:16px] [margin-top:21px] [&_p]:[margin:0] [&_p]:[color:#777068] [&_p]:[font-size:11px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column]">
        <p>Need help with this order? <Link to="/contact">Contact the shop</Link> and include your order number.</p>
        <Link className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" to="/shop">Back to the shop <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
