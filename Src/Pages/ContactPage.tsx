import { EditableInfoPage } from "../Components/sections/EditableInfoPage";

export function ContactPage() {
  return (
    <EditableInfoPage
      pageKey="contact"
      fallback={{
        eyebrow: "WE’RE HERE TO HELP",
        title: "Contact the shop",
        intro: "Need help choosing a piece or have a question about an order? Get in touch with the boutique.",
        imageUrl: "",
        sections: [
          {
            heading: "Product questions and availability",
            body: "Send the product name or page link and tell us what you would like to know. Stock can change, so contact the shop to check availability before travelling.",
          },
          {
            heading: "Order support",
            body: "For help with an existing order, include the order number and the phone number used at checkout. Never send your password or payment PIN.",
          },
          {
            heading: "Delivery and returns",
            body: "For delivery costs, collection options, or an exchange, include your delivery area and order number. Review the Delivery & Returns page for current guidance.",
          },
          {
            heading: "Plan a visit",
            body: "Contact the shop before travelling or arranging collection so the address and current availability can be confirmed.",
          },
        ],
      }}
    />
  );
}
