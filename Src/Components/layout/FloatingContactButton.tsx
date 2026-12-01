import { MessageCircle } from "lucide-react";

export function FloatingContactButton({ href }: { href: string | null }) {
  if (!href) return null;

  const external = href.startsWith("https://");

  return (
    <a
      className="floating-service [position:fixed] [z-index:15] [right:20px] [bottom:20px] [display:flex] [align-items:center] [gap:7px] [border:1px_solid_#e8dfd3] [border-radius:999px] [padding:10px_13px] [color:#41382b] [background:#fffefa] [box-shadow:0_5px_18px_#24190c1a] [font-size:10px] [font-weight:700] [&_svg]:[color:#bd842f] max-[760px]:[right:11px] max-[760px]:[bottom:11px] max-[760px]:[padding:8px_10px] max-[760px]:[font-size:9px]"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-label="Contact the shop"
    >
      <MessageCircle size={17} />
      <span>Contact the shop</span>
    </a>
  );
}
