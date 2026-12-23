/**
 * PORTFOLIO: real work only.
 * To add a project: put screenshots in src/assets/work (WebP, about 1400px wide for desktop),
 * copy an entry and change the details. The gallery, filters, project page, homepage and sitemap update themselves.
 * Only fill in `outcome` when the client has confirmed it.
 */
export type Category = "Store Design" | "Fashion" | "Beauty" | "Product Management" | "Social Media Marketing";

export type Project = {
  slug: string;
  title: string;
  industry: string;
  projectType: string;
  categories: Category[];
  services: { label: string; to: string }[];
  /** The live site, if there is one. */
  url?: string;
  summary: string;
  overview: string[];
  /** What a visitor can see for themselves. */
  features: string[];
  considerations: { title: string; text: string }[];
  outcome?: string;
  /** File names in src/assets/work, without .webp. Leave out for a custom layout. */
  cover?: string;
  phone?: string;
  shots: { n: string; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "belle-distinguee",
    title: "Belle Distinguée",
    industry: "Women's fashion",
    projectType: "Shopify store",
    categories: ["Store Design", "Fashion"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Store Redesign", to: "/store-redesign" }],
    url: "https://belledistinguee.com",
    summary: "A confident, editorial Shopify store for women's suits and professional wear.",
    overview: [
      "Belle Distinguée sells suits, blazers, dresses and matching sets to career women. The storefront lets large photography set the tone, then gets shoppers to a collection in one click.",
      "Product pages keep the buying details together: size, size chart, model height, delivery and returns all sit beside the photos.",
    ],
    features: ["Shop by product type or by complete set", "Full-width collection banners", "Size chart and fit details on product pages", "Bundles and related products", "Customer reviews across the store"],
    considerations: [
      { title: "Photography leads", text: "Quiet greys and simple lettering leave the colour to the suits, so each piece stands out." },
      { title: "Fit questions answered early", text: "Tailoring is hard to buy online. The size chart and the model's height appear next to the size buttons." },
      { title: "Easy on a phone", text: "Two products per row, clear sale prices and filters that stay out of the way keep browsing quick on mobile." },
    ],
    cover: "belle-home", phone: "belle-mobile",
    shots: [{ n: "belle-home", alt: "Belle Distinguée homepage with two women in tailored suits", caption: "Homepage" }, { n: "belle-product", alt: "Belle Distinguée product page for a chartreuse suit", caption: "Product page with sizing beside the photos" }],
  },
  {
    slug: "preserve-beauty",
    title: "Preserve Beauty",
    industry: "Hair care and beauty",
    projectType: "Shopify store",
    categories: ["Store Design", "Beauty"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Creative Services", to: "/creative-services" }],
    url: "https://preservebeauty.com",
    summary: "A warm, feminine Shopify store for hair care, bonnets and self-care essentials.",
    overview: [
      "Preserve Beauty sells hair care, crown care and self-care products. The pink and gold branding runs from the logo to the banners and buttons, so the shop feels like one brand on every page.",
      "Shoppers can start from a collection, a best seller or a featured product, whichever suits them.",
    ],
    features: ["Homepage banner and collection tiles", "Best sellers on the homepage", "Product pages with ingredients, directions and FAQs", "Rewards and live chat", "Shop Pay and other payment options"],
    considerations: [
      { title: "One clear look", text: "Pink, gold and a crown motif repeat throughout, which makes a young brand feel established." },
      { title: "Details that build trust", text: "Ingredients, directions and common questions are on the product page, where a careful buyer looks for them." },
      { title: "Several ways in", text: "Collections suit browsers. Best sellers suit people who want a quick recommendation." },
    ],
    cover: "preserve-home", phone: "preserve-mobile",
    shots: [{ n: "preserve-home", alt: "Preserve Beauty homepage with a pink banner", caption: "Homepage" }, { n: "preserve-product", alt: "Preserve Beauty hair growth oil product page", caption: "Product page" }],
  },
  {
    slug: "beauty-by-tmy",
    title: "Beauty By Tmy",
    industry: "Women's fashion",
    projectType: "Online store",
    categories: ["Store Design", "Fashion", "Product Management"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Catalogue Management", to: "/product-catalogue-management" }],
    url: "https://beautybytmy.com",
    summary: "A bold fashion store with a large range that stays easy to browse.",
    overview: [
      "Beauty By Tmy sells dresses, matching sets, lingerie and more. The homepage opens with one strong look and two clear choices, then leads into the categories.",
      "With this many styles, finding things matters. Category pages combine search, colour filters and sorting, so shoppers can narrow the range quickly.",
    ],
    features: ["Statement homepage with two clear starting points", "Nine shopping categories in the menu", "Product search, colour filters and sorting", "TikTok videos for shopping the look", "Email sign-up for new drops"],
    considerations: [
      { title: "Personality first", text: "Large serif headlines, black and pink give the shop the same energy as its clothes." },
      { title: "Filters people understand", text: "Colours are shown as swatches, so shoppers can choose by eye." },
      { title: "Social and store together", text: "Videos on the homepage show how pieces move and fit, which photos alone cannot." },
    ],
    cover: "tmy-home", phone: "tmy-mobile",
    shots: [{ n: "tmy-home", alt: "Beauty By Tmy homepage with the headline Look Good, Feel Powerful", caption: "Homepage" }, { n: "tmy-collection", alt: "Beauty By Tmy category page with colour filters", caption: "Category page with search and colour filters" }],
  },
  {
    slug: "social-media-client-accounts",
    title: "Social media accounts",
    industry: "Fashion, food and technology",
    projectType: "Social media",
    categories: ["Social Media Marketing"],
    services: [{ label: "Social Media Marketing", to: "/social-media-marketing" }],
    summary: "Instagram work for a clothing label, a restaurant, a streetwear brand and an app.",
    overview: [
      "These accounts come from our founder's social media client work. They belong to very different businesses, so each has its own style, tone and mix of posts.",
      "What they share is a tidy profile: a clear description, organised highlights and a grid that tells a new visitor what the business does.",
    ],
    features: ["Aura Threads, a clothing brand in Lagos", "Branches Restaurant in Newcastle upon Tyne", "Haven, a privacy-first social app", "XPLOREFW, a streetwear brand"],
    considerations: [
      { title: "A profile that explains itself", text: "Someone new should know what you sell and where to go next within a few seconds." },
      { title: "Highlights as a menu", text: "Collections, drinks, features or updates are grouped, so useful content does not vanish after a day." },
      { title: "A recognisable grid", text: "Repeated colours and layouts make each post look like it belongs to the same brand." },
    ],
    shots: [],
  },
];
/** Only categories that have work in them, in the order they appear. */
export const categories = [...new Set(projects.flatMap((p) => p.categories))];
export const projectBySlug = (s?: string) => projects.find((p) => p.slug === s);
