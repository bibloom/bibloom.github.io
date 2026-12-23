/**
 * The full service catalogue. Each entry is one service page.
 * Edit copy here; the pages, menus, footer, enquiry form and sitemap update themselves.
 */
export type VisualKey =
  | "storefront" | "redesign" | "editor" | "speed" | "catalogue" | "search"
  | "flow" | "calendar" | "banners" | "social" | "email";

export type Group = { title: string; note: string; items: string[] };
export type Block = { id: string; title: string; intro: string; groups: Group[] };
export type Service = {
  path: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  tone: "brown" | "orange" | "amber" | "light";
  layout: "ledger" | "columns" | "stack";
  visual: VisualKey;
  headline: string;
  intro: string;
  problemsTitle: string;
  problems: { title: string; text: string }[];
  blocks: Block[];
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  processTitle: string;
  process: { title: string; text: string }[];
  /** Honest limits: what we will not promise. */
  note?: { title: string; text: string };
  visualCaption: string;
  caseStudies: string[];
  related: string[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; button: string };
};

export const services: Service[] = [
  {
    path: "/store-development",
    name: "Store Development",
    short: "A new Shopify store, set up properly and designed around your brand and products.",
    metaTitle: "Shopify Store Development",
    metaDescription:
      "Complete Shopify store creation: setup, theme, homepage, product and collection pages, policies, navigation and mobile-first layouts for new online stores.",
    tone: "brown",
    layout: "ledger",
    visual: "storefront",
    headline: "Your first Shopify store, ready to take orders",
    intro:
      "Opening a store means dozens of small decisions, from menu labels to return policies. Bibloom handles the setup, the design and the pages, so you launch with a professional storefront that is easy to shop and unmistakably yours.",
    problemsTitle: "Where new stores usually get stuck",
    problems: [
      { title: "The theme never looks like the demo", text: "You installed a theme, swapped in your own photos, and the polish disappeared. Demo layouts are built around demo content, so they need rebuilding around yours." },
      { title: "The store is half finished", text: "Products are in, but there is no shipping policy, the footer links go nowhere and the contact page is blank. Shoppers notice before they reach checkout." },
      { title: "It only works on your laptop", text: "The homepage looks fine on a wide screen, then the headline covers the product on a phone, which is where a customer from Instagram or TikTok will see it first." },
      { title: "You are not sure what is left to do", text: "Payments, taxes, shipping zones, domains, notifications. Without a list, launch day keeps moving." },
    ],
    blocks: [
      {
        id: "development",
        title: "What a store build covers",
        intro: "The aim is a professional, easy-to-navigate storefront that reflects your brand. Take the complete build, or only the parts you need.",
        groups: [
          { title: "Setup and configuration", note: "The groundwork, so the store runs correctly from day one.", items: ["Complete Shopify store creation", "Shopify account and initial store setup assistance", "New store configuration", "Basic store settings configuration", "Shopify theme installation", "Free and premium theme configuration"] },
          { title: "Storefront design", note: "Layouts planned for a phone first, then opened out for larger screens.", items: ["Custom Shopify storefront design", "Homepage design and development", "Product page design", "Collection page design", "Responsive storefront development", "Mobile-first storefront layouts", "Store branding and visual consistency"] },
          { title: "Essential pages", note: "The pages shoppers check before they trust a new store.", items: ["About page creation", "Contact page creation", "FAQ page creation", "Policy page setup"] },
          { title: "Navigation and promotion", note: "Helping people find products and notice offers.", items: ["Navigation and menu configuration", "Header and footer customisation", "Announcement bars", "Promotional banners"] },
        ],
      },
    ],
    benefitsTitle: "What you have on launch day",
    benefits: [
      { title: "A store you can explain in one glance", text: "A new visitor can tell what you sell, who it is for and where to click, without scrolling for the answer." },
      { title: "Pages that answer doubts", text: "Delivery, returns, sizing and contact details sit where shoppers look for them." },
      { title: "A theme you can edit yourself", text: "Sections are set up in the theme editor with sensible names, so you can change a banner without calling anyone." },
    ],
    processTitle: "From idea to open store",
    process: [
      { title: "Agree what you are selling and to whom", text: "We go through your products, brand assets, markets, delivery areas and any stores you admire." },
      { title: "Map the store", text: "You approve a page list, menu structure and theme choice before design begins." },
      { title: "Design and build", text: "The homepage and product page come first, because they set the pattern for everything else. You review them before the rest is built." },
      { title: "Test, then launch", text: "Menus, forms, variants, discount codes and a test order are checked on desktop and mobile. Then you go live." },
    ],
    visualCaption: "A demonstration storefront for a fictional fashion brand, shown on desktop and mobile.",
    caseStudies: ["oren-thread-store-design", "isaro-jewellery-store"],
    related: ["/product-catalogue-management", "/creative-services", "/shopify-seo"],
    faqs: [
      { q: "Do I need a Shopify account before we start?", a: "No. If you do not have one, we help you open it in your own name with your own email address, so you own the store from the beginning. Shopify's subscription is paid directly to Shopify." },
      { q: "Should I buy a premium theme?", a: "Not always. Many new stores do well on a free theme that has been configured with care. We recommend a paid theme only when it has a feature you need, and we explain the reason first." },
      { q: "What do you need from me?", a: "Your logo, product list, prices, product photos and delivery details. If some of these are missing, tell us. We can help with graphics, product formatting and page copy." },
      { q: "Can you add my products too?", a: "Yes. Product upload is part of our catalogue service and can be added to any build. The effort depends on how many products and variants you have." },
    ],
    cta: { title: "Tell us what you plan to sell", text: "Share your products, your deadline and any stores you like. We will reply with questions and a suggested scope.", button: "Start your store" },
  },
  {
    path: "/store-redesign",
    name: "Store Redesign & Customisation",
    short: "Modernise an existing store, or tailor the theme you already have with custom sections and code.",
    metaTitle: "Shopify Store Redesign & Theme Customisation",
    metaDescription:
      "Shopify redesign and theme development: homepage, product and collection redesigns, Liquid customisation, custom sections, CSS and JavaScript enhancements.",
    tone: "orange",
    layout: "columns",
    visual: "redesign",
    headline: "Keep your store. Fix how it feels to shop.",
    intro:
      "Your products have moved on, but the storefront still looks like the week you launched. We redesign what holds shoppers back and build the custom sections your theme does not offer, without throwing away what already works.",
    problemsTitle: "Signs a store has outgrown its design",
    problems: [
      { title: "Every page looks like a different shop", text: "Three button styles, four fonts and banners made in different years. Each edit made sense at the time, but together they weaken trust." },
      { title: "Your best products are hard to reach", text: "The menu grew one collection at a time, and now a shopper needs four taps to find what you are known for." },
      { title: "The theme says no", text: "You want a size guide beside the variants or a comparison table on the product page, and the theme editor has no setting for it." },
      { title: "Mobile was an afterthought", text: "Banner text shrinks, buttons sit too close together and the add-to-cart button is a long scroll away." },
    ],
    blocks: [
      {
        id: "redesign",
        title: "Store redesign",
        intro: "Redesign work improves presentation, usability and the overall shopping experience. It can cover the whole store or one important page.",
        groups: [
          { title: "Page redesigns", note: "Start with the page that matters most, or take on the full store.", items: ["Complete Shopify store redesign", "Existing theme redesign", "Homepage redesign", "Product page redesign", "Collection page redesign", "Header and footer redesign"] },
          { title: "Structure and usability", note: "Making the store easier to move through.", items: ["Navigation restructuring", "Section arrangement and layout improvements", "Layout improvements", "User experience improvements", "Mobile layout redesign"] },
          { title: "Look and feel", note: "One consistent brand from homepage to cart.", items: ["Visual hierarchy improvements", "Typography and colour refinement", "Brand consistency improvements", "Storefront modernisation", "Premium theme customisation"] },
        ],
      },
      {
        id: "customisation",
        title: "Theme customisation and development",
        intro: "When the theme editor cannot do what you need, we write it. This work tailors your Shopify theme to specific business and design requirements.",
        groups: [
          { title: "Theme code", note: "Clean changes, made on a duplicate theme first.", items: ["Shopify Liquid customisation", "HTML customisation", "Custom CSS", "JavaScript enhancements", "Responsive styling", "Theme layout adjustments", "Theme feature enhancements"] },
          { title: "Custom sections and blocks", note: "Reusable pieces you can edit without touching code.", items: ["Custom Shopify sections", "Custom content blocks", "Dynamic storefront sections", "Section settings configuration", "Theme editor customisation"] },
          { title: "Custom storefront elements", note: "Built for how your products are actually bought.", items: ["Custom product page elements", "Custom collection layouts", "Custom announcement bars", "Custom promotional sections", "Custom navigation elements"] },
        ],
      },
    ],
    benefitsTitle: "What changes for your shoppers",
    benefits: [
      { title: "Less hunting, more browsing", text: "A clearer menu and better collection pages shorten the route from homepage to product." },
      { title: "A brand that looks established", text: "Consistent type, colour and spacing make a small shop feel dependable." },
      { title: "Features that fit your products", text: "Size guides, ingredient panels, bundles or spec tables appear exactly where a buyer needs them." },
      { title: "Control stays with you", text: "Custom sections come with plain settings in the theme editor, so routine edits stay simple." },
    ],
    processTitle: "How a redesign stays safe",
    process: [
      { title: "Walk through the store as a customer", text: "We shop your site on a phone and a laptop, and note where it slows us down or confuses us." },
      { title: "Decide what stays", text: "You get a short list of what to keep, change and remove, in order of importance." },
      { title: "Work on a copy", text: "Design and code changes are made on a duplicate theme. Your live store keeps selling while we work." },
      { title: "Compare, approve, publish", text: "You review the new version through a private preview link. The old theme stays in your library as a backup." },
    ],
    visualCaption: "The same fictional skincare store before and after a demonstration redesign.",
    caseStudies: ["mirefa-skincare-redesign", "tovik-custom-product-page"],
    related: ["/store-optimisation", "/shopify-technical-support", "/creative-services"],
    faqs: [
      { q: "Will my store go offline during the redesign?", a: "It should not need to. We work on a duplicate of your theme and publish it only after you approve it. Customers keep seeing your current store until then." },
      { q: "Will I lose my products, orders or customers?", a: "No. Products, orders and customers live in your Shopify admin, not in the theme. Changing the design does not remove them." },
      { q: "Can you customise my existing theme instead of replacing it?", a: "Yes, and it is often the better choice. We look at the theme's condition first and tell you if replacing it would be simpler than repairing it." },
      { q: "Will custom code survive a theme update?", a: "Theme updates can overwrite custom code. We keep customisations in separate files where possible and tell you what to check before you update." },
    ],
    cta: { title: "Send us your store link", text: "Tell us which pages bother you most and what you would like customers to do more easily.", button: "Discuss a redesign" },
  },
  {
    path: "/shopify-technical-support",
    name: "Shopify Technical Support",
    short: "Missing sections, theme editor errors, broken layouts and app conflicts, traced to their cause and repaired where possible.",
    metaTitle: "Shopify Bug Fixing & Technical Support",
    metaDescription:
      "Shopify technical support for theme editor errors, missing homepage sections, Liquid errors, JavaScript and CSS issues, app conflicts and broken layouts.",
    tone: "brown",
    layout: "stack",
    visual: "editor",
    headline: "Something broke on your store. Let's find out why.",
    intro:
      "Struggling with a broken Shopify theme editor, missing homepage sections or layout problems? Bibloom helps identify and resolve storefront issues so your store can work as intended.",
    problemsTitle: "Does any of this sound familiar?",
    problems: [
      { title: "“My homepage sections have disappeared”", text: "Yesterday the homepage was full. Today it shows a header, a footer and a gap, and the theme editor will not load the missing parts." },
      { title: "“It stopped working after I installed an app”", text: "The cart drawer no longer opens or the page jumps as it loads. Removing the app did not put things back." },
      { title: "“There is a Liquid error on my product page”", text: "A line of code appears where the price or description should be, and customers can see it." },
      { title: "“It works on my laptop but not on my phone”", text: "The menu will not close, buttons sit under the chat bubble, or the page slides sideways." },
    ],
    blocks: [
      {
        id: "bug-fixing",
        title: "Problems we look into",
        intro: "Technical support restores functionality, resolves errors and improves the reliability of your storefront.",
        groups: [
          { title: "Theme editor and homepage", note: "When you cannot edit the store or parts of it vanish.", items: ["Shopify theme editor errors", "Missing homepage sections", "Broken theme customiser settings", "Theme customisation problems", "Theme installation issues", "Theme update problems"] },
          { title: "Code errors and conflicts", note: "When something underneath is misbehaving.", items: ["Liquid errors", "JavaScript issues", "CSS styling conflicts", "App conflicts"] },
          { title: "Pages and navigation", note: "When shoppers hit a dead end.", items: ["Product page errors", "Collection page display issues", "Navigation problems", "Broken buttons and links", "Header and footer issues"] },
          { title: "Display and layout", note: "When it works, but looks wrong.", items: ["Broken layouts", "Layout inconsistencies", "Mobile display problems"] },
          { title: "Everything else", note: "When you only know that it is not right.", items: ["Storefront functionality problems", "General Shopify troubleshooting"] },
        ],
      },
    ],
    benefitsTitle: "What good support gives you back",
    benefits: [
      { title: "A clear cause, in plain English", text: "You learn what went wrong and what triggered it, which helps you avoid a repeat." },
      { title: "Changes you can undo", text: "Fixes are made on a copy of your theme, so there is always a version to return to." },
      { title: "Advice about what comes next", text: "If an app or an outdated theme will keep causing trouble, we say so." },
    ],
    processTitle: "What happens when you report a problem",
    process: [
      { title: "Tell us what you see", text: "Send the store link, a screenshot and what changed recently: an app, a theme update or an edit." },
      { title: "We inspect the store", text: "We reproduce the fault and trace it to the theme, an app, a setting or custom code." },
      { title: "You approve the fix", text: "You hear what we found, what we recommend and what it involves before we change anything." },
      { title: "Repair, retest, report", text: "We apply the fix, check the affected pages on desktop and mobile, and send you a note of what changed." },
    ],
    note: { title: "Before we promise a fix, we look", text: "Some faults sit inside a third-party app or in Shopify itself, where only their teams can change the code. We inspect the store first, then tell you honestly what we can resolve and who to contact about the rest." },
    visualCaption: "A demonstration of missing homepage sections being restored in the theme editor.",
    caseStudies: ["bramble-paw-homepage-repair"],
    related: ["/store-management", "/store-redesign", "/store-optimisation"],
    faqs: [
      { q: "My store is broken right now. What should I do first?", a: "Message us on WhatsApp with your store link, a screenshot and the last thing that changed. Avoid deleting apps or publishing another theme until the cause is known, because that can hide the evidence." },
      { q: "What access will you need?", a: "Usually a collaborator request with permission for themes, and sometimes apps. You approve it from your Shopify admin and can remove it at any time. Please never send us your password." },
      { q: "Can you fix every issue?", a: "We cannot promise that before inspecting the store. Most theme, layout and settings problems can be worked on directly. Faults inside an app or on Shopify's side may need their support teams." },
      { q: "Can you recover a section I deleted?", a: "Sometimes. It depends on whether an older theme version, a duplicate theme or the original content still exists. If nothing remains, we can rebuild the section." },
    ],
    cta: { title: "Describe the problem in your own words", text: "You do not need to know the technical term. A link, a screenshot and “this used to work” is a good start.", button: "Report a problem" },
  },
  {
    path: "/store-optimisation",
    name: "Store Optimisation",
    short: "Speed, usability and customer experience improvements that remove friction from shopping.",
    metaTitle: "Shopify Speed & Store Optimisation",
    metaDescription:
      "Shopify speed optimisation and e-commerce growth support: performance reviews, image and script optimisation, shopping journey reviews, upsells and analytics.",
    tone: "amber",
    layout: "columns",
    visual: "speed",
    headline: "Find what slows shoppers down, then remove it",
    intro:
      "A slow page and a confusing page lose the same customer. We review how your store loads and how it feels to buy from, then work through the improvements in a sensible order.",
    problemsTitle: "Friction hides in ordinary places",
    problems: [
      { title: "Images that weigh too much", text: "A banner straight from the camera can be larger than the rest of the page combined. On mobile data, shoppers wait for it." },
      { title: "Apps you forgot about", text: "Each app can add scripts to every page. Some keep loading after you have stopped using them." },
      { title: "Visitors who look but do not add to cart", text: "Often the answer is missing: delivery time, size, material or returns. The shopper leaves to think about it." },
      { title: "No idea what is happening", text: "Without analytics set up correctly, every change to the store is a guess." },
    ],
    blocks: [
      {
        id: "speed",
        title: "Speed and performance",
        intro: "We measure first, change what is safe to change, and measure again.",
        groups: [
          { title: "Assessment", note: "Where the weight comes from.", items: ["Store speed assessment", "Theme performance review", "App impact assessment", "Mobile performance review", "Unnecessary asset identification", "Unused code review"] },
          { title: "Optimisation", note: "The practical fixes.", items: ["Image optimisation", "Image size reduction", "Script optimisation where appropriate", "Layout stability improvements", "Loading experience improvements"] },
          { title: "Guidance", note: "Decisions that stay with you, such as which apps to keep.", items: ["Performance recommendations"] },
        ],
      },
      {
        id: "growth",
        title: "Growth and customer experience",
        intro: "These services remove friction, improve the customer experience and support business growth.",
        groups: [
          { title: "Reviews", note: "A fresh pair of eyes on the path to purchase.", items: ["Storefront user experience reviews", "Shopping journey review", "Checkout experience review within available Shopify controls", "Product page improvement recommendations", "E-commerce improvement recommendations"] },
          { title: "Improvements", note: "Changes shoppers can feel.", items: ["Conversion-focused design improvements", "Navigation improvement", "Product recommendation features", "Upsell and cross-sell setup", "Bundle configuration"] },
          { title: "Measurement and retention", note: "Know what works, and give customers a reason to return.", items: ["Customer retention tool integration", "Analytics configuration", "Store performance reporting setup"] },
        ],
      },
    ],
    benefitsTitle: "Why it is worth doing",
    benefits: [
      { title: "A lighter store on real phones", text: "Work focuses on what customers feel: how soon they see the product and whether the page stays still." },
      { title: "Priorities instead of a long audit", text: "You get a ranked list with reasons, so you can start with what matters." },
      { title: "Numbers you can read", text: "Reporting is set up around questions you actually ask, such as which collection people leave from." },
    ],
    processTitle: "Measure, change, measure again",
    process: [
      { title: "Record a baseline", text: "We test your main templates on mobile and desktop and note the current results." },
      { title: "Shop the store", text: "We follow the route from landing page to checkout and log each hesitation." },
      { title: "Fix in order of effect", text: "Safe, high-value changes come first. Anything that affects an app or feature you use is agreed with you." },
      { title: "Compare and advise", text: "You see before and after measurements, plus what we would do next." },
    ],
    note: { title: "What we do not guarantee", text: "We do not promise a specific PageSpeed score, a loading time, or an increase in sales or conversion. Results depend on your theme, apps, products, traffic and market. We do promise clear measurements and honest advice." },
    visualCaption: "A demonstration page-weight review showing where a storefront's loading effort goes.",
    caseStudies: ["verdelle-search-and-speed", "tovik-custom-product-page"],
    related: ["/shopify-seo", "/store-redesign", "/integrations-automation"],
    faqs: [
      { q: "Can you get my store to 100 on PageSpeed?", a: "We do not promise a score. A good shopping experience matters more, and some of what affects the score, such as apps you rely on, cannot be removed without losing a feature. We focus on real improvements and show you the measurements." },
      { q: "Will you remove my apps?", a: "Only with your approval. We show you what each app adds to the page, then you decide whether it earns its place." },
      { q: "Can you change the Shopify checkout?", a: "Within the controls Shopify gives your plan. Branding, contact fields, shipping and policy settings are usually available. Deeper changes depend on the plan." },
      { q: "How will I know it helped?", a: "We record speed measurements before and after, and we can set up reporting so you can follow add-to-cart, checkout and purchase activity over time." },
    ],
    cta: { title: "Ask for a store review", text: "Send your store link and tell us where you think customers drop off.", button: "Request a review" },
  },
  {
    path: "/product-catalogue-management",
    name: "Product & Catalogue Management",
    short: "Product uploads, variants, collections, tags and filters, organised so shoppers can find things.",
    metaTitle: "Shopify Product Upload & Catalogue Management",
    metaDescription:
      "Shopify product uploads, bulk imports, variants, SKUs, inventory, collections, tags and filters. A clean catalogue that customers and staff can use.",
    tone: "light",
    layout: "ledger",
    visual: "catalogue",
    headline: "A catalogue your customers can actually search",
    intro:
      "Shoppers cannot buy what they cannot find. We upload, format and organise your products so that names match, variants make sense and every item sits in the right collection.",
    problemsTitle: "What a messy catalogue costs you",
    problems: [
      { title: "The same colour has three names", text: "Tan, Camel and Lt. Brown are one colour in your stock room and three in your filters, so customers see a third of the range." },
      { title: "Uploading eats your evenings", text: "Each product needs a title, photos, options, prices, SKU, stock and tags. Multiply that by two hundred." },
      { title: "Collections nobody updates", text: "Last season's items sit at the top while new arrivals are only visible to people who search by name." },
      { title: "Descriptions pasted from suppliers", text: "Different lengths, different tone, stray formatting. The page raises more questions than it answers." },
    ],
    blocks: [
      {
        id: "catalogue",
        title: "What we take care of",
        intro: "A well-organised catalogue with clear product information makes a store easier to shop, easier to search and easier to run.",
        groups: [
          { title: "Product uploads", note: "One product or a full spreadsheet.", items: ["Product uploads", "Bulk product uploads", "Product image uploads", "Product data formatting"] },
          { title: "Product information", note: "Clear, consistent and written to be read.", items: ["Product title optimisation", "Product description formatting", "Product page presentation"] },
          { title: "Options, pricing and stock", note: "The details that cause wrong orders when they are wrong.", items: ["Product variants", "Size and colour options", "Product pricing configuration", "SKU management", "Inventory quantity configuration"] },
          { title: "Organisation and discovery", note: "How shoppers move through the range.", items: ["Product categorisation", "Collection creation", "Collection organisation", "Product tagging", "Product filtering", "Related products configuration", "Product catalogue organisation"] },
        ],
      },
    ],
    benefitsTitle: "Good for customers, good for you",
    benefits: [
      { title: "Filters that return the full range", text: "Consistent options and tags mean “Brown, size M” shows every brown medium you have." },
      { title: "Fewer “do you have this in…” messages", text: "Sizes, colours, stock and materials are on the page, in the same place each time." },
      { title: "A system your team can follow", text: "You receive the naming and tagging rules, so product 201 matches product 1." },
    ],
    processTitle: "From spreadsheet to storefront",
    process: [
      { title: "Collect the source", text: "Send a spreadsheet, a supplier file, a folder of photos or your current store export." },
      { title: "Agree the rules", text: "We propose naming, options, tags and collections, and show them on a few sample products." },
      { title: "Upload in batches", text: "The first batch is checked with you before the rest goes in." },
      { title: "Check the storefront", text: "We test variants, prices, filters and images from the customer's side, not only in the admin." },
    ],
    visualCaption: "A demonstration catalogue tidy-up for a fictional homeware store.",
    caseStudies: ["haldenn-catalogue-organisation"],
    related: ["/store-management", "/creative-services", "/shopify-seo"],
    faqs: [
      { q: "How should I send my products?", a: "A spreadsheet works best, with one row per product or variant. If you only have photos and notes, we can build the spreadsheet from them." },
      { q: "Can you move products from another platform?", a: "Yes, if your current platform can export product data. We clean the export and format it for Shopify before importing." },
      { q: "Do you write product descriptions?", a: "We can format and improve descriptions, and write search-friendly ones from accurate details you provide. We do not make up product claims." },
      { q: "Will a bulk upload overwrite my existing products?", a: "It can if it is not prepared carefully. We take a backup export first and test the import on a few products before running it in full." },
    ],
    cta: { title: "How many products do you have?", text: "Tell us the rough number, how many variants they have and the form your product data is in now.", button: "Get catalogue help" },
  },
  {
    path: "/shopify-seo",
    name: "Shopify SEO",
    short: "On-page and technical SEO that helps search engines understand your products and collections.",
    metaTitle: "Shopify SEO & Search Visibility",
    metaDescription:
      "Shopify SEO audits, product and collection page optimisation, meta titles, alt text, internal links, technical checks and Search Console setup.",
    tone: "orange",
    layout: "ledger",
    visual: "search",
    headline: "Help people searching for your products find your store",
    intro:
      "Search engines read your store differently from customers. We make sure your pages say clearly what they sell, link to each other sensibly and have no technical faults keeping them out of the index.",
    problemsTitle: "Why good products stay invisible",
    problems: [
      { title: "Titles written for your stock room", text: "“ELLA-02 Brown” means something to you. Someone searching for a brown leather tote will never type it." },
      { title: "Collection pages with no words", text: "A grid of photos gives a search engine very little to work with, even though collections often match what people search for." },
      { title: "The same text on forty pages", text: "Copied supplier descriptions make it hard for any one page to stand out." },
      { title: "Pages that are not indexed at all", text: "Broken links, redirects or settings can keep a page out of search, and nothing in the storefront tells you." },
    ],
    blocks: [
      {
        id: "seo",
        title: "SEO work included",
        intro: "Choose a one-off audit, a set of fixes or ongoing improvement.",
        groups: [
          { title: "Audit and technical checks", note: "Finding what stops pages from being read properly.", items: ["Shopify SEO audits", "Technical SEO checks", "Sitemap review", "Indexing checks", "Broken link identification", "Duplicate content checks", "URL structure review", "Search Console setup assistance"] },
          { title: "Page optimisation", note: "Making each page clear about its subject.", items: ["On-page SEO", "Homepage SEO", "Product page SEO", "Collection page SEO", "Heading structure", "Internal linking"] },
          { title: "Search listings and images", note: "What people see before they click.", items: ["Meta title optimisation", "Meta description optimisation", "Image alt text", "Image SEO"] },
          { title: "Content", note: "Words that serve the shopper first.", items: ["SEO-friendly product descriptions", "Keyword-focused content organisation"] },
        ],
      },
    ],
    benefitsTitle: "What better SEO work gives you",
    benefits: [
      { title: "Pages matched to real searches", text: "Each important collection and product has a clear subject, written in the words customers use." },
      { title: "Search listings worth clicking", text: "Titles and descriptions explain the product and the shop instead of trailing off mid-sentence." },
      { title: "Fewer hidden faults", text: "Broken links, duplicate pages and indexing problems are listed, explained and fixed where possible." },
      { title: "A foundation you keep", text: "Unlike an advert, a well-structured page keeps doing its job after the work is finished." },
    ],
    processTitle: "How we approach a store's SEO",
    process: [
      { title: "Audit", text: "We check indexing, structure, titles, links, images and content across your main templates." },
      { title: "Match pages to searches", text: "We work out which searches each collection and product should answer, and spot the gaps." },
      { title: "Improve the pages", text: "Titles, descriptions, headings, alt text and internal links are updated, starting with the most valuable pages." },
      { title: "Set up tracking", text: "Search Console is connected so you can see impressions, clicks and any new problems." },
    ],
    note: { title: "No first-page promises", text: "Nobody controls Google's rankings, so we do not guarantee first-page positions or a set amount of organic traffic. SEO also takes time to show. What we can do is make your store clear, sound and useful, and show you the data." },
    visualCaption: "A demonstration search listing, before and after rewriting its title and description.",
    caseStudies: ["verdelle-search-and-speed"],
    related: ["/product-catalogue-management", "/store-optimisation", "/social-media-marketing"],
    faqs: [
      { q: "How long does SEO take?", a: "Technical fixes can be picked up once search engines revisit your pages. Changes in visibility usually take months rather than days, and depend on competition and your store's history." },
      { q: "Can you guarantee the first page of Google?", a: "No, and be careful of anyone who does. We guarantee the work: what was checked, what was changed and why." },
      { q: "I have a new store. Is SEO worth it yet?", a: "The basics are. Good titles, clean URLs, alt text and Search Console are easier to set up now than to repair across hundreds of products later." },
      { q: "Do you use AI to write descriptions?", a: "We may use tools to help with drafting, but every description is checked and edited against your real product details before it goes live." },
    ],
    cta: { title: "Find out what search engines see", text: "Send your store link and the products you most want to be found for.", button: "Ask about SEO" },
  },
  {
    path: "/integrations-automation",
    name: "Integrations & Automation",
    short: "Apps, reviews, live chat, loyalty, CRM and automated emails, connected and configured.",
    metaTitle: "Shopify App Integrations & Automation",
    metaDescription:
      "Shopify app installation, review, upsell, chat, loyalty, shipping, CRM and analytics integrations, plus abandoned cart and welcome email automation setup.",
    tone: "brown",
    layout: "columns",
    visual: "flow",
    headline: "Let your store handle the repeat work",
    intro:
      "Reviews, stock updates, cart reminders and customer tags do not need a person each time. We connect the right tools to Shopify, configure them properly and check that they work together.",
    problemsTitle: "When tools create more work",
    problems: [
      { title: "Installed, never configured", text: "The app is live on default settings, in the wrong colours, asking for reviews before the parcel arrives." },
      { title: "Copying data by hand", text: "Orders go from Shopify to a spreadsheet to a courier's website. One typo and the parcel is lost." },
      { title: "Two apps doing one job", text: "A pop-up from one tool and a sign-up form from another, each sending its own welcome email." },
      { title: "Carts left without a word", text: "Shoppers who left with items in the cart hear nothing, because the reminder was never switched on." },
    ],
    blocks: [
      {
        id: "integrations",
        title: "App integrations and business systems",
        intro: "Good integrations streamline your operations and make shopping easier for your customers.",
        groups: [
          { title: "Selling and trust", note: "Tools shoppers see.", items: ["Review applications", "Product upsell applications", "Cross-sell applications", "Subscription applications", "Loyalty and rewards systems"] },
          { title: "Customer contact", note: "Tools that help you reply.", items: ["Customer support applications", "Live chat integrations", "Email marketing integrations", "CRM integrations"] },
          { title: "Operations and data", note: "Tools that save your team time.", items: ["Inventory management integrations", "Shipping integrations", "Analytics integrations", "Marketing integrations", "Payment and checkout configuration assistance where supported"] },
          { title: "Installation", note: "For any tool you have already chosen.", items: ["Shopify app installation and configuration", "Third-party tool connections"] },
        ],
      },
      {
        id: "automation",
        title: "Automation and email systems",
        intro: "This is setup work: we build the workflows, connect them and test them. If you want someone to plan, write and send your campaigns each month, that is our Email Marketing service.",
        groups: [
          { title: "Automated customer emails", note: "Triggered by what a customer does.", items: ["Email marketing integration", "Welcome email workflows", "Abandoned cart recovery setup", "Customer follow-up workflows", "Post-purchase communication workflows", "Order notification configuration"] },
          { title: "Segments and systems", note: "The rules behind the messages.", items: ["Customer segmentation setup", "Marketing automation configuration", "Customer retention systems", "Integration of automation tools"] },
        ],
      },
    ],
    benefitsTitle: "What a connected store feels like",
    benefits: [
      { title: "Fewer manual steps", text: "Information moves between your tools without copy and paste." },
      { title: "Faster, more consistent replies", text: "Order updates, answers and follow-ups go out on time, even when you are busy packing." },
      { title: "Only the tools you need", text: "We suggest removing overlap before adding anything new, which helps your costs and your page speed." },
    ],
    processTitle: "Connecting tools without surprises",
    process: [
      { title: "List what you use and what you repeat", text: "We go through your current apps and the tasks your team does by hand." },
      { title: "Choose the tools", text: "You get a recommendation with running costs and trade-offs before anything is installed." },
      { title: "Configure and match your brand", text: "Settings, triggers, timing and styling are set up, with permissions kept to what is needed." },
      { title: "Test with real scenarios", text: "We place test orders, abandon a test cart and follow each message through to the inbox." },
    ],
    visualCaption: "A demonstration abandoned-cart workflow, from trigger to follow-up.",
    caseStudies: ["isaro-welcome-emails", "tovik-custom-product-page"],
    related: ["/email-marketing", "/store-optimisation", "/store-management"],
    faqs: [
      { q: "What is the difference between this and Email Marketing?", a: "Here we set up the system: the platform connection, the workflows and the triggers. Email Marketing is ongoing: strategy, copywriting, campaigns, sending and reporting. You can take either one, or both." },
      { q: "Who pays for the apps?", a: "App subscriptions are billed to your store by the app or Shopify, separately from our fee. We tell you the listed cost before you install anything." },
      { q: "Can you connect a tool that has no Shopify app?", a: "Often, through a connector or an API, if the tool supports it. We check what is possible before you commit." },
      { q: "Can you help with payments?", a: "We can help configure the payment and checkout settings Shopify supports in your country. Identity checks and bank details must be completed by you, as the account owner." },
    ],
    cta: { title: "Which task would you like to stop doing by hand?", text: "Tell us the apps you use now and the jobs that take up your time.", button: "Plan an integration" },
  },
  {
    path: "/store-management",
    name: "Store Management & Maintenance",
    short: "Ongoing product, banner, content and theme upkeep, so the store stays current.",
    metaTitle: "Shopify Store Management & Maintenance",
    metaDescription:
      "Ongoing Shopify store management: product and collection updates, banners, seasonal promotions, discounts, inventory, theme maintenance and quality checks.",
    tone: "light",
    layout: "stack",
    visual: "calendar",
    headline: "Someone to look after the store while you run the business",
    intro:
      "A store is never finished. Prices change, stock runs out, the Easter banner is still up in June. We take on the regular upkeep, so your storefront stays accurate, organised and ready for the next promotion.",
    problemsTitle: "Small things that pile up",
    problems: [
      { title: "Sold-out items on the homepage", text: "The first product a visitor clicks is unavailable, and they do not click a second." },
      { title: "Promotions that start late", text: "The sale was announced on Instagram at nine. The banner and discount code went live at noon." },
      { title: "Nobody checks the store", text: "A broken link or missing image can sit there for weeks before a customer mentions it, if one ever does." },
      { title: "You are the bottleneck", text: "Every small edit waits for you, because no one else knows where the setting is." },
    ],
    blocks: [
      {
        id: "management",
        title: "What ongoing management includes",
        intro: "Regular support helps you keep a consistent, organised storefront. We agree the tasks and frequency around your sales calendar.",
        groups: [
          { title: "Products and stock", note: "Keeping the range accurate.", items: ["Product uploads", "Product updates", "Collection updates", "Catalogue organisation", "Inventory updates"] },
          { title: "Content and promotions", note: "Keeping the store current.", items: ["Banner updates", "Homepage content updates", "Seasonal promotional updates", "Discount configuration", "Store content management"] },
          { title: "Maintenance and checks", note: "Keeping the store working.", items: ["Ongoing storefront maintenance", "Theme maintenance", "Storefront quality checks", "App configuration support", "General technical assistance"] },
        ],
      },
    ],
    benefitsTitle: "Why store owners hand this over",
    benefits: [
      { title: "Promotions go live on time", text: "Banners, discounts and collections are prepared before the date, not on it." },
      { title: "Problems are found early", text: "Routine checks catch broken links, missing images and layout faults before customers report them." },
      { title: "One person who knows your store", text: "You do not explain your setup from the beginning each time you need a change." },
    ],
    processTitle: "How a month works",
    process: [
      { title: "Plan the month", text: "You share launches, promotions and priorities. We put them on a simple schedule." },
      { title: "Send requests as they come", text: "Use WhatsApp or email. We confirm each request and when to expect it." },
      { title: "Update and check", text: "Changes are made, then viewed on desktop and mobile before we mark them done." },
      { title: "Review together", text: "At the end of the month you see what was completed, what we noticed and what to plan next." },
    ],
    visualCaption: "A demonstration month of store upkeep: launches, banners, stock and checks.",
    caseStudies: ["haldenn-catalogue-organisation", "bramble-paw-homepage-repair"],
    related: ["/product-catalogue-management", "/social-media-marketing", "/shopify-technical-support"],
    faqs: [
      { q: "Is there a minimum contract?", a: "We agree the scope and period with you before starting. Tell us what you need each month and we will suggest an arrangement that fits it." },
      { q: "Can I send urgent requests?", a: "Yes. Message us on WhatsApp and tell us it is urgent. We will say when we can start before you rely on it." },
      { q: "Will you have access to my whole store?", a: "Only what the work requires. Shopify lets you choose permissions for each person, and you can remove access at any time." },
      { q: "Do you also answer customer messages?", a: "Comments and messages on social media can be covered by our social media management service. For store support inboxes, tell us your volume and we will discuss what is realistic." },
    ],
    cta: { title: "What would you hand over first?", text: "List the updates you do each week. We will suggest which ones to take off your plate.", button: "Discuss monthly support" },
  },
  {
    path: "/creative-services",
    name: "E-commerce Creative Services",
    short: "Banners, product visuals, sale graphics and AI-assisted video ads made for online stores.",
    metaTitle: "E-commerce Creative Services",
    metaDescription:
      "Shopify banners, product images and mockups, collection and sale graphics, lifestyle visuals and AI-assisted product video ads for online stores.",
    tone: "amber",
    layout: "ledger",
    visual: "banners",
    headline: "Product visuals that do the explaining",
    intro:
      "Customers cannot pick your product up, so the image has to do that job. We design banners, product graphics and campaign visuals that fit your store, your brand and the space they will appear in.",
    problemsTitle: "Why store graphics fall flat",
    problems: [
      { title: "Banner text nobody can read on a phone", text: "The headline is baked into a wide image, so on mobile it shrinks to the size of a caption or gets cut off." },
      { title: "Every product photo has a different background", text: "White wall, bed sheet, kitchen floor. The collection page looks like a marketplace, not a brand." },
      { title: "Sale graphics made in a hurry", text: "New fonts and colours for each promotion, and none of them yours." },
      { title: "No visuals for adverts", text: "You have a product and a budget, but only one square photo to work with." },
    ],
    blocks: [
      {
        id: "creative",
        title: "What we create",
        intro: "Creative work complements your store build, redesign or marketing, and improves how your products are presented.",
        groups: [
          { title: "Store banners", note: "Supplied in desktop and mobile versions.", items: ["Shopify homepage banners", "Collection banners", "Sale graphics", "Seasonal campaign graphics", "Promotional graphics"] },
          { title: "Product visuals", note: "Consistent backgrounds, crops and lighting.", items: ["Product images", "Product image mockups", "Product presentation graphics", "Product lifestyle visuals"] },
          { title: "Advertising and campaigns", note: "Made for the feed, not resized from a banner.", items: ["Product advertising creatives", "AI-assisted product video advertisements", "Marketing graphics for e-commerce campaigns"] },
          { title: "Brand", note: "The pieces that keep everything consistent.", items: ["Store branding assets"] },
        ],
      },
    ],
    benefitsTitle: "What stronger visuals do",
    benefits: [
      { title: "Show size, texture and use", text: "Shoppers get answers from the picture, before they read the description." },
      { title: "Make a small range look considered", text: "Ten products shot and framed the same way feel like a collection." },
      { title: "Load quickly", text: "Files are exported at sensible sizes, so good-looking pages do not become slow ones." },
    ],
    processTitle: "From brief to finished files",
    process: [
      { title: "Brief", text: "Tell us the product, the offer, where the graphic will appear and any brand rules." },
      { title: "Direction", text: "We share a first design for the main piece, so you can react before we make the full set." },
      { title: "Produce the set", text: "The approved look is applied to each size and placement you need." },
      { title: "Deliver and place", text: "You receive labelled files. If you like, we upload them to the store and check them on mobile." },
    ],
    note: { title: "How we use AI in visuals", text: "Some videos and scenes are made with AI assistance. We tell you when that is the case, and we keep your product true to life: no features, sizes or results it does not have." },
    visualCaption: "Demonstration campaign visuals for fictional brands, sized for store and social placements.",
    caseStudies: ["isaro-jewellery-store", "mirefa-launch-content"],
    related: ["/social-media-marketing", "/store-development", "/store-management"],
    faqs: [
      { q: "Do I need professional photos?", a: "They help, but clear photos taken in daylight on a plain background are often enough for us to clean up and work with. We will tell you if a photo needs to be retaken." },
      { q: "What are AI-assisted product videos?", a: "Short video adverts made from your product images with the help of AI tools, then edited by hand. They suit simple product showcases. We check that the product still looks like the real one." },
      { q: "Can I edit the graphics later?", a: "Tell us at the start if you want editable files and which tool you use, and we will include that in the scope." },
      { q: "Do you design logos?", a: "Our focus is store and campaign graphics. We can prepare branding assets for your store from an existing logo. Ask us if you need more than that." },
    ],
    cta: { title: "What are you promoting next?", text: "Share the product, the date and where you need the visuals to appear.", button: "Request creative work" },
  },
  {
    path: "/social-media-marketing",
    name: "Social Media Marketing & Management",
    short: "Strategy, content, publishing, community and paid ads that bring relevant visitors to your store.",
    metaTitle: "Social Media Marketing for Shopify Stores",
    metaDescription:
      "Social media management for online stores: strategy, content calendars, post design, Reels and TikToks, community management, paid ads and monthly reports.",
    tone: "orange",
    layout: "stack",
    visual: "social",
    headline: "Show up every week, even when you are busy packing orders",
    intro:
      "Most store owners do not run out of ideas. They run out of time. We plan, design, write and publish your social content, look after the comments and point the right people towards your store.",
    problemsTitle: "The usual social media story",
    problems: [
      { title: "Five posts, then silence", text: "You start strong in January. By the third week orders pick up, posting stops and the page looks abandoned." },
      { title: "Likes, but no store visits", text: "Posts get a friendly response, yet nothing tells people what you sell, what it costs or where to buy it." },
      { title: "Messages that wait too long", text: "“How much?” and “Do you deliver to…?” sit unanswered overnight, and the buyer moves on." },
      { title: "Boosting posts and hoping", text: "Money goes into the boost button without a clear audience, goal or way to measure it." },
    ],
    blocks: [
      {
        id: "social",
        title: "What we can run for you",
        intro: "This service helps you stay consistent, present your products well and bring relevant visitors to your store.",
        groups: [
          { title: "Strategy and research", note: "Deciding what to say, to whom, and where.", items: ["Social media strategy", "Competitor and audience research", "Hashtag and keyword research", "Social media account setup and profile optimisation"] },
          { title: "Content creation", note: "Made around your products, in your voice.", items: ["Content planning and monthly content calendars", "Post design and graphics", "Caption writing", "Short-form video content such as Reels and TikToks"] },
          { title: "Publishing and community", note: "The daily work that is easy to drop.", items: ["Social media account management", "Post scheduling and publishing", "Community management, including comments and messages"] },
          { title: "Campaigns and advertising", note: "For launches, sales and steady reach.", items: ["Product launch and promotional campaigns", "Seasonal sales campaigns", "Paid social media advertising setup and management", "Social shop and product catalogue connection where supported"] },
          { title: "Reporting", note: "What worked, what did not and what changes next month.", items: ["Performance tracking and monthly reporting"] },
        ],
      },
    ],
    benefitsTitle: "What consistent social gives a store",
    benefits: [
      { title: "A page that looks open for business", text: "When someone checks your profile before buying, they see recent posts and answered questions." },
      { title: "Content with a job", text: "Each post teaches, shows, answers or sells. You can see which in the calendar before it goes out." },
      { title: "Store and social in step", text: "Because we work on stores too, the offer in the post matches the banner, the price and the page it links to." },
    ],
    processTitle: "A month of social, step by step",
    process: [
      { title: "Learn the brand", text: "We study your products, customers, competitors and past posts, and agree goals and tone." },
      { title: "Plan the calendar", text: "You see the month's topics, formats and dates in one place, and approve them." },
      { title: "Create and publish", text: "Posts, captions and videos are produced, approved and scheduled. Comments and messages are handled as agreed." },
      { title: "Report and adjust", text: "You get a plain monthly report. The next calendar is based on what it shows." },
    ],
    note: { title: "Clear about costs and results", text: "Advertising spend is separate from our service fee and is paid by you directly to the platform. We do not guarantee follower growth, viral posts, reach or sales. We commit to the plan, the content, the publishing and honest reporting." },
    visualCaption: "A demonstration week of launch content for a fictional skincare brand.",
    caseStudies: ["mirefa-launch-content"],
    related: ["/email-marketing", "/creative-services", "/store-development"],
    faqs: [
      { q: "Which platforms do you manage?", a: "We recommend platforms based on where your customers are and what you can sustain. For most product brands that means starting with one or two, such as Instagram, TikTok or Facebook, and doing them well." },
      { q: "Is advertising spend included in the fee?", a: "No. Your service fee covers our work. Ad spend is a separate budget that you set and pay to the platform directly, from your own ad account." },
      { q: "Will I approve posts before they go live?", a: "Yes. You see the calendar and the content before publishing. Some clients later choose to approve only the plan, and that is up to you." },
      { q: "Can you guarantee followers or sales?", a: "No. Anyone who guarantees them is guessing or buying them. We report what happened and use it to improve the next month." },
    ],
    cta: { title: "Tell us about your brand and your pages", text: "Include your social links, how often you post now and what you would like social media to do for the store.", button: "Plan my social media" },
  },
  {
    path: "/email-marketing",
    name: "Email Marketing",
    short: "Newsletters, launches, cart reminders and win-backs, written, designed, sent and reported.",
    metaTitle: "Email Marketing for Shopify Stores",
    metaDescription:
      "Email marketing for online stores: strategy, branded templates, copywriting, newsletters, sales and launch campaigns, segmentation, deliverability and reporting.",
    tone: "brown",
    layout: "columns",
    visual: "email",
    headline: "Stay in touch with people who already like your store",
    intro:
      "Your subscribers asked to hear from you. We plan, write, design and send the emails that keep the conversation going, recover missed orders and give past customers a good reason to buy again.",
    problemsTitle: "What goes wrong with store emails",
    problems: [
      { title: "A list nobody writes to", text: "Hundreds of customers have opted in, and the last email went out two sales ago." },
      { title: "Every email is a discount", text: "Subscribers learn to wait for the next code, and full-price sales suffer." },
      { title: "Everyone gets the same message", text: "A first-time visitor and a customer with six orders both receive “Welcome! Here is 10% off”." },
      { title: "Emails landing in spam", text: "The sending domain was never authenticated, so inboxes have no reason to trust it." },
    ],
    blocks: [
      {
        id: "email",
        title: "What we can run for you",
        intro: "Email marketing helps you stay in touch with subscribers, recover missed orders and encourage repeat purchases. If you only need the workflows connected, see Integrations & Automation.",
        groups: [
          { title: "Strategy and setup", note: "The right platform, connected and trusted.", items: ["Email marketing strategy", "Email platform selection and setup", "Sender domain authentication and deliverability checks", "Sign-up forms and permission-based list growth", "Audience segmentation"] },
          { title: "Design and copy", note: "Emails that look like your store and read like a person.", items: ["Branded email template design", "Email copywriting", "Welcome, abandoned cart and post-purchase email content"] },
          { title: "Campaigns", note: "Planned around your products and calendar.", items: ["Newsletters", "Promotional and sales campaigns", "Product launch emails", "Seasonal campaigns", "Win-back campaigns for inactive customers"] },
          { title: "Ongoing management", note: "Sending, learning and improving.", items: ["Ongoing campaign management", "Campaign scheduling and sending", "Subject line and content testing", "Campaign performance reporting"] },
        ],
      },
    ],
    benefitsTitle: "Why email earns its place",
    benefits: [
      { title: "An audience you can reach directly", text: "Your list does not disappear when a social platform changes its algorithm." },
      { title: "Messages that match the customer", text: "New subscribers, recent buyers and quiet customers each hear something relevant." },
      { title: "A calm, regular rhythm", text: "Planned campaigns replace last-minute blasts, for you and for your readers." },
      { title: "Learning you can use elsewhere", text: "The subject lines and products people respond to also inform your store and social content." },
    ],
    processTitle: "How we run your email",
    process: [
      { title: "Check the foundations", text: "We review your platform, list, permissions, domain records and past results." },
      { title: "Plan the messages", text: "You approve a campaign calendar and the key automated emails." },
      { title: "Write, design, test", text: "Each email is written, built in your template, and tested on mobile and desktop. You approve it before it sends." },
      { title: "Send and report", text: "We send to the right segment, then share what people opened, clicked and bought, and what we will change." },
    ],
    note: { title: "Permission first", text: "Emails are only sent to people who have agreed to receive them, always with a clear unsubscribe option. We do not use bought lists. We also do not guarantee open rates, click rates, inbox placement or revenue." },
    visualCaption: "Demonstration emails for a fictional jewellery brand: welcome, cart reminder and launch.",
    caseStudies: ["isaro-welcome-emails"],
    related: ["/integrations-automation", "/social-media-marketing", "/store-optimisation"],
    faqs: [
      { q: "Which email platform should I use?", a: "It depends on your list size, budget and how much automation you need. We compare suitable options with you, and if your current platform does the job we will tell you to keep it." },
      { q: "Can I use a list I bought or collected elsewhere?", a: "We only send to people who agreed to hear from your store. Bought lists harm your sender reputation and can break the law in many countries." },
      { q: "How often should I email customers?", a: "Often enough to be remembered, not so often that people tune out. Many stores begin with two to four emails a month plus automated messages, then adjust using the results." },
      { q: "Is this different from automation setup?", a: "Yes. Automation setup connects the platform and builds the workflows once. Email Marketing is the ongoing planning, writing, sending and reporting. They work well together." },
    ],
    cta: { title: "Tell us about your list", text: "Roughly how many subscribers you have, which platform you use and when you last emailed them.", button: "Plan my email marketing" },
  },
];

