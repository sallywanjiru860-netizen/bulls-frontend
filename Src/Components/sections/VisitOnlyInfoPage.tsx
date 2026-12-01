import { InfoPageFrame } from "../layout/InfoPageFrame";
import { ContentPageSections } from "./ContentPageSections";
import { VisitShopPanel } from "./VisitShopPanel";

type VisitInfoKind = "faq" | "visit";

const pageContent: Record<
  VisitInfoKind,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: Array<{ heading: string; body: string }>;
  }
> = {
  faq: {
    eyebrow: "QUICK ANSWERS",
    title: "Shopping in person",
    intro: "Browse the collection online, then visit the boutique to see and purchase items in person.",
    sections: [
      {
        heading: "Can I buy through the website?",
        body: "No. The website is a catalogue for visibility and browsing only. Purchases are made in person at the shop.",
      },
      {
        heading: "How do I check if an item is available?",
        body: "Availability can change. Contact the shop with the product name or link before making a trip.",
      },
      {
        heading: "Where is the shop?",
        body: "See the address and contact options below. If you need help finding the boutique, contact the shop before travelling.",
      },
    ],
  },
  visit: {
    eyebrow: "IN-PERSON SHOPPING",
    title: "Visit the shop",
    intro: "Use the website to discover pieces and check their details. To view or purchase an item, please come to the boutique in person.",
    sections: [
      {
        heading: "Browse before you visit",
        body: "Explore product photos, prices, descriptions, and listed availability online, then visit the shop to see items in person.",
      },
      {
        heading: "No delivery service",
        body: "The shop does not offer delivery. All purchases must be made and collected in person at the boutique.",
      },
      {
        heading: "Check availability first",
        body: "Stock may change between website updates. Contact the shop with the product name or link before travelling if you have a particular item in mind.",
      },
    ],
  },
};

export function VisitOnlyInfoPage({ kind }: { kind: VisitInfoKind }) {
  const content = pageContent[kind];

  return (
    <InfoPageFrame
      eyebrow={content.eyebrow}
      title={content.title}
      intro={content.intro}
    >
      <ContentPageSections sections={content.sections} />
      <VisitShopPanel />
    </InfoPageFrame>
  );
}
