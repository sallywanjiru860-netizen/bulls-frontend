import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface InfoPageFrameProps {
  eyebrow: string;
  title: string;
  intro: string;
  imageUrl?: string;
  children: ReactNode;
}

export function InfoPageFrame({ eyebrow, title, intro, imageUrl, children }: InfoPageFrameProps) {
  return (
    <section className="mx-auto w-[calc(100%-64px)] max-w-[900px] py-[25px] pb-[75px] max-[760px]:w-[calc(100%-32px)]">
      <nav
        className="flex items-center gap-2 pb-[27px] text-[10px] text-[#8a8177] [&_a:hover]:text-[#ae7a29] [&_span:last-child]:font-semibold [&_span:last-child]:text-[#3d352c]"
        aria-label="Breadcrumb"
      >
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
      </nav>
      {imageUrl && (
        <div className="mb-7 max-h-[360px] overflow-hidden rounded-2xl bg-[#f2efeb]">
          <img src={imageUrl} alt="" className="max-h-[360px] w-full object-cover" />
        </div>
      )}
      <header className="mx-auto mb-[30px] max-w-[690px] text-center">
        <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{eyebrow}</span>
        <h1 className="mb-[10px] mt-[7px] font-serif text-[clamp(35px,5vw,49px)] font-semibold tracking-[-.05em]">
          {title}
        </h1>
        <p className="m-0 text-[13px] leading-[1.7] text-muted">{intro}</p>
      </header>
      <div className="grid gap-[13px]">{children}</div>
    </section>
  );
}
