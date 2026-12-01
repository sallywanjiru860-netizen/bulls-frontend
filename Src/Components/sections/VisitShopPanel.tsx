import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useStorefront } from "../../Context/StorefrontContext";

export function VisitShopPanel({
  title = "Shop details",
  description,
}: {
  title?: string;
  description?: string;
}) {
  const { data } = useStorefront();
  const store = data?.storefront;
  const whatsapp = store?.whatsapp.replace(/\D/g, "") ?? "";
  const whatsappUrl = /^254[17]\d{8}$/.test(whatsapp)
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello, I’m planning to visit and would like to ask about a product.")}`
    : null;
  const directionsUrl = store?.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`
    : null;

  return (
    <section className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <h2 className="mb-2 font-serif text-xl font-semibold text-[#342d26]">{title}</h2>
      {description && <p className="mb-4 text-sm leading-6 text-slate-600">{description}</p>}
      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="flex items-start gap-3 text-slate-700">
          <MapPin className="mt-0.5 shrink-0 text-[#a77728]" size={18} />
          <span>{store?.address || "Contact the shop for its current address."}</span>
        </div>
        {store?.phone && (
          <a className="flex items-start gap-3 font-semibold text-[#8a642a]" href={`tel:${store.phone}`}>
            <Phone className="mt-0.5 shrink-0" size={18} /> <span>{store.phone}</span>
          </a>
        )}
        {store?.email && (
          <a className="flex items-start gap-3 font-semibold text-[#8a642a]" href={`mailto:${store.email}`}>
            <Mail className="mt-0.5 shrink-0" size={18} /> <span>{store.email}</span>
          </a>
        )}
        {whatsappUrl && (
          <a className="flex items-start gap-3 font-semibold text-[#8a642a]" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle className="mt-0.5 shrink-0" size={18} /> <span>WhatsApp</span>
          </a>
        )}
      </div>
      {directionsUrl && (
        <a
          className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#211d19] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#44382b]"
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get directions <ExternalLink size={14} />
        </a>
      )}
      {!store?.address && !store?.phone && !store?.email && !whatsappUrl && (
        <p className="mb-0 mt-4 text-xs leading-5 text-slate-500">
          Shop contact details are not available right now. Please check back soon.
        </p>
      )}
    </section>
  );
}
