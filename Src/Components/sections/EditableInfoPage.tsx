import { ArrowRight, ClipboardList, HelpCircle, Mail, MapPin, MessageCircle, Phone, ShoppingBag, Sparkles, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useStorefront } from "../../Context/StorefrontContext";
import type { ContentPage as ContentPageData } from "../../Types/Types";
import { personalizeSiteText } from "../../Utils/siteContent";
import { resolveMediaUrl } from "../../Api/storefront";
import { ContentPageSections } from "./ContentPageSections";
import { InfoPageFrame } from "../layout/InfoPageFrame";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

type EditablePageKey =
  | "about"
  | "faq"
  | "deliveryReturns"
  | "privacy"
  | "terms"
  | "contact";

const emptyPage: ContentPageData = {
  eyebrow: "",
  title: "",
  intro: "",
  imageUrl: "",
  sections: [],
};

export function EditableInfoPage({
  pageKey,
  fallback,
  accordion = false,
}: {
  pageKey: EditablePageKey;
  fallback: ContentPageData;
  accordion?: boolean;
}) {
  const { data } = useStorefront();
  const store = data?.storefront;
  const configured = data?.siteContent.pages[pageKey];
  const basePage = configured ?? fallback ?? emptyPage;
  const visitOnlyPage = pageKey === "contact"
    ? {
        ...basePage,
        eyebrow: "PLAN A VISIT",
        title: "Visit or contact the shop",
        intro: "Browse the collection online, then come to the boutique to view and purchase items in person.",
        sections: [
          {
            heading: "Check availability",
            body: "Stock can change. If you have a particular piece in mind, contact us with its name or product link before travelling.",
          },
          {
            heading: "Find the shop",
            body: "Use the address and contact options below for directions or help planning your visit.",
          },
        ],
      }
    : pageKey === "about"
      ? {
          ...basePage,
          eyebrow: "A LITTLE ABOUT US",
          title: store?.name ? `Welcome to ${store.name}` : "Our story",
          intro: "Use our website to discover the collection, then visit the boutique to see and purchase pieces in person.",
          sections: [
            {
              heading: "Explore the collection",
              body: "Browse product photos, prices, descriptions, and listed availability online to find pieces you would like to see.",
            },
            {
              heading: "Buy in person",
              body: "This website is for visibility and browsing only. The shop does not accept online orders or offer delivery; purchases are made in person at the boutique.",
            },
            {
              heading: "Plan your visit",
              body: store?.address
                ? `Find us at ${store.address}. Contact the shop before travelling to confirm a particular item's availability.`
                : "Contact the shop for its address and to confirm a particular item's availability before travelling.",
            },
          ],
        }
      : null;
  const page = VISIT_ONLY_MODE && visitOnlyPage ? visitOnlyPage : basePage;
  const format = (text: string) =>
    personalizeSiteText(text, data?.storefront, data?.paymentOptions);
  const whatsapp = store?.whatsapp.replace(/\D/g, "") ?? "";
  const whatsappUrl = /^254[17]\d{8}$/.test(whatsapp)
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I have a question about the shop.")}`
    : null;

  return (
    <InfoPageFrame
      eyebrow={format(page.eyebrow)}
      title={format(page.title)}
      intro={format(page.intro)}
      imageUrl={page.imageUrl ? resolveMediaUrl(page.imageUrl) : undefined}
    >
      <ContentPageSections
        accordion={accordion}
        sections={page.sections.map((section) => ({
          heading: format(section.heading),
          body: format(section.body),
        }))}
      />
      {pageKey === "contact" && (
        <>
          <section className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-3 rounded-xl border border-line bg-white p-5">
              {store?.phone && (
                <a className="flex items-center gap-3 text-sm font-semibold text-[#8a642a]" href={`tel:${store.phone}`}>
                  <Phone size={18} /> <span>{store.phone}</span>
                </a>
              )}
              {store?.email && (
                <a className="flex items-center gap-3 text-sm font-semibold text-[#8a642a]" href={`mailto:${store.email}`}>
                  <Mail size={18} /> <span>{store.email}</span>
                </a>
              )}
              {whatsappUrl && (
                <a className="flex items-center gap-3 text-sm font-semibold text-[#8a642a]" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} /> <span>Message us on WhatsApp</span>
                </a>
              )}
              {!store?.phone && !store?.email && !whatsappUrl && (
                <p className="m-0 text-sm leading-6 text-slate-600">
                  Contact options are being updated. Please check back soon.
                </p>
              )}
            </div>
            <div className="rounded-xl border border-line bg-white p-5">
              {store?.address ? (
                <p className="m-0 flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <MapPin className="mt-1 shrink-0" size={18} /> <span>{store.address}</span>
                </p>
              ) : (
                <p className="m-0 flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <MapPin className="mt-1 shrink-0" size={18} /> <span>Contact the shop to confirm the current visit or collection address.</span>
                </p>
              )}
            </div>
          </section>
          <section className="rounded-xl border border-line bg-[#fffdfa] p-5 sm:p-6">
            <h2 className="mb-2 font-serif text-xl font-semibold text-[#342d26]">How can we help?</h2>
            <p className="mb-4 text-sm leading-6 text-slate-600">
              For product questions, include the item name or a link to it and tell us what you’d like to know. Check availability before travelling. Please never send your password or payment PIN.
            </p>
            <div className={`grid gap-3 ${VISIT_ONLY_MODE ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
              {!VISIT_ONLY_MODE && (
                <Link className="flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-[#342d26] transition-colors hover:border-[#d7b678]" to="/track-order">
                  <ClipboardList className="mt-0.5 shrink-0 text-[#a77728]" size={18} />
                  <span><strong className="block text-sm">Track an order</strong><small className="mt-1 block text-xs leading-5 text-slate-600">Check the latest status of an existing order.</small></span>
                </Link>
              )}
              <Link className="flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-[#342d26] transition-colors hover:border-[#d7b678]" to="/delivery-returns">
                {VISIT_ONLY_MODE
                  ? <MapPin className="mt-0.5 shrink-0 text-[#a77728]" size={18} />
                  : <Truck className="mt-0.5 shrink-0 text-[#a77728]" size={18} />}
                <span>
                  <strong className="block text-sm">{VISIT_ONLY_MODE ? "Plan your visit" : "Delivery & returns"}</strong>
                  <small className="mt-1 block text-xs leading-5 text-slate-600">
                    {VISIT_ONLY_MODE ? "See visit and availability guidance." : "Review delivery, collection, and return guidance."}
                  </small>
                </span>
              </Link>
              <Link className="flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-[#342d26] transition-colors hover:border-[#d7b678]" to="/faq">
                <HelpCircle className="mt-0.5 shrink-0 text-[#a77728]" size={18} />
                <span><strong className="block text-sm">Frequently asked questions</strong><small className="mt-1 block text-xs leading-5 text-slate-600">Find answers to common shopping questions.</small></span>
              </Link>
            </div>
          </section>
        </>
      )}
      {pageKey === "about" && (
        <section className="rounded-2xl border border-[#eee5d9] bg-[linear-gradient(125deg,#fbf7f0,#fffdfa)] p-6 sm:p-8">
          <div className="mx-auto max-w-[620px] text-center">
            <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">A THOUGHTFUL WAY TO SHOP</span>
            <h2 className="mb-2 mt-2 font-serif text-2xl font-semibold tracking-[-.03em] text-[#342d26]">
              Good shopping should feel personal and easy.
            </h2>
            <p className="mb-0 text-sm leading-6 text-slate-600">
              Explore at your own pace, get clear details before you choose, and reach out to the boutique whenever you need a hand.
            </p>
          </div>
          <div className="mx-auto mt-6 grid max-w-[850px] gap-3 sm:grid-cols-3">
            <article className="rounded-xl border border-line bg-white p-4">
              <Sparkles className="mb-3 text-[#a77728]" size={20} />
              <h3 className="mb-1 font-serif text-base font-semibold text-[#342d26]">Explore the edit</h3>
              <p className="m-0 text-xs leading-5 text-slate-600">Browse the collection, search for what you have in mind, and filter by category.</p>
            </article>
            <article className="rounded-xl border border-line bg-white p-4">
              <ShoppingBag className="mb-3 text-[#a77728]" size={20} />
              <h3 className="mb-1 font-serif text-base font-semibold text-[#342d26]">Choose with clarity</h3>
              <p className="m-0 text-xs leading-5 text-slate-600">Review product details, prices, and availability before placing your order.</p>
            </article>
            <article className="rounded-xl border border-line bg-white p-4">
              <MessageCircle className="mb-3 text-[#a77728]" size={20} />
              <h3 className="mb-1 font-serif text-base font-semibold text-[#342d26]">Get personal help</h3>
              <p className="m-0 text-xs leading-5 text-slate-600">Contact the boutique with questions about a piece or an order.</p>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gold-bright px-5 text-sm font-bold text-ink" to="/shop">
              Explore the collection <ArrowRight size={15} />
            </Link>
            <Link className="inline-flex min-h-[42px] items-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-[#5b5146] hover:border-[#d7b678]" to="/contact">
              Contact the shop
            </Link>
          </div>
        </section>
      )}
      {(pageKey === "faq" || pageKey === "deliveryReturns" || pageKey === "privacy" || pageKey === "terms") && (
        <p className="m-0 text-center text-xs text-muted">
          Need help? <Link className="font-semibold text-[#8a642a] underline" to="/contact">Contact the shop</Link>.
        </p>
      )}
    </InfoPageFrame>
  );
}
