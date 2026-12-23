import { AUDIT, COMMISSION, enquiryServices as s } from "./services";

/**
 * PRICES
 * The one file to edit when a price changes. US dollars. Every figure is a starting price.
 * Set on 23 December 2026 after comparing published prices of other Shopify freelancers and small studios.
 */
export type Price = { name: string; price: string; unit?: string; text: string; items?: string[]; service: string };

export const builds: Price[] = [
  { name: "Store Setup", price: "$499", text: "A tidy new store, ready to take its first order.", service: s[0],
    items: ["Free Shopify theme in your brand colours", "Up to 20 products added", "Payments, shipping and policy pages", "Menus and contact page", "Checked on phone and desktop"] },
  { name: "Full Store Build", price: "$1,200", text: "A store designed around your brand and your products.", service: s[0],
    items: ["Everything in Store Setup", "Custom homepage and product page design", "Up to 50 products added", "Reviews and email apps connected", "Search titles and descriptions"] },
  { name: "Store Redesign", price: "$1,450", text: "A better version of the store you already have.", service: s[1],
    items: ["A review of your current store", "New homepage, collection and product pages", "Easier menus and mobile layout", "Built on a copy, so your store stays open", "Your products and orders stay as they are"] },
];

export const jobs: Price[] = [
  { name: "Bug fix", price: "$45", text: "One problem, traced and repaired.", service: s[3] },
  { name: "Speed clean-up", price: "$100", text: "Lighter images and fewer needless scripts.", service: s[4] },
  { name: "Theme customisation", price: "$240", text: "New sections or layouts your theme lacks.", service: s[2] },
  { name: "Shopify SEO setup", price: "$300", text: "Titles, descriptions, links and technical checks.", service: s[6] },
  { name: "App setup", price: "$150", text: "One app installed, styled and tested.", service: s[7] },
  { name: "Automated email", price: "$150", unit: "a flow", text: "Such as a welcome series or cart reminder.", service: s[8] },
  { name: "Product upload", price: "$2", unit: "a product", text: "From the photos and details you send.", service: s[5] },
  { name: "Banners and graphics", price: "$20", unit: "a design", text: "For your store, posts or a sale.", service: s[10] },
];

export const monthly: Price[] = [
  { name: "Store care", price: "$199", text: "Four hours of updates, fixes and checks each month.", service: s[9] },
  { name: "Social media", price: "$399", text: "Two platforms and 12 posts, designed, captioned and published.", service: s[12] },
  { name: "Email marketing", price: "$500", text: "Four campaigns, written, designed, sent and reported.", service: s[13] },
];

export const others = [
  { name: "Store audit", price: "Free", text: "Send your store link. I'll tell you what to fix first.", button: "Get My Free Audit", service: AUDIT },
  { name: "Commission", price: "A share of sales", text: "Pay an agreed percentage instead of a fixed price, in writing before I start.", button: "Ask About Commission", service: COMMISSION },
];

export const priceFaqs = [
  { q: "Why do the prices say “from”?", a: "Because no two stores are the same. The amount shown covers what is listed. If your project needs more, I tell you the full price before you decide." },
  { q: "What is not included?", a: "Your Shopify plan, domain, paid themes, app subscriptions and advertising spend. You pay those directly, and I tell you about any cost before you commit to it." },
  { q: "Can the price change after we agree it?", a: "Not for the work we agreed. If you add something that takes significant time, I tell you what it costs before going ahead." },
  { q: "Can I combine services?", a: "Yes. Tell me everything you need in one message and I will price it together." },
  { q: "My budget is smaller than this. Can you still help?", a: "Ask me. I can often suggest a smaller first step that fixes the most important thing." },
];
