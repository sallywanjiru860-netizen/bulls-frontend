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
            heading: "Talk to us",
            body: "Reach us by phone, email, or WhatsApp for questions about products, availability, current offers, or a recent order.",
          },
          {
            heading: "What to include",
            body: "Please share your order number for order enquiries, or the product name and size or colour for product questions. A clear photo or screenshot is useful when reporting an issue.",
          },
          {
            heading: "Delivery and returns",
            body: "For delivery costs, collection options, return eligibility, or an exchange, include your delivery area and order number. You can also review the Delivery & Returns page for available guidance.",
          },
          {
            heading: "Visit or collect",
            body: "Contact the shop before travelling or arranging collection so the address and current availability can be confirmed.",
          },
        ],
      }}
    />
  );
}
