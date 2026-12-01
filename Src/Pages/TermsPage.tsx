import { EditableInfoPage } from "../Components/sections/EditableInfoPage";

export function TermsPage() {
  return (
    <EditableInfoPage
      pageKey="terms"
      fallback={{
        eyebrow: "SHOPPING INFORMATION",
        title: "Terms of service",
        intro: "Customer information for placing an order.",
        imageUrl: "",
        sections: [],
      }}
    />
  );
}
