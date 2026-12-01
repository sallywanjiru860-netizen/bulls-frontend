import type { ContentSection } from "../../Types/Types";

export function ContentPageSections({
  sections,
  accordion = false,
}: {
  sections: ContentSection[];
  accordion?: boolean;
}) {
  if (accordion) {
    return (
      <div className="grid gap-[9px]">
        {sections.map((section) => (
          <details
            key={section.heading}
            className="rounded-[10px] border border-line bg-white px-[17px] [&_summary]:cursor-pointer [&_summary]:py-[17px] [&_summary]:font-serif [&_summary]:text-base [&_summary]:font-semibold [&_summary]:text-[#342d26] [&_p]:whitespace-pre-line [&_p]:border-t [&_p]:border-line [&_p]:py-3 [&_p]:text-[11px] [&_p]:leading-[1.7] [&_p]:text-muted"
          >
            <summary>{section.heading}</summary>
            <p>{section.body}</p>
          </details>
        ))}
      </div>
    );
  }

  return (
    <>
      {sections.map((section) => (
        <article
          key={section.heading}
          className="info-card [border:1px_solid_var(--line)] [border-radius:12px] [padding:21px_23px] [background:#fff] [&_h2]:[margin:0_0_9px] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:20px] [&_h2]:[letter-spacing:-.02em] [&_p]:[margin:0] [&_p]:[color:#756d64] [&_p]:[font-size:12px] [&_p]:[line-height:1.7] [&_p]:[white-space:pre-line]"
        >
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </article>
      ))}
    </>
  );
}
