import { EditableInfoPage } from "../Components/sections/EditableInfoPage";

export function AboutPage() {
  return (
    <EditableInfoPage
      pageKey="about"
      fallback={{
        eyebrow: "A LITTLE ABOUT US",
        title: "Our story",
        intro: "Discover the collection at your own pace, get clear details before you choose, and reach out to the boutique whenever you need a hand.",
        imageUrl: "",
        sections: [
          {
            heading: "A thoughtful first look",
            body: "Explore product photos, descriptions, prices, and listed availability before deciding what you would like to see.",
          },
          {
            heading: "A more personal way to choose",
            body: "Take your time with the collection and contact the shop if you need help understanding a product or checking current availability.",
          },
          {
            heading: "The boutique experience",
            body: "Visit the shop to see pieces in person. If you have a particular item in mind, contact the boutique before travelling.",
          },
        ],
      }}
    />
  );
}
