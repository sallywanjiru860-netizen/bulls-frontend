import { Smartphone } from "lucide-react";
import type { PaymentOptions } from "../../Types/Types";
import type { PaymentChoice } from "./CheckoutTypes";

interface CheckoutPaymentOptionsProps { payments: PaymentOptions | undefined; paymentMethod: PaymentChoice; onPaymentMethodChange: (value: PaymentChoice) => void; }

export function CheckoutPaymentOptions({ payments, paymentMethod, onPaymentMethodChange }: CheckoutPaymentOptionsProps) {
  return (
    <section className="checkout-section [border:1px_solid_var(--line)] [border-radius:12px] [padding:23px] [background:#fff] max-[760px]:[padding:17px]">
                          <div className="checkout-section-heading [display:flex] [gap:12px] [margin-bottom:20px] [&>_span]:[display:grid] [&>_span]:[width:26px] [&>_span]:[height:26px] [&>_span]:[flex:0_0_auto] [&>_span]:[place-items:center] [&>_span]:[border-radius:50%] [&>_span]:[color:#795722] [&>_span]:[background:#f7ecd9] [&>_span]:[font-size:10px] [&>_span]:[font-weight:700] [&_h2]:[margin:0_0_4px] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:20px] [&_p]:[margin:0] [&_p]:[color:#8c8379] [&_p]:[font-size:10px]">
                            <span>03</span><div><h2>Payment</h2><p>Choose a payment option.</p></div>
                          </div>
                          <div className="payment-options [display:grid] [gap:9px]">
                            {payments?.mpesa && (
                              <label className={`payment-option${paymentMethod === "mpesa" ? " is-selected" : ""}`}>
                                <input type="radio" name="payment" value="mpesa" checked={paymentMethod === "mpesa"} onChange={() => onPaymentMethodChange("mpesa")} />
                                <span className="payment-icon mpesa-mark [display:grid] [width:36px] [height:36px] [flex:0_0_auto] [place-items:center] [border-radius:50%] [color:#735722] [background:#f7eddd] [color:#19875b] [font-size:14px] [font-weight:800] [font-style:italic]">M</span>
                                <span><strong>M-Pesa</strong><small>We’ll send a payment prompt to your phone.</small></span>
                                <span className="payment-check [width:15px] [height:15px] [margin-left:auto] [border:1px_solid_#d7cfc4] [border-radius:50%]" />
                              </label>
                            )}
                            {payments?.payOnDelivery && (
                              <label className={`payment-option${paymentMethod === "pay_on_delivery" ? " is-selected" : ""}`}>
                                <input type="radio" name="payment" value="pay_on_delivery" checked={paymentMethod === "pay_on_delivery"} onChange={() => onPaymentMethodChange("pay_on_delivery")} />
                                <span className="payment-icon [display:grid] [width:36px] [height:36px] [flex:0_0_auto] [place-items:center] [border-radius:50%] [color:#735722] [background:#f7eddd]"><Smartphone size={19} /></span>
                                <span><strong>Pay on delivery / pickup</strong><small>Payment is confirmed with the shop.</small></span>
                                <span className="payment-check [width:15px] [height:15px] [margin-left:auto] [border:1px_solid_#d7cfc4] [border-radius:50%]" />
                              </label>
                            )}
                            {!payments?.mpesa && (
                              <p className="form-hint [margin:3px_0] [color:#80776e] [font-size:10px] [line-height:1.5]">M-Pesa checkout is not available yet. You can still order via WhatsApp or pay on delivery.</p>
                            )}
                          </div>
                        </section>
  );
}
