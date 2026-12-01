import { EditableInfoPage } from "../Components/sections/EditableInfoPage";
import { VisitOnlyInfoPage } from "../Components/sections/VisitOnlyInfoPage";
import { VISIT_ONLY_MODE } from "../Utils/storefrontMode";

export function FaqPage() {
  if (VISIT_ONLY_MODE) return <VisitOnlyInfoPage kind="faq" />;

  return (
    <EditableInfoPage
      pageKey="faq"
      accordion
      fallback={{
        eyebrow: "QUICK ANSWERS",
        title: "Frequently asked questions",
        intro: "Helpful details about shopping, payment, delivery, and getting support.",
        imageUrl: "",
        sections: [],
      }}
    />
  );
}
