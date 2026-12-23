/**
 * The one file to edit for names, contact details and links.
 * Everything on the site reads from here.
 */
export const site = {
  name: "Bibloom",
  positioning: "Shopify & E-commerce Solutions",
  tagline: "Helping your store bloom",

  /** TODO: add the founder's full name. While empty, the site says "Founder of Bibloom". */
  founderName: "",

  email: "bibloom.co@gmail.com",
  whatsappNumber: "2348131878510",
  whatsappDisplay: "+234 813 187 8510",
  whatsappMessage:
    "Hello Bibloom, I found your website and I would like to discuss some help with my online store. My store or business is: ",

  /** TODO: set your real domain here and in VITE_SITE_URL. Used for the sitemap, canonical links and share previews. */
  url: (import.meta.env?.VITE_SITE_URL as string | undefined) ?? "https://bibloom.example",

  /** Add real profiles only, e.g. { label: "Instagram", href: "https://instagram.com/..." }. Empty = hidden. */
  socials: [] as { label: string; href: string }[],
};

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject = "Project enquiry", body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** Options in the enquiry form. Change the budget bands to suit your pricing and currency. */
export const budgets = [
  "Not sure yet, please advise",
  "Under $300",
  "$300 to $750",
  "$750 to $1,500",
  "$1,500 to $3,000",
  "Over $3,000",
];
export const timelines = [
  "Urgent, something is broken",
  "Within 2 weeks",
  "Within a month",
  "1 to 3 months",
  "Ongoing monthly support",
  "Flexible",
];
