/**
 * PORTFOLIO: real work only.
 * To add a project: put screenshots in src/assets/work (WebP, about 1400px wide for desktop),
 * copy an entry and change the details. The gallery, filters, project page, homepage and sitemap update themselves.
 * Only fill in `outcome` when the client has confirmed it.
 */
export type Category = "Store Design" | "Fashion" | "Beauty" | "Gifts & Home" | "Store Support" | "Product Management" | "Social Media Marketing";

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
    slug: "bookishly",
    title: "Bookishly",
    industry: "Literary gifts and books",
    projectType: "Shopify store",
    categories: ["Store Design", "Gifts & Home"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Catalogue Management", to: "/product-catalogue-management" }],
    url: "https://www.bookishly.co.uk",
    summary: "A cosy Shopify store for book lovers, from candles to monthly book boxes.",
    overview: [
      "Bookishly sells gifts for readers: prints, mugs, candles, clothing and book subscriptions. The homepage opens with large photo tiles, so shoppers can go straight to the kind of gift they want.",
      "With this many products, the menu does a lot of work. Shoppers can browse by product, by collection or by author and title.",
    ],
    features: ["Photo tiles that lead straight to collections", "Book subscriptions and one-off gifts", "Filters and sorting on collection pages", "Currency choice for customers abroad", "Newsletter offer for a first order"],
    considerations: [
      { title: "Photos set the mood", text: "Warm, lived-in pictures do the selling, while plain lettering and white space keep the page calm." },
      { title: "Gifts are easy to find", text: "Collections follow the way people shop for a reader: by author, by occasion or by type of gift." },
      { title: "One tile at a time on a phone", text: "The same tiles stack into a single column, so each collection gets the full width of the screen." },
    ],
    cover: "bookishly-home", phone: "bookishly-mobile",
    shots: [{ n: "bookishly-home", alt: "Bookishly homepage with photo tiles for gifts, candles and book subscriptions", caption: "Homepage" }, { n: "bookishly-collection", alt: "Bookishly book subscriptions collection page", caption: "Book subscriptions collection" }],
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
    slug: "studio-raton",
    title: "Studio Raton",
    industry: "Map prints and home decor",
    projectType: "Shopify store",
    categories: ["Store Design", "Gifts & Home"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Catalogue Management", to: "/product-catalogue-management" }],
    url: "https://studioraton.com",
    summary: "A playful Shopify store for city map prints and illustrated gifts.",
    overview: [
      "Studio Raton sells map prints of cities around the world, along with cards, cushions and other illustrated gifts. The artwork fills the banners and the rest of the page stays out of its way.",
      "The store serves two kinds of buyer. Shoppers browse by map style, and retailers have their own wholesale route in the menu.",
    ],
    features: ["Full-width artwork banners", "Collections by map style", "English and French, in US or Canadian dollars", "A wholesale route for retailers", "Custom map requests"],
    considerations: [
      { title: "The art comes first", text: "Banners are filled with the prints themselves, with one short label on top." },
      { title: "Hundreds of maps, one pattern", text: "Every print is shown and named the same way, so a long collection is quick to scan." },
      { title: "Two buyers, two routes", text: "Wholesale has its own place in the menu, so retailers do not have to dig for it." },
    ],
    cover: "raton-home", phone: "raton-mobile",
    shots: [{ n: "raton-home", alt: "Studio Raton homepage with an illustrated raccoon and beaver pattern", caption: "Homepage" }, { n: "raton-collection", alt: "Studio Raton Chroma collection of framed city map prints", caption: "Chroma map collection" }],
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
    slug: "pot-gang",
    title: "Pot Gang",
    industry: "Grow-your-own boxes",
    projectType: "Shopify store support",
    categories: ["Store Support"],
    services: [{ label: "Store Management", to: "/store-management" }, { label: "Technical Support", to: "/shopify-technical-support" }],
    url: "https://www.potgang.co.uk",
    summary: "Support work for a lively Shopify store selling monthly boxes of seeds, pots and compost.",
    overview: [
      "Pot Gang sends monthly boxes with everything needed to grow fruit, veg and herbs at home. I worked on the store in a supporting role. The brand and its design are Pot Gang's own.",
      "It is a good example of a store with one main product. Everything on the homepage leads to the same button.",
    ],
    features: ["Monthly subscription box as the main product", "One clear button, repeated down the page", "Gift subscriptions and one-off boxes", "Guarantee and reviews near the top", "A WhatsApp button for quick questions"],
    considerations: [
      { title: "One job per page", text: "A single main product means a visitor always knows what to do next." },
      { title: "Doubts answered early", text: "What is in the box, how it works and what happens if nothing sprouts are all covered before the price." },
      { title: "Made for thumbs", text: "On a phone, the headline, the benefits and the button all fit on the first screen." },
    ],
    cover: "potgang-home", phone: "potgang-mobile",
    shots: [{ n: "potgang-home", alt: "Pot Gang homepage with photos of home-grown vegetables", caption: "Homepage" }],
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
      "These accounts come from my social media client work. They belong to very different businesses, so each has its own style, tone and mix of posts.",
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

/** Extra pages shown on the portfolio page, beyond each store's homepage. Taken from `shots`. */
export const insidePages = projects.flatMap((p) => p.shots.slice(1).map((shot) => ({ p, shot })));
