import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { Storefront } from "../../Types/Types";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

type ContactDestination = "whatsapp" | "email";

function getWhatsAppNumber(value: string): string | null {
  const number = value.replace(/\D/g, "");
  return /^254[17]\d{8}$/.test(number) ? number : null;
}

export function ContactExperience({
  eyebrow,
  title,
  intro,
  store,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  store?: Storefront;
}) {
  const [destination, setDestination] = useState<ContactDestination>("whatsapp");
  const [submissionError, setSubmissionError] = useState("");
  const [submissionNotice, setSubmissionNotice] = useState("");
  const whatsAppNumber = store?.whatsapp ? getWhatsAppNumber(store.whatsapp) : null;
  const canSendWhatsApp = Boolean(whatsAppNumber);
  const canSendEmail = Boolean(store?.email);
  const hasContactChannel = canSendWhatsApp || canSendEmail;
  const titleWords = title.trim().split(/\s+/);
  const titleEmphasisStart = Math.max(1, Math.ceil(titleWords.length / 2));
  const titleLead = titleWords.slice(0, titleEmphasisStart).join(" ");
  const titleEmphasis = titleWords.slice(titleEmphasisStart).join(" ");
  const configuredAddress = store?.address.trim();
  const shopAddress = configuredAddress && configuredAddress.toLowerCase() !== "kenya"
    ? configuredAddress
    : null;

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionError("");
    setSubmissionNotice("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [
      `Hello ${store?.name || "Bulls Empire"},`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      `Subject: ${subject || "General enquiry"}`,
      "",
      message,
    ].join("\n");

    const activeDestination =
      destination === "whatsapp" && canSendWhatsApp
        ? "whatsapp"
        : destination === "email" && canSendEmail
          ? "email"
          : canSendWhatsApp
            ? "whatsapp"
            : "email";
    let url: string;
    if (activeDestination === "whatsapp" && whatsAppNumber) {
      url = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(body)}`;
    } else if (activeDestination === "email" && store?.email) {
      const mailSubject = subject || "Enquiry for Bulls Empire";
      url = `mailto:${encodeURIComponent(store.email)}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    } else {
      setSubmissionError("That contact option is unavailable. Choose another option or use the contact details listed here.");
      return;
    }

    const messageWindow = window.open(url, "_blank");
    if (messageWindow) {
      messageWindow.opener = null;
      setSubmissionNotice(
        activeDestination === "whatsapp"
          ? "WhatsApp is open with your message ready to send."
          : "Your email app is open with your message ready to send.",
      );
      return;
    }
    setSubmissionError("Your browser blocked the new window. Allow pop-ups for this site and try again.");
  }

  return (
    <div className="contact-page">
      <header className="contact-page-intro">
        <span className="contact-page-eyebrow">{eyebrow}</span>
        <h1 className="contact-page-title">
          <span>{titleLead}</span>
          {titleEmphasis && <em>{titleEmphasis}</em>}
        </h1>
        <p>{intro}</p>
      </header>

      <section className="contact-page-layout" aria-label="Contact Bulls Empire">
        <aside className="contact-information">
          <section className="contact-information-card" aria-labelledby="official-channels-title">
            <span className="contact-section-kicker">WE’RE EASY TO REACH</span>
            <h2 id="official-channels-title">Official channels</h2>
            <p className="contact-card-intro">Choose the way you’d prefer to talk to the boutique.</p>
            <div className="contact-channel-list">
              {store?.phone && (
                <a className="contact-channel" href={`tel:${store.phone}`}>
                  <span className="contact-channel-icon"><Phone size={19} /></span>
                  <span className="contact-channel-copy">
                    <strong>Telephone</strong>
                    <span>{store.phone}</span>
                  </span>
                  <ArrowUpRight className="contact-channel-arrow" size={17} aria-hidden="true" />
                </a>
              )}
              {store?.email && (
                <a className="contact-channel" href={`mailto:${store.email}`}>
                  <span className="contact-channel-icon"><Mail size={19} /></span>
                  <span className="contact-channel-copy">
                    <strong>Email the shop</strong>
                    <span>{store.email}</span>
                  </span>
                  <ArrowUpRight className="contact-channel-arrow" size={17} aria-hidden="true" />
                </a>
              )}
              {whatsAppNumber && (
                <a
                  className="contact-channel"
                  href={`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent("Hello, I have a question about the shop.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-channel-icon"><MessageCircle size={19} /></span>
                  <span className="contact-channel-copy">
                    <strong>WhatsApp support</strong>
                    <span>Chat with the boutique</span>
                  </span>
                  <ArrowUpRight className="contact-channel-arrow" size={17} aria-hidden="true" />
                </a>
              )}
              {!hasContactChannel && (
                <p className="contact-channel-empty">Contact details are being updated. Please check back soon.</p>
              )}
            </div>
          </section>

          <section className="contact-visit-card" aria-labelledby="visit-details-title">
            <div className="contact-visit-heading">
              <span className="contact-visit-icon"><MapPin size={19} /></span>
              <div>
                <span className="contact-section-kicker">A LITTLE PREPARATION</span>
                <h2 id="visit-details-title">Before you visit</h2>
              </div>
            </div>
            {shopAddress ? (
              <p className="contact-visit-address">{shopAddress}</p>
            ) : (
              <p className="contact-visit-address">Contact us for the current shop address and directions.</p>
            )}
            <ul className="contact-visit-guidance">
              <li><ShieldCheck size={16} /><span>Check that a particular piece is available before travelling.</span></li>
              <li><Clock3 size={16} /><span>Purchases are made in person at the boutique.</span></li>
            </ul>
            {VISIT_ONLY_MODE && (
              <p className="contact-visit-note">Online ordering and delivery are not available.</p>
            )}
          </section>
        </aside>

        <section className="contact-message-card" aria-labelledby="send-message-title">
          <div className="contact-message-heading">
            <span className="contact-section-kicker">WE’RE LISTENING</span>
            <h2 id="send-message-title">Send us a message</h2>
            <p>Tell us what you need and we’ll help you get in touch with the right details.</p>
          </div>

          {hasContactChannel ? (
            <form className="contact-message-form" onSubmit={submitMessage}>
              <div className="contact-form-row">
                <label>
                  Your name <span aria-hidden="true">*</span>
                  <input name="name" autoComplete="name" maxLength={120} required placeholder="e.g. Alex Mwangi" />
                </label>
                <label>
                  Email address <span aria-hidden="true">*</span>
                  <input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
                </label>
              </div>
              <div className="contact-form-row">
                <label>
                  Phone number <small>(optional)</small>
                  <input name="phone" type="tel" autoComplete="tel" maxLength={32} placeholder="+254 700 000 000" />
                </label>
                <label>
                  What can we help with?
                  <select name="subject" defaultValue="Product availability">
                    <option>Product availability</option>
                    <option>Planning a visit</option>
                    <option>Order support</option>
                    <option>Something else</option>
                  </select>
                </label>
              </div>
              <label className="contact-message-field">
                Your message <span aria-hidden="true">*</span>
                <textarea name="message" rows={5} maxLength={2000} required placeholder="How can we help?" />
              </label>
              {canSendWhatsApp && canSendEmail && (
                <fieldset className="contact-send-options">
                  <legend>Continue your message with</legend>
                  <label>
                    <input
                      type="radio"
                      name="destination"
                      value="whatsapp"
                      checked={destination === "whatsapp"}
                      onChange={() => setDestination("whatsapp")}
                    />
                    WhatsApp
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="destination"
                      value="email"
                      checked={destination === "email"}
                      onChange={() => setDestination("email")}
                    />
                    Email
                  </label>
                </fieldset>
              )}
              {submissionError && <p className="contact-form-feedback is-error" role="alert">{submissionError}</p>}
              {submissionNotice && <p className="contact-form-feedback is-success" role="status">{submissionNotice}</p>}
              <button className="contact-submit-button" type="submit">
                <Send size={17} />
                Continue to {destination === "whatsapp" && canSendWhatsApp ? "WhatsApp" : canSendEmail ? "email" : "WhatsApp"}
                <ArrowUpRight size={17} />
              </button>
              <p className="contact-form-footnote">Your message opens in your selected app. It is not sent until you review and send it there.</p>
            </form>
          ) : (
            <p className="contact-channel-empty">The message form is unavailable until the shop adds an email address or WhatsApp number. Please check back soon.</p>
          )}
        </section>
      </section>
    </div>
  );
}
