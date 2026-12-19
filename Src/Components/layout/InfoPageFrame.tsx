import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../sections/PageHero";

interface InfoPageFrameProps {
  eyebrow: string;
  title: string;
  intro: string;
  imageUrl?: string;
  contentClassName?: string;
  children: ReactNode;
}

export function InfoPageFrame({ eyebrow, title, intro, imageUrl, contentClassName = "", children }: InfoPageFrameProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section className={`info-page-content mx-auto w-[calc(100%-64px)] max-w-[900px] py-[32px] pb-[80px] max-[760px]:w-[calc(100%-32px)] max-[760px]:py-[23px] max-[760px]:pb-[54px] ${contentClassName}`}>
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
        <div className="info-page-body grid gap-4">{children}</div>
      </section>
    </>
  );
}
