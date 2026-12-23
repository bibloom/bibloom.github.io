import { projects } from "../data/portfolio";
import { services } from "../data/services";
import { site } from "../data/site";

export type Meta = { title: string; description: string };
const t = (s: string) => `${s} | ${site.name}`;

/** Titles and descriptions for every route. Also used to prerender pages and build the sitemap. */
export const routes: Record<string, Meta> = {
  "/": { title: `${site.name} | Shopify Portfolio of ${site.founderName}`, description: "The portfolio of Abibat Jimoh, founder of Bibloom: Shopify stores, redesigns and social media for fashion, beauty and gift brands, with services and a free store audit." },
  "/services": { title: t("Shopify & E-commerce Services"), description: "Every Bibloom service in one place: store development, redesign, technical support, optimisation, catalogue, SEO, automation, creative, social and email." },
  ...Object.fromEntries(services.map((s) => [s.path, { title: t(s.metaTitle), description: s.metaDescription }])),
  "/portfolio": { title: t("Portfolio"), description: "Online stores and social media accounts by Abibat Jimoh of Bibloom: Belle Distinguée, Bookishly, Preserve Beauty, Studio Raton and more." },
  ...Object.fromEntries(projects.map((p) => [`/portfolio/${p.slug}`, { title: t(`${p.title}: ${p.projectType}`), description: p.summary }])),
  "/about": { title: t("About"), description: "Meet Abibat Jimoh, founder of Bibloom. She builds, fixes and looks after Shopify stores for growing businesses." },
  "/reviews": { title: t("Client Reviews"), description: "Reviews of Abibat Jimoh of Bibloom from Fiverr and Upwork clients: websites, Shopify repairs, consultations and social media work." },
  "/pricing": { title: t("Pricing"), description: "Starting prices for Shopify store setup, redesigns, fixes, SEO, social media and email marketing by Abibat Jimoh of Bibloom. Free store audit." },
  "/process": { title: t("How I Work"), description: "How a Bibloom project works, from first conversation and store review to design, testing, delivery and ongoing support." },
  "/contact": { title: t("Contact & Start a Project"), description: "Tell Bibloom about your Shopify store or e-commerce project by enquiry form, WhatsApp or email." },
};
export const notFound: Meta = { title: t("Page not found"), description: "This page does not exist." };
export const metaFor = (path: string) => routes[path.replace(/(.)\/$/, "$1")] ?? notFound;
