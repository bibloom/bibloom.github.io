import { Check, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Corner, Faq, FinalCta, Intro } from "../components/Blocks";
import { AuditArt } from "../components/Shapes";
import { DevicePair, SocialWall } from "../components/Work";
import { faqs, industries } from "../data/content";
import { builds, jobs, monthly } from "../data/pricing";
import { record } from "../data/reviews";
import { AUDIT, enquiryServiceFor, services } from "../data/services";

/** Four ways I can help, each shown with real client work. */
const solutions = [
  { title: "Build and redesign", text: "A new store, or a better version of the one you have.", items: ["Shopify store setup and design", "Full store redesigns", "Custom sections and theme changes", "Mobile layouts that are easy to buy from"], to: "/store-development", tone: "bg-amber", art: <DevicePair desktop="preserve-home" phone="preserve-mobile" name="Preserve Beauty" /> },
  { title: "Fix and speed up", text: "The cause found and repaired, not covered up.", items: ["Bugs and broken layouts", "Theme and app conflicts", "Slow pages and heavy images", "Store reviews and buying journey checks"], to: "/shopify-technical-support", tone: "bg-orange", art: <AuditArt className="mx-auto w-[88%]" /> },
  { title: "Run and automate", text: "The daily work of a store, taken off your hands.", items: ["Product uploads and collections", "Banners, discounts and stock updates", "Apps connected and tested", "Automatic emails and order updates"], to: "/store-management", tone: "bg-brown", art: <DevicePair desktop="potgang-home" phone="potgang-mobile" name="Pot Gang" /> },
  { title: "Get seen and sell more", text: "Bring people in, then bring them back.", items: ["Shopify SEO", "Social media design and posting", "Newsletters and campaigns", "Product images and sale graphics"], to: "/social-media-marketing", tone: "bg-[#ffe9d2]", art: <SocialWall count={3} className="px-[4%]" /> },
];
/** The starting price for each service page, read from the price list. */
const all = [...builds, ...jobs, ...monthly.map((m) => ({ ...m, unit: "a month" }))];
const priceFor = (path: string) => all.find((p) => p.service === enquiryServiceFor[path]);

const problems: [string, string, string][] = [
  ["I have products but no website", "/store-development", "Store Development"],
  ["My store looks dated next to competitors", "/store-redesign", "Store Redesign"],
  ["My homepage sections have disappeared", "/shopify-technical-support", "Technical Support"],
  ["The theme cannot do what I want", "/store-redesign#customisation", "Theme Customisation"],
  ["My store is slow on phones", "/store-optimisation#speed", "Speed Optimisation"],
  ["People visit but do not buy", "/store-optimisation#growth", "Customer Experience"],
  ["I have hundreds of products to upload", "/product-catalogue-management", "Catalogue Management"],
  ["Nobody finds us on Google", "/shopify-seo", "Shopify SEO"],
  ["I copy orders and stock by hand", "/integrations-automation", "Integrations & Automation"],
  ["I have no time for weekly updates", "/store-management", "Store Management"],
  ["We stopped posting months ago", "/social-media-marketing", "Social Media"],
  ["I have an email list I never use", "/email-marketing", "Email Marketing"],
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden"><Corner /><div className="wrap relative pt-16 pb-14 lg:pt-24 lg:pb-20">
        <h1 className="h1 max-w-[14ch]">Everything your store needs, from one person</h1>
        <p className="lead mt-6 max-w-[34rem] text-soft">I design, fix, manage and market Shopify stores. Pick one service or combine several.</p>
      </div></section>

      <section aria-label="Track record" className="wrap">
        <ul className="grid border-y border-line sm:grid-cols-3">
          {record.map(([n, t]) => <li key={t} className="border-line py-6 max-sm:border-t max-sm:first:border-t-0 sm:border-l sm:px-9 sm:py-8 sm:first:border-l-0 sm:first:pl-0"><strong className="block font-display text-[2.6rem] leading-none font-semibold text-brown">{n}</strong><span className="mt-2 block leading-snug text-soft">{t}</span></li>)}
        </ul>
      </section>

      <section className="band"><ul className="wrap grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
        {solutions.map((s) => (
          <li key={s.title} className="flex flex-col items-start">
            <div className={`leaf flex aspect-[16/11] w-full items-center overflow-hidden px-[9%] ${s.tone}`} style={{ ["--leaf" as string]: "clamp(3rem,6vw,5.5rem)" }}><div className="w-full">{s.art}</div></div>
            <h2 className="mt-8 font-display text-[clamp(1.8rem,2.8vw,2.3rem)] leading-tight font-semibold text-brown">{s.title}</h2>
            <p className="mt-2 text-soft">{s.text}</p>
            <ul className="mt-6 mb-7 grid gap-2.5">{s.items.map((t) => <li key={t} className="flex gap-3 leading-snug"><Check aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-orange" />{t}</li>)}</ul>
            <Link to="/contact" state={{ service: enquiryServiceFor[s.to] }} className="btn btn-brown mt-auto">Discuss This<span className="sr-only">: {s.title}</span></Link>
          </li>))}
      </ul></section>

      <section id="list" className="band bg-paper"><div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h2">Every service, with a starting price</h2><Link to="/pricing" className="link">See all prices</Link></div>
        <div className="mt-10 border-t-2 border-orange">
          {services.map((s) => { const p = priceFor(s.path); return (
            <details key={s.path} name="services" className="faq border-b border-line">
              <summary className="grid min-h-[5rem] grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_auto_auto]">
                <span className="font-display text-[1.3rem] leading-tight font-semibold text-brown">{s.name}</span>
                {p && <span className="text-soft max-sm:col-start-1 max-sm:row-start-2">from <strong className="font-display text-[1.2rem] font-semibold text-ink">{p.price}</strong> {p.unit}</span>}
                <Plus aria-hidden="true" size={24} strokeWidth={1.75} className="plus shrink-0 text-orange max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1" />
              </summary>
              <div className="grid gap-x-16 gap-y-5 pt-1 pb-9 lg:grid-cols-[1fr_1fr]">
                <div><p className="lead max-w-[34rem]">{s.short}</p><Link to={s.path} className="link mt-3">What is included<span className="sr-only"> in {s.name}</span></Link></div>
                <ul className="grid gap-2.5 self-start">{s.blocks.flatMap((b) => b.groups).slice(0, 4).map((g) => <li key={g.title} className="flex gap-3 leading-snug"><Check aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-orange" />{g.title}</li>)}</ul>
              </div>
            </details>); })}
        </div>
      </div></section>
      <section id="problems" className="on-dark band bg-brown text-white">
        <div className="wrap">
          <h2 className="h2">Start from the problem</h2>
          <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
            {problems.map(([q, to, n]) => <li key={q}><Link to={to} className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-t border-white/20 py-3"><span className="font-display text-[1.2rem] leading-tight font-medium">{q}</span><span className="text-amber underline-offset-4 group-hover:underline">{n}</span></Link></li>)}
          </ul>
        </div>
      </section>
      <section className="band"><div className="wrap"><Intro title="Shops I can support" /><ul className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">{industries.map((x) => <li key={x.name}><h3 className="font-display text-[1.15rem] leading-tight font-semibold">{x.name}</h3><p className="mt-1 text-soft">{x.note}</p></li>)}</ul></div></section>
      <section id="faq" className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]"><h2 className="h2">Questions store owners ask first</h2><Faq items={faqs} /></div></section>
      <FinalCta title="Not sure what to do first?" text="Send me your store link. I will check it for free and tell you what to fix first." button="Get My Free Audit" service={AUDIT} />
    </>
  );
}
