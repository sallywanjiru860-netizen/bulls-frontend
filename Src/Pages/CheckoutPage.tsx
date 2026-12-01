import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  MessageCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createOrder, createWhatsAppOrder, requestMpesaPayment } from "../Api/orders";
import { setOrderToken } from "../Api/orderSession";
import { useCart } from "../Context/CartContext";
import { useStorefront } from "../Context/StorefrontContext";
import { getProductId } from "../Types/Types";
import type { CreateOrderPayload } from "../Types/Types";
import { formatKes } from "../Utils/formatKes";
import type { FulfillmentMethod, PaymentChoice } from "../Components/sections/CheckoutTypes";
import { CheckoutContactFields } from "../Components/sections/CheckoutContactFields";
import { CheckoutFulfillmentFields } from "../Components/sections/CheckoutFulfillmentFields";
import { CheckoutOrderSummary } from "../Components/sections/CheckoutOrderSummary";
import { CheckoutPaymentOptions } from "../Components/sections/CheckoutPaymentOptions";

export function CheckoutPage() {
  const { lines, subtotalKes, clearCart } = useCart();
  const { data } = useStorefront();
  const navigate = useNavigate();
  const store = data?.storefront;
  const payments = data?.paymentOptions;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<FulfillmentMethod>("delivery");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentChoice>("pay_on_delivery");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const freeDelivery = store?.freeDeliveryFromKes;
  const deliveryFee =
    method === "delivery" && !(freeDelivery != null && subtotalKes >= freeDelivery)
      ? store?.deliveryFeeKes ?? 0
      : 0;
  const total = subtotalKes + deliveryFee;

  async function submitCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const payload: CreateOrderPayload = {
        customer: { name, email, phone },
        fulfillment: { method, address: method === "delivery" ? address : "", notes },
        items: lines.map(({ product, quantity }) => ({
          productId: getProductId(product),
          quantity,
        })),
        paymentMethod,
      };
      const result = await createOrder(payload);
      setOrderToken(result.order.orderNumber, result.orderAccessToken);
      clearCart();

      let notice: string | undefined;
      if (paymentMethod === "mpesa") {
        try {
          const prompt = await requestMpesaPayment(
            result.order.orderNumber,
            result.orderAccessToken,
            phone,
          );
          notice = prompt.message;
        } catch (paymentError) {
          notice =
            paymentError instanceof Error
              ? `Your order is saved, but the M-Pesa prompt could not be sent: ${paymentError.message}`
              : "Your order is saved, but the M-Pesa prompt could not be sent.";
        }
      }

      navigate(`/order/${encodeURIComponent(result.order.orderNumber)}`, {
        state: { notice },
      });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not place your order. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function orderOnWhatsApp() {
    setError(null);
    setBusy(true);
    try {
      const result = await createWhatsAppOrder({
        name: name.trim() || undefined,
        items: lines.map(({ product, quantity }) => ({
          productId: getProductId(product),
          quantity,
        })),
      });
      window.location.assign(result.whatsappUrl);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not prepare your WhatsApp order.",
      );
      setBusy(false);
    }
  }

  if (lines.length === 0) {
    return (
      <section className="container empty-checkout [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [display:grid] [min-height:65vh] [place-items:center]">
        <div className="empty-state [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [color:#80776e] [text-align:center] [&>_svg]:[color:#b2894b] [&_h1]:[margin:13px_0_6px] [&_h1]:[color:var(--ink)] [&_h1]:[font-family:var(--serif)] [&_h3]:[margin:13px_0_6px] [&_h3]:[color:var(--ink)] [&_h3]:[font-family:var(--serif)] [&_p]:[max-width:270px] [&_p]:[margin:0_0_18px] [&_p]:[color:#817970] [&_p]:[font-size:12px] [&_p]:[line-height:1.6] [&.button]:[margin-top:2px]">
          <LockKeyhole size={27} />
          <h1>Your bag is empty</h1>
          <p>Add a few pieces before checking out.</p>
          <Link className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" to="/shop">Explore the collection</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page container [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [padding-block:44px_75px] max-[760px]:[padding-block:29px_45px]">
      <div className="checkout-title [margin-bottom:25px] [&.subtle-link]:[margin-bottom:23px] [&_h1]:[margin:5px_0_0] [&_h1]:[font-family:var(--serif)] [&_h1]:[font-size:40px] [&_h1]:[letter-spacing:-.04em] max-[760px]:[&_h1]:[font-size:34px]">
        <Link className="subtle-link [display:inline-flex] [align-items:center] [gap:8px] [color:#62594f] [font-size:12px] [font-weight:700] [transition:color_.2s] [&:hover]:[color:#b27b27]" to="/shop"><ArrowLeft size={15} /> Continue shopping</Link>
        <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">A FEW DETAILS AND YOU’RE DONE</span>
        <h1>Checkout</h1>
      </div>
      <div className="checkout-grid [display:grid] [grid-template-columns:minmax(0,_1.35fr)_minmax(280px,_.75fr)] [align-items:start] [gap:28px] max-[1020px]:[grid-template-columns:minmax(0,_1.1fr)_minmax(260px,_.8fr)] max-[1020px]:[gap:18px] max-[760px]:[grid-template-columns:1fr]">
        <form className="checkout-form [display:grid] [gap:18px]" onSubmit={submitCheckout}>
                    <CheckoutContactFields name={name} phone={phone} email={email} onNameChange={setName} onPhoneChange={setPhone} onEmailChange={setEmail} />

                    <CheckoutFulfillmentFields method={method} address={address} notes={notes} pickupEnabled={store?.pickupEnabled ?? false} onMethodChange={setMethod} onAddressChange={setAddress} onNotesChange={setNotes} />

                    <CheckoutPaymentOptions payments={payments} paymentMethod={paymentMethod} onPaymentMethodChange={setPaymentMethod} />
          {error && <div className="inline-alert error-alert [display:flex] [align-items:flex-start] [gap:8px] [border:1px_solid] [border-radius:10px] [padding:12px_14px] [font-size:12px] [line-height:1.6] [color:#8e352e] [border-color:#efd0cb] [background:#fff5f3]" role="alert">{error}</div>}
          <button type="submit" className="button button-dark button-full checkout-submit [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)] [width:100%] [min-height:48px]" disabled={busy}>
            {busy ? "Placing your order…" : `Place order · ${formatKes(total)}`}
            {!busy && <ArrowRight size={17} />}
          </button>
          <p className="checkout-secure-note [display:flex] [align-items:center] [justify-content:center] [gap:6px] [margin:-7px_0_0] [color:#8c8379] [font-size:9px]"><LockKeyhole size={13} /> Your order total is calculated securely by the shop.</p>
          <p className="m-0 text-center text-[10px] leading-[1.6] text-[#817970]">
            Check your items and delivery charge before placing the order.{" "}
            <Link className="font-semibold text-[#8a642a] underline underline-offset-2" to="/delivery-returns">Delivery details</Link>
            {" "}·{" "}
            <Link className="font-semibold text-[#8a642a] underline underline-offset-2" to="/privacy">Privacy notice</Link>
          </p>
          <button type="button" className="whatsapp-order-link [display:inline-flex] [align-items:center] [justify-content:center] [gap:7px] [border:0] [color:#417254] [background:transparent] [font-size:11px] [font-weight:600] [&:hover]:[text-decoration:underline]" onClick={orderOnWhatsApp} disabled={busy}>
            <MessageCircle size={16} /> Prefer to order by WhatsApp?
          </button>
        </form>

          <CheckoutOrderSummary lines={lines} subtotalKes={subtotalKes} deliveryFee={deliveryFee} total={total} freeDelivery={freeDelivery} method={method} />
      </div>
    </section>
  );
}