export const serviceByPath = (p: string) => services.find((s) => s.path === p);

/** The 14 services shown on the homepage. Each links to the page (and part of it) that covers it. */
export type Offer = { title: string; text: string; to: string; icon: string };
export const offers: Record<string, Offer> = {
  development: { title: "Shopify Store Development", text: "A complete new store: setup, theme, pages, navigation and mobile layouts, ready for your first order.", to: "/store-development", icon: "Store" },
  redesign: { title: "Shopify Store Redesign", text: "A clearer, more current storefront, built around the products and pages you already have.", to: "/store-redesign#redesign", icon: "PanelsTopLeft" },
  customisation: { title: "Theme Customisation & Development", text: "Custom sections, Liquid, CSS and JavaScript for the things your theme cannot do by itself.", to: "/store-redesign#customisation", icon: "Braces" },
  support: { title: "Bug Fixing & Technical Support", text: "Missing sections, theme editor errors, app conflicts and broken layouts, traced to the cause and repaired where possible.", to: "/shopify-technical-support", icon: "Wrench" },
  speed: { title: "Store Speed & Performance Optimisation", text: "Lighter images, fewer unnecessary scripts and a steadier page, measured before and after.", to: "/store-optimisation#speed", icon: "Gauge" },
  catalogue: { title: "Product Upload & Catalogue Management", text: "Products, variants, SKUs, tags and collections entered consistently and easy to filter.", to: "/product-catalogue-management", icon: "Boxes" },
  seo: { title: "Shopify SEO", text: "Titles, collections, links and technical checks that help search engines understand your store.", to: "/shopify-seo", icon: "Search" },
  integrations: { title: "Third-Party Integrations", text: "Reviews, chat, shipping, loyalty, CRM and analytics tools connected and configured.", to: "/integrations-automation#integrations", icon: "Plug" },
  automation: { title: "E-commerce Automation", text: "Welcome emails, cart reminders and order updates that run without you pressing send.", to: "/integrations-automation#automation", icon: "Workflow" },
  management: { title: "Shopify Store Management", text: "Regular product, banner, discount and content updates, with routine checks.", to: "/store-management", icon: "CalendarCheck" },
  creative: { title: "Product Images & Store Graphics", text: "Banners, product visuals, sale graphics and video ads designed for the space they appear in.", to: "/creative-services", icon: "Image" },
  growth: { title: "E-commerce Growth Solutions", text: "Shopping journey reviews, bundles, upsells and analytics that take friction out of buying.", to: "/store-optimisation#growth", icon: "Sprout" },
  social: { title: "Social Media Marketing & Management", text: "Strategy, content, captions, short video, community replies and paid campaigns, planned monthly and tied to what your store is selling.", to: "/social-media-marketing", icon: "MessagesSquare" },
  email: { title: "Email Marketing", text: "Newsletters, launches, cart reminders and win-back campaigns, written and sent to people who asked to hear from you.", to: "/email-marketing", icon: "Mail" },
};

/** Options for the enquiry form: every major category in the catalogue. */
export const enquiryServices = [
  "Shopify store development",
  "Store redesign",
  "Theme customisation & development",
  "Bug fixing & technical support",
  "Speed & performance optimisation",
  "Product upload & catalogue management",
  "Shopify SEO",
  "App integrations & business systems",
  "Automation & email systems setup",
  "Store management & maintenance",
  "E-commerce creative services",
  "E-commerce growth & customer experience",
  "Social media marketing & management",
  "Email marketing",
  "Several services / not sure yet",
];
export const enquiryServiceFor: Record<string, string> = {
  "/store-development": enquiryServices[0],
  "/store-redesign": enquiryServices[1],
  "/shopify-technical-support": enquiryServices[3],
  "/store-optimisation": enquiryServices[4],
  "/product-catalogue-management": enquiryServices[5],
  "/shopify-seo": enquiryServices[6],
  "/integrations-automation": enquiryServices[7],
  "/store-management": enquiryServices[9],
  "/creative-services": enquiryServices[10],
  "/social-media-marketing": enquiryServices[12],
  "/email-marketing": enquiryServices[13],
};
