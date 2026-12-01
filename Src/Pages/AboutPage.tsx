import { EditableInfoPage } from "../Components/sections/EditableInfoPage";

export function AboutPage() {
  return (
    <EditableInfoPage
      pageKey="about"
      fallback={{
        eyebrow: "A LITTLE ABOUT US",
        title: "Our story",
        intro: "A considered collection for the way you live, with a simple online experience and help from the shop when you need it.",
        imageUrl: "",
        sections: [],
      }}
    />
  );
}
