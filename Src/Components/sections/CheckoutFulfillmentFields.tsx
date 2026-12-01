import { Truck } from "lucide-react";
import type { FulfillmentMethod } from "./CheckoutTypes";

interface CheckoutFulfillmentFieldsProps { method: FulfillmentMethod; address: string; notes: string; pickupEnabled: boolean; onMethodChange: (value: FulfillmentMethod) => void; onAddressChange: (value: string) => void; onNotesChange: (value: string) => void; }

export function CheckoutFulfillmentFields({ method, address, notes, pickupEnabled, onMethodChange, onAddressChange, onNotesChange }: CheckoutFulfillmentFieldsProps) {
  return (
    <section className="checkout-section [border:1px_solid_var(--line)] [border-radius:12px] [padding:23px] [background:#fff] max-[760px]:[padding:17px]">
                          <div className="checkout-section-heading [display:flex] [gap:12px] [margin-bottom:20px] [&>_span]:[display:grid] [&>_span]:[width:26px] [&>_span]:[height:26px] [&>_span]:[flex:0_0_auto] [&>_span]:[place-items:center] [&>_span]:[border-radius:50%] [&>_span]:[color:#795722] [&>_span]:[background:#f7ecd9] [&>_span]:[font-size:10px] [&>_span]:[font-weight:700] [&_h2]:[margin:0_0_4px] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:20px] [&_p]:[margin:0] [&_p]:[color:#8c8379] [&_p]:[font-size:10px]">
                            <span>02</span><div><h2>How would you like it?</h2><p>Choose delivery or collect from the shop.</p></div>
                          </div>
                          <div className="choice-row [display:grid] [grid-template-columns:repeat(2,_1fr)] [gap:10px] [margin-bottom:15px] max-[760px]:[gap:7px]">
                            <label className={`choice-card${method === "delivery" ? " is-selected" : ""}`}>
                              <input type="radio" name="fulfillment" value="delivery" checked={method === "delivery"} onChange={() => onMethodChange("delivery")} />
                              <Truck size={19} /><span><strong>Delivery</strong><small>To your address</small></span>
                            </label>
                            {pickupEnabled && (
                              <label className={`choice-card${method === "pickup" ? " is-selected" : ""}`}>
                                <input type="radio" name="fulfillment" value="pickup" checked={method === "pickup"} onChange={() => onMethodChange("pickup")} />
                                <span className="pickup-pin [color:#a57c40] [font-size:24px]">⌖</span><span><strong>Pickup</strong><small>Collect in person</small></span>
                              </label>
                            )}
                          </div>
                          {method === "delivery" && (
                            <label className="field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:#4e463e] [font-size:11px] [font-weight:600] [&>_span]:[display:flex] [&>_span]:[align-items:baseline] [&>_span]:[gap:7px] [&>_span_small]:[color:#9c9389] [&>_span_small]:[font-size:9px] [&>_span_small]:[font-weight:400] [&_input]:[width:100%] [&_input]:[min-height:40px] [&_input]:[border:1px_solid_#e8e1d9] [&_input]:[border-radius:7px] [&_input]:[outline:0] [&_input]:[padding:9px_11px] [&_input]:[color:#302a24] [&_input]:[background:#fff] [&_input]:[font-size:11px] [&_input]:[font-weight:400] [&_input]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[width:100%] [&_textarea]:[min-height:40px] [&_textarea]:[border:1px_solid_#e8e1d9] [&_textarea]:[border-radius:7px] [&_textarea]:[outline:0] [&_textarea]:[padding:9px_11px] [&_textarea]:[color:#302a24] [&_textarea]:[background:#fff] [&_textarea]:[font-size:11px] [&_textarea]:[font-weight:400] [&_textarea]:[transition:border-color_.2s,_box-shadow_.2s] [&_select]:[width:100%] [&_select]:[min-height:40px] [&_select]:[border:1px_solid_#e8e1d9] [&_select]:[border-radius:7px] [&_select]:[outline:0] [&_select]:[padding:9px_11px] [&_select]:[color:#302a24] [&_select]:[background:#fff] [&_select]:[font-size:11px] [&_select]:[font-weight:400] [&_select]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[min-height:auto] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.5] [&_input:focus]:[border-color:#d2a452] [&_input:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_textarea:focus]:[border-color:#d2a452] [&_textarea:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_select:focus]:[border-color:#d2a452] [&_select:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_input::placeholder]:[color:#aaa29a] [&_textarea::placeholder]:[color:#aaa29a]">
                              <span>Delivery address</span>
                              <textarea value={address} onChange={(event) => onAddressChange(event.target.value)} required maxLength={500} rows={3} placeholder="Town, street, building or landmark" />
                            </label>
                          )}
                          <label className="field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:#4e463e] [font-size:11px] [font-weight:600] [&>_span]:[display:flex] [&>_span]:[align-items:baseline] [&>_span]:[gap:7px] [&>_span_small]:[color:#9c9389] [&>_span_small]:[font-size:9px] [&>_span_small]:[font-weight:400] [&_input]:[width:100%] [&_input]:[min-height:40px] [&_input]:[border:1px_solid_#e8e1d9] [&_input]:[border-radius:7px] [&_input]:[outline:0] [&_input]:[padding:9px_11px] [&_input]:[color:#302a24] [&_input]:[background:#fff] [&_input]:[font-size:11px] [&_input]:[font-weight:400] [&_input]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[width:100%] [&_textarea]:[min-height:40px] [&_textarea]:[border:1px_solid_#e8e1d9] [&_textarea]:[border-radius:7px] [&_textarea]:[outline:0] [&_textarea]:[padding:9px_11px] [&_textarea]:[color:#302a24] [&_textarea]:[background:#fff] [&_textarea]:[font-size:11px] [&_textarea]:[font-weight:400] [&_textarea]:[transition:border-color_.2s,_box-shadow_.2s] [&_select]:[width:100%] [&_select]:[min-height:40px] [&_select]:[border:1px_solid_#e8e1d9] [&_select]:[border-radius:7px] [&_select]:[outline:0] [&_select]:[padding:9px_11px] [&_select]:[color:#302a24] [&_select]:[background:#fff] [&_select]:[font-size:11px] [&_select]:[font-weight:400] [&_select]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[min-height:auto] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.5] [&_input:focus]:[border-color:#d2a452] [&_input:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_textarea:focus]:[border-color:#d2a452] [&_textarea:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_select:focus]:[border-color:#d2a452] [&_select:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_input::placeholder]:[color:#aaa29a] [&_textarea::placeholder]:[color:#aaa29a]">
                            <span>Order note <small>Optional</small></span>
                            <textarea value={notes} onChange={(event) => onNotesChange(event.target.value)} maxLength={500} rows={2} placeholder="Anything we should know?" />
                          </label>
                        </section>
  );
}
