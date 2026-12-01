import { EditableInfoPage } from "../Components/sections/EditableInfoPage";
import { VisitOnlyInfoPage } from "../Components/sections/VisitOnlyInfoPage";
import { VISIT_ONLY_MODE } from "../Utils/storefrontMode";

export function DeliveryReturnsPage() {
  if (VISIT_ONLY_MODE) return <VisitOnlyInfoPage kind="visit" />;

  return (
    <EditableInfoPage
      pageKey="deliveryReturns"
      fallback={{
        eyebrow: "ORDER FULFILMENT",
        title: "Delivery & returns",
        intro: "Details about delivery, pickup, and returns.",
        imageUrl: "",
        sections: [],
      }}
    />
  );
}
