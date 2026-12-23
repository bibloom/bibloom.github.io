import { projects } from "../data/portfolio";
import { services } from "../data/services";
import { site } from "../data/site";

export type Meta = { title: string; description: string };
const t = (s: string) => `${s} | ${site.name}`;

/** Titles and descriptions for every route. Also used to prerender pages and build the sitemap. */
export const routes: Record<string, Meta> = {
  "/": { title: `${site.name} | Shopify Design, Support & Marketing`, description: "Bibloom builds, redesigns, fixes and manages Shopify stores, with SEO, creative work, social media and email marketing for growing online businesses." },
  "/services": { title: t("Shopify & E-commerce Services"), description: "Every Bibloom service in one place: store development, redesign, technical support, optimisation, catalogue, SEO, automation, creative, social and email." },
  ...Object.fromEntries(services.map((s) => [s.path, { title: t(s.metaTitle), description: s.metaDescription }])),
  "/portfolio": { title: t("Portfolio"), description: "Demonstration Shopify store designs, redesigns, technical repairs, catalogue, SEO, social media and email projects by Bibloom." },
  ...Object.fromEntries(projects.map((p) => [`/portfolio/${p.slug}`, { title: t(`${p.title}: ${p.projectType}`), description: `${p.demo ? "Demonstration project. " : ""}${p.summary}` }])),
  "/about": { title: t("About"), description: "Meet the founder of Bibloom and see how we help businesses build, improve and maintain their Shopify stores." },
  "/process": { title: t("Our Process"), description: "How a Bibloom project works, from first conversation and store review to design, testing, delivery and ongoing support." },
  "/contact": { title: t("Contact & Start a Project"), description: "Tell Bibloom about your Shopify store or e-commerce project by enquiry form, WhatsApp or email." },
};
export const notFound: Meta = { title: t("Page not found"), description: "This page does not exist." };
export const metaFor = (path: string) => routes[path.replace(/(.)\/$/, "$1")] ?? notFound;
