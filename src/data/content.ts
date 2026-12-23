export const values = [
  { title: "Store Development", text: "New storefronts planned around your products, your brand and the way people shop on a phone.", to: "/store-development" },
  { title: "Technical Expertise", text: "Theme code, settings and app problems investigated properly, with the cause explained in plain English.", to: "/shopify-technical-support" },
  { title: "Conversion-Focused Optimisation", text: "Clearer pages, lighter loading and fewer dead ends between the first visit and the checkout.", to: "/store-optimisation" },
  { title: "Ongoing E-commerce & Marketing Support", text: "Store updates, social media and email handled by someone who already knows your shop.", to: "/store-management" },
];

/** "Why store owners choose Bibloom": the worry, then what we do about it. */
export const worries = [
  { worry: "What if I pay and nothing happens?", title: "You agree everything first", text: "Scope, price and timeline are confirmed before work begins. After that, you know what is being done and what comes next." },
  { worry: "I can't have my store go down.", title: "Your live store stays safe", text: "Theme changes are made on a copy. Customers keep shopping, and nothing goes live until you approve it." },
  { worry: "I don't understand the technical side.", title: "Plain English, always", text: "Tell us what you see. We find the cause of theme errors, missing sections and broken settings, and explain it clearly." },
  { worry: "A pretty store won't pay my bills.", title: "We think like a business", text: "Your products, delivery and customers come first. Design choices are there to make buying easier." },
  { worry: "I don't want to manage five freelancers.", title: "Store, social and email together", text: "Build, repairs, graphics, social media and email come from one place, so your offer matches everywhere." },
  { worry: "What if something is wrong after handover?", title: "Checked before you get it", text: "Menus, products, forms and cart are tested on phone and desktop. You also learn how to edit your store yourself." },
];

export const processSteps = [
  { title: "Discovery & Consultation", short: "You tell us about the business, the store and what is not working.", text: "We start with a conversation on WhatsApp, by email or on a call. We want to understand what you sell, who buys it and what you want to change.", you: "Share your store link or product details, your goals and any deadline.", get: "A clear answer on whether we are the right fit, and what we would look at first." },
  { title: "Store Review & Requirements", short: "We look at the store itself and list what the work really involves.", text: "For existing stores we review the theme, apps, content and customer journey. For new ones we go through products, branding, markets and policies.", you: "Approve limited collaborator access if we need to see inside your admin.", get: "A written list of requirements and anything that could affect cost or timing." },
  { title: "Planning & Strategy", short: "Scope, priorities, price and timeline are agreed before work begins.", text: "We put the work in a sensible order and explain the reasons. If something you asked for is not worth doing yet, we say so.", you: "Review the scope, ask questions and confirm.", get: "An agreed scope, price, timeline and list of what we need from you." },
  { title: "Design & Development", short: "The work happens on a copy of your store, with previews along the way.", text: "Designs, code, content or campaigns are produced in stages. You see important pieces early, while changing them is still easy.", you: "Give feedback on each preview, ideally in one message.", get: "Preview links, regular updates and no surprises at the end." },
  { title: "Testing & Quality Assurance", short: "Pages, links, forms and key functions are checked on desktop and mobile.", text: "We test the parts customers rely on: menus, filters, variants, cart, forms, discount codes and the display on different screen sizes.", you: "Try it yourself and tell us about anything that feels wrong.", get: "A checked piece of work with known limits written down." },
  { title: "Delivery & Ongoing Support", short: "We publish, show you how to manage it, and stay available.", text: "The approved work goes live. We explain how to edit it and what to watch, then agree any continuing support you want.", you: "Decide what you would like to manage yourself.", get: "A handover note, and the option of ongoing help with the store, social media or email." },
];

