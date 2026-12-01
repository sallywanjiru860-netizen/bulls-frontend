import { useState, type FormEvent } from "react";
import { ArrowRight, PackageSearch } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getOrderToken } from "../Api/orderSession";
import { InfoPageFrame } from "../Components/layout/InfoPageFrame";

export function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function submitLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const number = orderNumber.trim();
    if (!getOrderToken(number)) {
      setError(
        "We couldn’t find saved tracking access for that order in this browser. Use the browser you ordered with, or contact the shop for help.",
      );
      return;
    }

    setError(null);
    navigate(`/order/${encodeURIComponent(number)}`);
  }

  return (
    <InfoPageFrame
      eyebrow="ORDER UPDATES"
      title="Track your order"
      intro="Enter the order number shown after checkout. For privacy, tracking access is available only in the browser used to place the order."
    >
      <form className="track-order-card [display:grid] [max-width:560px] [gap:15px] [margin-inline:auto] [border:1px_solid_var(--line)] [border-radius:12px] [padding:22px] [background:#fff] [&>_.info-card-icon]:[position:static] [&>_.info-card-icon]:[width:42px] [&>_.info-card-icon]:[height:42px] [&.button]:[justify-self:start] [&>_p]:[margin:0] [&>_p]:[color:#817970] [&>_p]:[font-size:10px] [&>_p]:[line-height:1.5] [&>_a]:[color:#8a642a] [&>_a]:[font-size:10px] [&>_a]:[font-weight:700] [&>_a:hover]:[text-decoration:underline] [&>_a:hover]:[text-underline-offset:3px] max-[760px]:[padding:18px]" onSubmit={submitLookup}>
        <span className="info-card-icon [position:absolute] [top:21px] [left:23px] [display:grid] [width:36px] [height:36px] [place-items:center] [border-radius:50%] [color:#8d6326] [background:#f7ecd9]"><PackageSearch size={20} /></span>
        <label className="field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:#4e463e] [font-size:11px] [font-weight:600] [&>_span]:[display:flex] [&>_span]:[align-items:baseline] [&>_span]:[gap:7px] [&>_span_small]:[color:#9c9389] [&>_span_small]:[font-size:9px] [&>_span_small]:[font-weight:400] [&_input]:[width:100%] [&_input]:[min-height:40px] [&_input]:[border:1px_solid_#e8e1d9] [&_input]:[border-radius:7px] [&_input]:[outline:0] [&_input]:[padding:9px_11px] [&_input]:[color:#302a24] [&_input]:[background:#fff] [&_input]:[font-size:11px] [&_input]:[font-weight:400] [&_input]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[width:100%] [&_textarea]:[min-height:40px] [&_textarea]:[border:1px_solid_#e8e1d9] [&_textarea]:[border-radius:7px] [&_textarea]:[outline:0] [&_textarea]:[padding:9px_11px] [&_textarea]:[color:#302a24] [&_textarea]:[background:#fff] [&_textarea]:[font-size:11px] [&_textarea]:[font-weight:400] [&_textarea]:[transition:border-color_.2s,_box-shadow_.2s] [&_select]:[width:100%] [&_select]:[min-height:40px] [&_select]:[border:1px_solid_#e8e1d9] [&_select]:[border-radius:7px] [&_select]:[outline:0] [&_select]:[padding:9px_11px] [&_select]:[color:#302a24] [&_select]:[background:#fff] [&_select]:[font-size:11px] [&_select]:[font-weight:400] [&_select]:[transition:border-color_.2s,_box-shadow_.2s] [&_textarea]:[min-height:auto] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.5] [&_input:focus]:[border-color:#d2a452] [&_input:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_textarea:focus]:[border-color:#d2a452] [&_textarea:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_select:focus]:[border-color:#d2a452] [&_select:focus]:[box-shadow:0_0_0_3px_#d2a45224] [&_input::placeholder]:[color:#aaa29a] [&_textarea::placeholder]:[color:#aaa29a]">
          <span>Order number</span>
          <input
            value={orderNumber}
            onChange={(event) => {
              setOrderNumber(event.target.value);
              setError(null);
            }}
            required
            maxLength={80}
            autoComplete="off"
            placeholder="For example, the number shown after checkout"
          />
        </label>
        {error && <div className="inline-alert error-alert [display:flex] [align-items:flex-start] [gap:8px] [border:1px_solid] [border-radius:10px] [padding:12px_14px] [font-size:12px] [line-height:1.6] [color:#8e352e] [border-color:#efd0cb] [background:#fff5f3]" role="alert">{error}</div>}
        <button className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" type="submit">
          Find my order <ArrowRight size={16} />
        </button>
        <p>Order tracking is available in the browser used to place the order.</p>
        <Link to="/contact">Need help? Contact the shop.</Link>
      </form>
    </InfoPageFrame>
  );
}
