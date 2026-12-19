import { Link } from "react-router-dom";
import { useStorefront } from "../../Context/StorefrontContext";
import type { ContentPage as ContentPageData } from "../../Types/Types";
import { personalizeSiteText } from "../../Utils/siteContent";
import { resolveMediaUrl } from "../../Api/storefront";
import { ContentPageSections } from "./ContentPageSections";
import { ContactExperience } from "./ContactExperience";
import { StoryExperience } from "./StoryExperience";
import { InfoPageFrame } from "../layout/InfoPageFrame";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

type EditablePageKey =
  | "about"
  | "faq"
  | "deliveryReturns"
  | "privacy"
  | "terms"
  | "contact";

const emptyPage: ContentPageData = {
  eyebrow: "",
  title: "",
  intro: "",
  imageUrl: "",
  sections: [],
};

export function EditableInfoPage({
  pageKey,
  fallback,
  accordion = false,
}: {
  pageKey: EditablePageKey;
  fallback: ContentPageData;
  accordion?: boolean;
}) {
  const { data } = useStorefront();
  const store = data?.storefront;
  const configured = data?.siteContent.pages[pageKey];
  const basePage = configured ?? fallback ?? emptyPage;
  const visitOnlyPage = pageKey === "contact"
    ? {
        ...basePage,
        eyebrow: "A REAL PERSON, A REAL BOUTIQUE",
        title: "Let’s make your visit easy",
        intro: "Questions about a piece or planning a trip to the shop? Reach out first and we’ll help you get the details you need.",
        sections: [
          {
            heading: "Tell us what caught your eye",
            body: "Send the product name or page link and any details that matter to you. It helps us understand exactly which piece you mean.",
          },
          {
            heading: "Check before you set off",
            body: "Availability can change between website updates. Contact the shop to check a particular item and confirm the current address before travelling.",
          },
          {
            heading: "The boutique is where you buy",
            body: "Use this website to browse the collection. Purchases are made in person at the shop; online ordering and delivery are not available.",
          },
        ],
      }
    : pageKey === "about"
      ? {
          ...basePage,
          eyebrow: "A LITTLE ABOUT US",
          title: "Our story",
          intro: `${store?.name || "Bulls Empire"} is a boutique experience that starts online and comes to life in person. Browse at your own pace, then visit the shop to see the pieces and decide what feels right for you.`,
          sections: [
            {
              heading: "A thoughtful first look",
              body: "The online collection gives you a place to explore product photos, descriptions, prices, and listed availability before you make the trip.",
            },
            {
              heading: "A better way to choose",
              body: "Take your time comparing pieces and noting what you would like to see. If a detail or current availability is unclear, contact the shop before travelling.",
            },
            {
              heading: "The boutique is the destination",
              body: "The website is a catalogue for discovery, not an online checkout. Visit the shop to see and purchase items in person; contact us first if you have a particular piece in mind.",
            },
          ],
        }
      : null;
  const page = VISIT_ONLY_MODE && visitOnlyPage ? visitOnlyPage : basePage;
  const format = (text: string) =>
    personalizeSiteText(text, data?.storefront, data?.paymentOptions);

  if (pageKey === "contact") {
    const contactPage = VISIT_ONLY_MODE
      ? {
          ...basePage,
          eyebrow: "GET IN TOUCH",
          title: "We’d love to hear from you.",
          intro: "Questions about a piece, checking what’s in stock, or planning a visit? The Bulls Empire team is here to help.",
        }
      : basePage;
    return (
      <ContactExperience
        eyebrow={format(contactPage.eyebrow)}
        title={format(contactPage.title)}
        intro={format(contactPage.intro)}
        store={store}
      />
    );
  }

  return (
    <InfoPageFrame
      eyebrow={format(page.eyebrow)}
      title={format(page.title)}
      intro={format(page.intro)}
      imageUrl={page.imageUrl ? resolveMediaUrl(page.imageUrl) : undefined}
      contentClassName={pageKey === "about" ? "story-page-content" : undefined}
    >
      {pageKey !== "about" && (
        <ContentPageSections
          accordion={accordion}
          sections={page.sections.map((section) => ({
            heading: format(section.heading),
            body: format(section.body),
          }))}
        />
      )}
      {pageKey === "about" && (
        <StoryExperience
          storeName={store?.name || "Bulls Empire"}
          sections={page.sections.map((section) => ({
            heading: format(section.heading),
            body: format(section.body),
          }))}
        />
      )}
      {(pageKey === "faq" || pageKey === "deliveryReturns" || pageKey === "privacy" || pageKey === "terms") && (
        <p className="m-0 text-center text-xs text-muted">
          Need help? <Link className="font-semibold text-[#8a642a] underline" to="/contact">Contact the shop</Link>.
        </p>
      )}
    </InfoPageFrame>
  );
}