export const industries: { name: string; note: string; img?: string; icon: string }[] = [
  { name: "Fashion & Apparel", note: "Size guides, variants and lookbooks", img: "tile-fashion", icon: "Shirt" },
  { name: "Beauty & Cosmetics", note: "Routines, shades and ingredients", img: "tile-beauty", icon: "Sparkles" },
  { name: "Health & Wellness", note: "Careful claims and subscriptions", img: "tile-wellness", icon: "HeartPulse" },
  { name: "Electronics & Technology", note: "Specifications and comparisons", img: "audio-1", icon: "Headphones" },
  { name: "Home & Furniture", note: "Dimensions, materials and rooms", img: "home-3", icon: "Armchair" },
  { name: "Jewellery & Accessories", note: "Gifting, sizing and close-up detail", img: "jewellery-1", icon: "Gem" },
  { name: "Sports & Fitness", note: "Bundles and activity-based menus", icon: "Dumbbell" },
  { name: "Food & Lifestyle", note: "Freshness, delivery areas and gift boxes", icon: "UtensilsCrossed" },
  { name: "Pet Products", note: "Shop by pet, size and repeat orders", icon: "PawPrint" },
  { name: "General Retail", note: "Large ranges made easy to browse", icon: "ShoppingBasket" },
];

export const faqs = [
  { q: "What Shopify services does Bibloom provide?", a: "Store development, redesign, theme customisation, bug fixing, speed optimisation, catalogue management, SEO, app integrations, automation, ongoing store management, creative work, social media and email marketing. You can take one service or combine several." },
  { q: "Can you build a Shopify store from scratch?", a: "Yes. We can help you open the account, choose and configure a theme, design the pages, add your products and set up menus and policies, then test everything before launch." },
  { q: "Can you redesign an existing Shopify store?", a: "Yes. We work on a duplicate of your theme, so your current store stays live while the new version is designed and reviewed. Your products, orders and customers are not affected." },
  { q: "Can you fix Shopify theme errors?", a: "We investigate theme editor errors, missing sections, Liquid errors, broken layouts and app conflicts. We inspect the store first, then tell you what can be resolved and what it involves." },
  { q: "Can you customise an existing Shopify theme?", a: "Yes. We can add custom sections, adjust layouts and write Liquid, CSS or JavaScript where the theme editor is not enough. New sections come with settings you can edit yourself." },
  { q: "Can you help with product uploads?", a: "Yes, from a few products to a bulk import. That includes images, variants, prices, SKUs, stock quantities, tags and collections." },
  { q: "Do you provide Shopify SEO?", a: "Yes. We cover audits, titles and descriptions, headings, internal links, image alt text, technical checks and Search Console setup. We do not promise particular rankings, because nobody controls them." },
  { q: "Can you improve mobile responsiveness?", a: "Yes. We check your main pages on small screens and correct text, spacing, menus, images and buttons that do not adapt properly. Mobile checks are also part of every design project." },
  { q: "Can you integrate third-party applications?", a: "Yes. We install and configure review, chat, email, loyalty, shipping, inventory, analytics and CRM tools. We check compatibility and running costs with you first." },
  { q: "Do you provide ongoing Shopify store management?", a: "Yes. We can handle regular product, banner, discount and content updates along with routine storefront checks. The tasks and frequency are agreed with you." },
  { q: "Can you manage my social media accounts?", a: "Yes. We can plan the calendar, design posts, write captions, publish content and look after comments and messages. Paid advertising can be added, with your ad spend kept separate from our fee." },
  { q: "Can you run email marketing for my store?", a: "Yes. We cover strategy, templates, copywriting, campaigns, segmentation, sending and reporting. Emails only go to people who have agreed to receive them." },
  { q: "Can you work with an existing store?", a: "Yes. Much of our service list is for stores that are already open. We begin by reviewing what you have, and we keep whatever is working." },
  { q: "How do I start a project?", a: "Send the enquiry form or message us on WhatsApp with your store link, if you have one, and what you need. We will reply with questions, then suggest a scope before any work begins." },
];

/** What happens after someone makes contact. Shown on the contact page and homepage. */
export const afterContact = [
  { title: "We read your message", text: "And look at your store, if you sent a link." },
  { title: "We reply with questions", text: "On WhatsApp or by email, whichever you prefer." },
  { title: "You receive a suggested scope", text: "What we would do, what it costs and how long it should take." },
  { title: "You decide", text: "Work starts only after you agree to the scope." },
];
