import { Link } from "react-router-dom";
import { Intro } from "../components/Blocks";
import { Icon } from "../components/Icon";
import { Monitor, StoreHome } from "../components/mocks/Storefront";
import { Swoop } from "../components/Shapes";
import { serviceByPath } from "../data/services";

const groups: { title: string; text: string; items: [string, string][] }[] = [
  { title: "Build and improve", text: "The storefront itself: how it looks, how it works and how easy it is to shop.", items: [["/store-development", "Store"], ["/store-redesign", "PanelsTopLeft"], ["/shopify-technical-support", "Wrench"], ["/store-optimisation", "Gauge"]] },
  { title: "Organise and run", text: "The products, tools and upkeep behind a store that works day after day.", items: [["/product-catalogue-management", "Boxes"], ["/integrations-automation", "Workflow"], ["/store-management", "CalendarCheck"]] },
  { title: "Attract and return", text: "Helping the right people find you, and giving them a reason to come back.", items: [["/shopify-seo", "Search"], ["/creative-services", "Image"], ["/social-media-marketing", "MessagesSquare"], ["/email-marketing", "Mail"]] },
];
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
      <section className="on-orange relative isolate overflow-hidden bg-orange">
        <Swoop className="-z-10 right-0 bottom-0 h-[45%] w-full lg:h-[88%] lg:w-[58%]" a="var(--color-brown)" />
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div><h1 className="h1">Shopify and e-commerce services</h1><p className="lead mt-6 max-w-[36rem]">A storefront is only one part of an online business. Here is the full range of what we do, from the first theme install to next month's newsletter.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" className="btn btn-brown">Start a Project</Link><Link to="/services#problems" className="btn btn-line">Start from the problem</Link></div></div>
          <Monitor className="mx-auto w-full max-w-2xl"><StoreHome brand="home" eager /></Monitor>
        </div>
      </section>
      {groups.map((g, i) => (
        <section key={g.title} className={`band ${i === 1 ? "bg-paper" : ""}`}>
          <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[.7fr_1.3fr]">
            <div className="lg:sticky lg:top-32 lg:self-start"><h2 className="h2">{g.title}</h2><p className="lead mt-4">{g.text}</p></div>
            <ul className="border-b border-[#d9bba7]">
              {g.items.map(([p, icon]) => { const s = serviceByPath(p)!; const list = s.blocks.flatMap((b) => b.groups.map((x) => x.title)).filter((x) => x !== "Everything else"); return (
                <li key={p} className="border-t border-[#d9bba7] py-8"><div className="grid grid-cols-[2.75rem_1fr] gap-x-4"><Icon name={icon} className="mt-1 h-9 w-9 text-orange" /><div><h3 className="font-display text-[clamp(1.5rem,2.6vw,1.9rem)] leading-[1.1] font-bold">{s.name}</h3><p className="mt-2 max-w-[56ch]">{s.short}</p><p className="mt-2 max-w-[60ch] text-soft">Covers {list.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join(", ").replace(/sEO/g, "SEO")}.</p><Link to={p} className="link mt-2">See what's included<span className="sr-only"> in {s.name}</span></Link></div></div></li>
              ); })}
            </ul>
          </div>
        </section>
      ))}
      <section id="problems" className="on-dark band bg-brown text-white">
        <div className="wrap">
          <Intro title="Start from the problem">Pick the sentence that sounds like something you have said.</Intro>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {problems.map(([q, to, n]) => <li key={q} className="border-t border-white/25"><Link to={to} className="group flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4"><span className="font-display text-[1.3rem] leading-tight font-semibold">“{q}”</span><span className="font-semibold text-amber underline-offset-4 group-hover:underline">{n}</span></Link></li>)}
          </ul>
        </div>
      </section>
      <FinalCtaLight />
    </>
  );
}
/* The problem list above is already brown, so this page closes on white instead. */
const FinalCtaLight = () => (
  <section className="band"><div className="wrap flex flex-wrap items-end justify-between gap-8"><Intro title="Need more than one?">Tell us everything on your list. We will suggest an order that makes sense and a scope to match.</Intro><div className="flex flex-wrap gap-3"><Link to="/contact" className="btn btn-orange">Start a Project</Link><Link to="/contact#direct" className="btn btn-line">Contact Us</Link></div></div></section>
);
