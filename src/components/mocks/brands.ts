const files = import.meta.glob("../../assets/shop/*.webp", { eager: true, import: "default" }) as Record<string, string>;
export const shop = (name: string) => files[`../../assets/shop/${name}.webp`];

export type Brand = {
  key: string; name: string; font: string; logoSize: number; logoSpace?: string; weight: number; headWeight: number;
  bg: string; ink: string; accent: string; accentInk: string; panel: string;
  announce: string; nav: string[]; headline: string; sub: string; cta: string;
  layout: "split" | "overlay" | "reverse"; heroInk?: string; focus: string; phoneFocus: string;
  rowTitle: string; products: { img: string; name: string; price: string; tag?: string }[];
  detail: { title: string; price: string; text: string; optionLabel: string; options: string[]; button: string; rows: [string, string][]; extraTitle: string };
};
const p = (k: string, n: number) => `${k}-${n}`;

/** Fictional shops used for the demonstration storefronts. */
export const brands: Record<string, Brand> = {
  fashion: {
    key: "fashion", name: "Oren Thread", font: "var(--font-display)", logoSize: 2.1, weight: 700, headWeight: 600,
    bg: "#fffaf4", ink: "#331409", accent: "#6b2413", accentInk: "#fff", panel: "#efdfca",
    announce: "Free exchanges on your first order", nav: ["New in", "Knitwear", "Bags", "Hats", "Our fabric"],
    headline: "Knitwear for slow mornings", sub: "Soft layers in warm colours, made in small runs.", cta: "Shop knitwear",
    layout: "split", focus: "50% 50%", phoneFocus: "28% 50%", rowTitle: "This season's pieces",
    products: [{ img: p("fashion", 1), name: "Rib knit, four colours", price: "$68", tag: "New" }, { img: p("fashion", 2), name: "Market tote, rust", price: "$120" }, { img: p("fashion", 3), name: "Wide-brim hat, straw", price: "$46" }],
    detail: { title: "Rib knit jumper", price: "$68", text: "A mid-weight rib with a relaxed fit. Take your usual size, or one down for a closer shape.", optionLabel: "Size", options: ["XS", "S", "M", "L", "XL"], button: "Add to bag", rows: [["Fabric", "Cotton and wool blend"], ["Care", "Wash cold, dry flat"], ["Delivery", "Shown before you pay"]], extraTitle: "Wear it with" },
  },
  beauty: {
    key: "beauty", name: "mirefa", font: "Italiana, serif", logoSize: 3.1, weight: 400, headWeight: 400,
    bg: "#fff6f1", ink: "#4d170b", accent: "#b8482a", accentInk: "#fff", panel: "#f8d9c9",
    announce: "Build a three-step routine", nav: ["Shop by concern", "Serums", "Creams", "The routine", "Journal"],
    headline: "Three steps. Skin that feels looked after.", sub: "Cleanse, repair and hold on to moisture.", cta: "Build your routine",
    layout: "overlay", focus: "50% 60%", phoneFocus: "74% 60%", rowTitle: "The daily routine",
    products: [{ img: p("beauty", 3), name: "1. Gel cleanser", price: "$22" }, { img: p("beauty", 1), name: "2. Repair serum", price: "$38", tag: "Popular" }, { img: p("beauty", 2), name: "3. Barrier cream", price: "$32" }],
    detail: { title: "Repair serum", price: "$38", text: "A light, water-based serum that sinks in quickly. Use two drops after cleansing, morning and night.", optionLabel: "Bottle", options: ["30 ml", "50 ml"], button: "Add to routine", rows: [["Texture", "Light gel"], ["Good for", "Dry, tired-looking skin"], ["Fragrance", "None added"]], extraTitle: "Complete the routine" },
  },
  audio: {
    key: "audio", name: "tovik", font: "'Syne Variable', sans-serif", logoSize: 2.7, weight: 800, headWeight: 700,
    bg: "#241009", ink: "#fff1e6", accent: "#fe5a01", accentInk: "#2a0e05", panel: "#3a1b10",
    announce: "Compare every model side by side", nav: ["Headphones", "Speakers", "Earbuds", "Compare", "Support"],
    headline: "Hear the room, not the noise", sub: "The T1 headphones, with 30 mm drivers and a folding frame.", cta: "See the T1",
    layout: "overlay", heroInk: "#fff1e6", focus: "50% 60%", phoneFocus: "70% 60%", rowTitle: "Find your sound",
    products: [{ img: p("audio", 1), name: "T1 headphones", price: "$189", tag: "New" }, { img: p("audio", 2), name: "Drum speaker", price: "$129" }, { img: p("audio", 3), name: "Pip earbuds", price: "$89" }],
    detail: { title: "T1 headphones", price: "$189", text: "Closed-back headphones with a folding frame and replaceable ear pads.", optionLabel: "Colour", options: ["Chalk", "Ember", "Coal"], button: "Add to cart", rows: [["Drivers", "30 mm"], ["Weight", "240 g"], ["Charging", "USB-C"]], extraTitle: "Pairs well with" },
  },
  home: {
    key: "home", name: "Haldenn", font: "var(--font-sans)", logoSize: 2.3, logoSpace: "-0.03em", weight: 600, headWeight: 600,
    bg: "#ffffff", ink: "#2f1a10", accent: "#2f1a10", accentInk: "#fff", panel: "#ead7bf",
    announce: "Delivery dates shown on every product", nav: ["Living", "Bedroom", "Dining", "Lighting", "Materials"],
    headline: "Rooms that feel lived in", sub: "Furniture and lighting in clay, wood and wool.", cta: "Shop the living room",
    layout: "reverse", focus: "50% 50%", phoneFocus: "72% 50%", rowTitle: "Living room",
    products: [{ img: p("home", 3), name: "Lounge chair, wool, oat", price: "$540" }, { img: p("home", 1), name: "Table lamp, steel, rust", price: "$145" }, { img: p("home", 2), name: "Vase, stoneware, chalk", price: "$58" }],
    detail: { title: "Lounge chair, wool, oat", price: "$540", text: "A low, deep seat in textured wool on solid wood legs.", optionLabel: "Colour", options: ["Oat", "Rust", "Cocoa"], button: "Add to cart", rows: [["Width", "86 cm"], ["Depth", "82 cm"], ["Legs", "Solid ash"]], extraTitle: "In the same room" },
  },
  wellness: {
    key: "wellness", name: "verdelle", font: "var(--font-display)", logoSize: 2.6, weight: 800, headWeight: 800,
    bg: "#fff8ea", ink: "#17382a", accent: "#1f4a36", accentInk: "#fff8ea", panel: "#f6cf86",
    announce: "Full ingredient list on every page", nav: ["Greens", "Protein", "Bottles", "Ingredients", "Subscribe"],
    headline: "Good habits, easy to keep", sub: "Daily greens and plant protein with nothing to hide.", cta: "Start with greens",
    layout: "split", focus: "50% 60%", phoneFocus: "42% 60%", rowTitle: "Everyday essentials",
    products: [{ img: p("wellness", 1), name: "Daily greens, 60 capsules", price: "$29" }, { img: p("wellness", 2), name: "Plant protein, 900 g", price: "$42" }, { img: p("wellness", 3), name: "Steel bottle, 600 ml", price: "$24" }],
    detail: { title: "Daily greens", price: "$29", text: "Two capsules with breakfast. The full ingredient list and amounts are below.", optionLabel: "Supply", options: ["30 days", "90 days"], button: "Add to basket", rows: [["Contains", "60 capsules"], ["Serving", "2 a day"], ["Suitable for", "Vegans"]], extraTitle: "Goes well with" },
  },
  jewellery: {
    key: "jewellery", name: "ISARO", font: "'Cormorant Garamond', serif", logoSize: 2.8, logoSpace: "0.16em", weight: 600, headWeight: 500,
    bg: "#4a1308", ink: "#ffeeda", accent: "#ffeeda", accentInk: "#4a1308", panel: "#6a1c0c",
    announce: "Gift wrapping on every order", nav: ["Rings", "Earrings", "Bracelets", "Gifts", "Ring sizing"],
    headline: "A small thing they will keep for years", sub: "Gifts chosen by occasion, wrapped by hand.", cta: "Find a gift",
    layout: "overlay", heroInk: "#ffeeda", focus: "50% 60%", phoneFocus: "82% 60%", rowTitle: "Made to be given",
    products: [{ img: p("jewellery", 1), name: "Ember ring", price: "$210", tag: "Gift" }, { img: p("jewellery", 2), name: "Everyday hoops", price: "$95" }, { img: p("jewellery", 3), name: "Stacked bangles", price: "$140" }],
    detail: { title: "Ember ring", price: "$210", text: "A warm red stone in a four-claw setting. Not sure of the size? Our guide takes two minutes.", optionLabel: "Ring size", options: ["J", "L", "N", "P"], button: "Add to bag", rows: [["Metal", "Gold-plated silver"], ["Stone", "Lab-grown"], ["Arrives", "Gift wrapped"]], extraTitle: "Often given with" },
  },
};
