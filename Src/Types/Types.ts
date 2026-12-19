export interface Storefront {
  name: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  announcement: string;
  deliveryFeeKes: number;
  freeDeliveryFromKes?: number | null;
  pickupEnabled: boolean;
}

export interface ContentSection {
  heading: string;
  body: string;
}

export interface ContentPage {
  eyebrow: string;
  title: string;
  intro: string;
  imageUrl: string;
  sections: ContentSection[];
}

export interface SiteContent {
  branding: {
    tagline: string;
    logoUrl: string;
    primaryColor: string;
    accentColor: string;
  };
  images: {
    hero: string;
    heroImages?: string[];
    pageHeroImages?: string[];
    shopHero?: string;
    story: string;
    footer: string;
    footerImages?: string[];
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroAccent: string;
    heroEnding: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    spotlightLabel: string;
    spotlightEmptyTitle: string;
    spotlightEmptyText: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredEmptyTitle: string;
    featuredEmptyText: string;
    storyEyebrow: string;
    storyTitle: string;
    storyText: string;
    storyCardTitle: string;
    storyCardText: string;
    differenceEyebrow: string;
    differenceTitle: string;
    differenceAccent: string;
    differenceItems: ContentSection[];
    closingEyebrow: string;
    closingTitle: string;
    closingAccent: string;
    closingCta: string;
    shopEyebrow: string;
    shopTitle: string;
    shopText: string;
    shopSearchText: string;
    shopCategoryText: string;
    shopLoadMore: string;
    shopSearchEmptyTitle: string;
    shopSearchEmptyText: string;
    shopCategoryEmptyTitle: string;
    shopCategoryEmptyText: string;
    shopEmptyTitle: string;
    shopEmptyText: string;
    categoriesEmptyTitle: string;
    categoriesEmptyText: string;
  };
  footer: {
    aboutText: string;
    exploreTitle: string;
    contactTitle: string;
    helpTitle: string;
    connectedTitle: string;
    connectedText: string;
    closingText: string;
  };
  pages: Record<
    "about" | "faq" | "deliveryReturns" | "privacy" | "terms" | "contact" | "categories",
    ContentPage
  >;
}

export interface PaymentOptions {
  mpesa: boolean;
  payOnDelivery: boolean;
}

export interface StorefrontResponse {
  storefront: Storefront;
  siteContent: SiteContent;
  paymentOptions: PaymentOptions;
}

export interface Product {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  sku?: string;
  priceKes: number;
  compareAtPriceKes?: number;
  stockQuantity: number;
  images: string[];
  tags: string[];
  status: "draft" | "active" | "archived";
  featured: boolean;
}

export interface ProductPage {
  items: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "processing"
  | "ready_for_pickup"
  | "shipped"
  | "completed"
  | "cancelled"
  | "expired";

export interface CustomerOrder {
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: "mpesa" | "pay_on_delivery";
  fulfillmentMethod: "delivery" | "pickup";
  items: Array<{
    name: string;
    image?: string;
    unitPriceKes: number;
    quantity: number;
  }>;
  subtotalKes: number;
  deliveryFeeKes: number;
  totalKes: number;
  createdAt: string;
  expiresAt?: string;
  mpesaReceipt?: string;
}

export interface CreateOrderPayload {
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  fulfillment: {
    method: "delivery" | "pickup";
    address: string;
    notes: string;
  };
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  paymentMethod: "mpesa" | "pay_on_delivery";
}

export interface CreatedOrderResponse {
  order: CustomerOrder;
  orderAccessToken: string;
}

export interface WhatsAppOrderPayload {
  name?: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}

export interface WhatsAppOrderResponse {
  whatsappUrl: string;
}

export interface MpesaPromptResponse {
  message: string;
}

export function getProductId(product: Product): string {
  return product._id ?? product.id ?? "";
}
