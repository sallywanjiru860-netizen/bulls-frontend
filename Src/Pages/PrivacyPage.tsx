import { EditableInfoPage } from "../Components/sections/EditableInfoPage";

export function PrivacyPage() {
  return (
    <EditableInfoPage
      pageKey="privacy"
      fallback={{
        eyebrow: "CUSTOMER INFORMATION",
        title: "Privacy notice",
        intro: "Information about how this storefront handles customer data.",
        imageUrl: "",
        sections: [],
      }}
    />
  );
}
