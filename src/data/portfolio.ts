/**
 * PORTFOLIO
 * To add a real project: copy an entry, set `demo: false`, add your own `screenshots`
 * (import images or put them in /public and use "/my-image.webp"), and remove `mock`.
 * The gallery, filters, case study page, homepage and sitemap update themselves.
 * Only fill in `outcome` when the client has confirmed it.
 */
import type { MockKey } from "../components/mocks/registry";

export const categories = [
  "Shopify Store Design",
  "Store Redesign",
  "Theme Customisation",
  "Technical Fixes",
  "Product Management",
  "SEO & Optimisation",
  "E-commerce Creative Work",
  "Social Media Marketing",
  "Email Marketing",
] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  /** true = shows the "Demonstration project" label everywhere */
  demo: boolean;
  industry: string;
  projectType: string;
  categories: Category[];
  services: { label: string; to: string }[];
  summary: string;
  overview: string[];
  /** For demos: the sample brief we set ourselves. For real work: what the client asked for. */
  requirements?: string[];
  work: string[];
  considerations: { title: string; text: string }[];
  /** Verified results only. Leave out otherwise. */
  outcome?: string;
  mock?: { cover: MockKey; gallery: { key: MockKey; caption: string; wide?: boolean }[] };
  cover?: { src: string; alt: string };
  screenshots?: { src: string; alt: string; caption: string; wide?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "oren-thread-store-design",
    title: "Oren Thread",
    demo: true,
    industry: "Fashion and clothing",
    projectType: "New store design",
    categories: ["Shopify Store Design"],
    services: [{ label: "Store Development", to: "/store-development" }],
    summary: "A calm, editorial storefront for a small knitwear and accessories label.",
    overview: [
      "Oren Thread is a fictional label with a small range of knitwear, bags and hats. The concept explores how a store with few products can feel complete rather than empty.",
      "The homepage leads with one well-lit arrangement of the range, then moves straight to the pieces themselves. Fabric, fit and care are treated as reasons to buy, not small print.",
    ],
    requirements: ["Make a range of fewer than twenty products feel like a full shop", "Put fabric and sizing information where shoppers look for it", "Keep the store easy for one person to update"],
    work: ["Homepage, collection and product page design", "Mobile-first layouts with a sticky add-to-bag button", "Menu based on what people wear, not internal stock codes", "Reusable sections for seasonal stories"],
    considerations: [
      { title: "Large images, few of them", text: "A small range allows bigger product images. Each is cropped to the same ratio, so the grid stays even as products are added." },
      { title: "Size before price", text: "The size selector and a plain fit note sit above the button, which answers the most common clothing question first." },
      { title: "Text stays as text", text: "Headlines are live text over the image and not part of it, so they stay readable on a phone and can be edited in seconds." },
    ],
    mock: { cover: "fashion-desktop", gallery: [{ key: "fashion-desktop", caption: "Homepage on desktop", wide: true }, { key: "fashion-product", caption: "Product page with size and fabric details" }, { key: "fashion-phones", caption: "Homepage and product page on mobile" }] },
  },
  {
    slug: "mirefa-skincare-redesign",
    title: "Mirefa",
    demo: true,
    industry: "Beauty and skincare",
    projectType: "Store redesign",
    categories: ["Store Redesign", "Shopify Store Design"],
    services: [{ label: "Store Redesign", to: "/store-redesign" }, { label: "Creative Services", to: "/creative-services" }],
    summary: "A crowded skincare homepage rebuilt around skin concerns and a simple routine.",
    overview: [
      "Mirefa is a fictional skincare brand. The “before” version collects the problems we see most often: competing banners, several button styles and a menu that lists everything at once.",
      "The redesign gives the homepage one message, groups products by skin concern and shows how three products work together as a routine.",
    ],
    requirements: ["Reduce the number of competing messages on the homepage", "Help first-time buyers choose without knowing ingredient names", "Bring colour, type and buttons into one system"],
    work: ["Homepage and product page redesign", "Navigation restructured by skin concern", "Typography, colour and button system", "Routine section that links three products together"],
    considerations: [
      { title: "One main action per screen", text: "Each section asks for a single decision. Secondary links are quieter, so the main button is never in doubt." },
      { title: "Concern first, ingredient second", text: "Shoppers begin with “dryness” or “uneven tone”. Ingredients are explained on the product page, where they help." },
      { title: "Careful claims", text: "Skincare copy describes texture, use and ingredients. It avoids medical claims a store could not support." },
    ],
    mock: { cover: "beauty-desktop", gallery: [{ key: "beauty-beforeafter", caption: "The demonstration before and after", wide: true }, { key: "beauty-product", caption: "Product page with routine and ingredients" }, { key: "beauty-phones", caption: "The redesigned store on mobile" }] },
  },
  {
    slug: "tovik-custom-product-page",
    title: "Tovik Audio",
    demo: true,
    industry: "Electronics",
    projectType: "Theme customisation",
    categories: ["Theme Customisation", "SEO & Optimisation"],
    services: [{ label: "Theme Customisation", to: "/store-redesign#customisation" }, { label: "Store Optimisation", to: "/store-optimisation" }],
    summary: "Custom comparison, specification and bundle sections for a headphone and speaker store.",
    overview: [
      "Tovik is a fictional audio brand. Electronics shoppers compare, so this concept replaces a standard product page with sections made for comparing.",
      "Each section is designed to be controlled from the theme editor. A new speaker can be added without touching code.",
    ],
    requirements: ["Let shoppers compare models without opening several tabs", "Present technical details without a wall of text", "Offer a sensible bundle at the right moment"],
    work: ["Specification section fed by product metafields", "Side-by-side comparison table that works on mobile", "“Pairs well with” bundle block", "Sticky purchase bar with colour choice"],
    considerations: [
      { title: "Data in one place", text: "Specifications live in metafields. The product page, comparison table and collection cards all read the same values." },
      { title: "Tables on small screens", text: "On mobile the comparison keeps the feature names fixed while models scroll sideways, so context is never lost." },
      { title: "Light by design", text: "The sections rely on HTML and CSS where possible, with little JavaScript to download." },
    ],
    mock: { cover: "audio-desktop", gallery: [{ key: "audio-desktop", caption: "Homepage on desktop", wide: true }, { key: "audio-product", caption: "Custom product page with specifications" }, { key: "audio-phones", caption: "Mobile homepage and product page" }] },
  },
  {
    slug: "haldenn-catalogue-organisation",
    title: "Haldenn Home",
    demo: true,
    industry: "Home and lifestyle",
    projectType: "Catalogue organisation",
    categories: ["Product Management", "Shopify Store Design"],
    services: [{ label: "Catalogue Management", to: "/product-catalogue-management" }, { label: "Store Management", to: "/store-management" }],
    summary: "Inconsistent product data turned into a tidy, filterable homeware catalogue.",
    overview: [
      "Haldenn is a fictional homeware store. The sample data copies a common situation: products added by different people over time, each with their own way of naming things.",
      "The concept shows naming rules, options and tags being cleaned up so the collection page filters return what shoppers expect.",
    ],
    requirements: ["Make every product findable by room, material and colour", "Use one naming pattern across the range", "Give staff simple rules for adding new products"],
    work: ["Naming pattern: product, material, colour", "Colour and material options merged into one set", "Collections by room and by type", "Filter set-up and tagging guide"],
    considerations: [
      { title: "Fewer, better filters", text: "Four filters people use are better than twelve they ignore. Room, type, material and colour cover the range." },
      { title: "Rules a team can remember", text: "The guide fits on one page. If it did not, nobody would follow it." },
      { title: "SKUs that sort themselves", text: "Codes begin with the product type, so a stock list falls into order without extra work." },
    ],
    mock: { cover: "home-desktop", gallery: [{ key: "catalogue", caption: "Sample product data, before and after", wide: true }, { key: "home-collection", caption: "Collection page with working filter structure" }, { key: "home-phones", caption: "Browsing by room on mobile" }] },
  },
  {
    slug: "verdelle-search-and-speed",
    title: "Verdelle",
    demo: true,
    industry: "Health and wellness",
    projectType: "SEO and performance",
    categories: ["SEO & Optimisation"],
    services: [{ label: "Shopify SEO", to: "/shopify-seo" }, { label: "Store Optimisation", to: "/store-optimisation" }],
    summary: "Search listings, page structure and page weight reviewed for a supplement store.",
    overview: [
      "Verdelle is a fictional supplement and wellness brand. The concept follows one product page through a full review: what a search engine reads, what a shopper sees in results and what the page makes them download.",
      "All figures shown are sample data for illustration. They are not results from a live store.",
    ],
    requirements: ["Make search listings describe the product clearly", "Give collection pages useful text", "Find the heaviest parts of the page"],
    work: ["Title and description patterns for products and collections", "Heading structure and internal links", "Image format and size plan", "Review of scripts by app"],
    considerations: [
      { title: "Written for a person first", text: "The new title says what the product is, how much you get and who sells it. The keyword is there because it is the honest name of the product." },
      { title: "Regulated language", text: "Supplement pages describe ingredients and use. They do not claim to treat or prevent illness." },
      { title: "Weight before tricks", text: "Resizing images and removing unused scripts comes before any advanced optimisation, because that is usually where the weight is." },
    ],
    mock: { cover: "wellness-desktop", gallery: [{ key: "wellness-desktop", caption: "Homepage on desktop", wide: true }, { key: "search", caption: "Search listing before and after" }, { key: "speed", caption: "Sample page-weight review" }] },
  },
  {
    slug: "isaro-jewellery-store",
    title: "Isaro",
    demo: true,
    industry: "Jewellery and accessories",
    projectType: "Store design and visuals",
    categories: ["Shopify Store Design", "E-commerce Creative Work"],
    services: [{ label: "Store Development", to: "/store-development" }, { label: "Creative Services", to: "/creative-services" }],
    summary: "A rich, gift-led storefront with campaign visuals to match.",
    overview: [
      "Isaro is a fictional jewellery brand. Much jewellery is bought as a gift, often by someone who feels unsure, so the store is built to guide that person.",
      "Deep colour and close product images set the mood. Banners and campaign graphics use the same lighting and type, so the store and its adverts clearly belong together.",
    ],
    requirements: ["Feel special without becoming hard to use", "Guide gift buyers by occasion and budget", "Create a banner set for store and social placements"],
    work: ["Homepage, collection and product page design", "Gift guide by occasion", "Ring size help beside the size selector", "Campaign banners for desktop, mobile and social"],
    considerations: [
      { title: "Readable on dark", text: "Text is pale on deep brown with strong contrast. Gold is used for objects and not for small text." },
      { title: "Size help without leaving", text: "The ring guide opens on the product page, so shoppers do not lose their place." },
      { title: "One light source", text: "Products are lit from the same direction, so a ring and an earring look right side by side." },
    ],
    mock: { cover: "jewellery-desktop", gallery: [{ key: "jewellery-desktop", caption: "Homepage on desktop", wide: true }, { key: "banners", caption: "Campaign visuals in several sizes" }, { key: "jewellery-phones", caption: "Mobile homepage and product page" }] },
  },
  {
    slug: "bramble-paw-homepage-repair",
    title: "Missing homepage sections",
    demo: true,
    industry: "Pet products",
    projectType: "Technical repair",
    categories: ["Technical Fixes"],
    services: [{ label: "Technical Support", to: "/shopify-technical-support" }],
    summary: "A walk-through of how a homepage with missing sections is diagnosed and restored.",
    overview: [
      "This demonstration uses Bramble & Paw, a fictional pet store whose homepage lost three sections after a theme update.",
      "It shows the order we work in: protect the live store, find the cause, repair on a copy and test before publishing.",
    ],
    requirements: ["Find out why the sections disappeared", "Restore them without affecting the live store", "Explain how to avoid the same problem"],
    work: ["Duplicate theme created before any change", "Template file compared with an earlier version", "Section references repaired and settings re-entered", "Homepage retested on desktop and mobile"],
    considerations: [
      { title: "Cause before cure", text: "In this scenario the template still pointed to section files that the update had renamed. Rebuilding the sections without finding that out would only have hidden the fault." },
      { title: "Nothing deleted", text: "The faulty version is kept until the repair is approved, in case something needs to be checked again." },
      { title: "A note for next time", text: "The hand-over explains what to back up before the next theme update." },
    ],
    mock: { cover: "editor", gallery: [{ key: "editor", caption: "The theme editor, before and after the repair", wide: true }] },
  },
  {
    slug: "mirefa-launch-content",
    title: "Mirefa launch content",
    demo: true,
    industry: "Beauty and skincare",
    projectType: "Social media content",
    categories: ["Social Media Marketing", "E-commerce Creative Work"],
    services: [{ label: "Social Media Marketing", to: "/social-media-marketing" }, { label: "Creative Services", to: "/creative-services" }],
    summary: "A sample launch week for a new serum, from first teaser to customer questions.",
    overview: [
      "This concept plans one week of posts for a fictional serum launch. Each post has a role: introduce the problem, show the product, answer a doubt or point to the store.",
      "The visuals repeat a small set of layouts, so the grid looks deliberate and new posts are quick to make.",
    ],
    requirements: ["Introduce one product over a week without repeating the same post", "Mix short video, carousels and single images", "Send interested people to the right product page"],
    work: ["Seven-day content plan", "Post, carousel and video cover designs", "Caption direction and hashtag themes", "Matching store banner"],
    considerations: [
      { title: "Every post has one job", text: "A post that teaches does not also need to sell. The calendar labels each one, so the balance is easy to see." },
      { title: "Readable covers", text: "Text on covers is short and large enough to read in a profile grid." },
      { title: "The link matches the promise", text: "The launch post leads to the serum's own page and not the homepage." },
    ],
    mock: { cover: "social", gallery: [{ key: "social", caption: "Launch week in the profile grid", wide: true }, { key: "beauty-phones", caption: "The product page the posts lead to" }] },
  },
  {
    slug: "isaro-welcome-emails",
    title: "Isaro welcome emails",
    demo: true,
    industry: "Jewellery and accessories",
    projectType: "Email marketing",
    categories: ["Email Marketing"],
    services: [{ label: "Email Marketing", to: "/email-marketing" }, { label: "Automation Setup", to: "/integrations-automation#automation" }],
    summary: "A welcome email, cart reminder and launch announcement in one consistent template.",
    overview: [
      "Three sample emails for the fictional jewellery brand Isaro. Together they cover the moments a small store should get right first: hello, you left something behind, and here is something new.",
      "The tone is that of a helpful shop assistant. None of the emails depends on a discount.",
    ],
    requirements: ["Look like the store without relying on one large image", "Give a useful reason to return to a cart", "Keep each email to one main action"],
    work: ["Branded, reusable email template", "Copy for three emails", "Workflow timing and exit rules", "Layouts checked for narrow screens"],
    considerations: [
      { title: "Works with images off", text: "Headlines and buttons are live text, so the email still makes sense before images load." },
      { title: "Stop when they buy", text: "The cart workflow ends as soon as an order is placed. Nobody should be reminded about something they already own." },
      { title: "Easy to leave", text: "The unsubscribe link is visible in each email. Permission is what makes the list worth having." },
    ],
    mock: { cover: "email", gallery: [{ key: "email", caption: "Welcome, cart reminder and launch emails", wide: true }, { key: "flow", caption: "The cart reminder workflow" }] },
  },
];
export const projectBySlug = (s?: string) => projects.find((p) => p.slug === s);
