import { Link } from "react-router-dom";
import { Corner, Faq, FinalCta, Intro } from "../components/Blocks";
import { faqs, industries } from "../data/content";
import { serviceByPath } from "../data/services";

const groups: { title: string; text: string; items: string[] }[] = [
  { title: "Build", text: "How the store looks, works and loads.", items: ["/store-development", "/store-redesign", "/shopify-technical-support", "/store-optimisation"] },
  { title: "Run", text: "The products, tools and upkeep behind it.", items: ["/product-catalogue-management", "/integrations-automation", "/store-management"] },
  { title: "Grow", text: "Bringing people in, and bringing them back.", items: ["/shopify-seo", "/creative-services", "/social-media-marketing", "/email-marketing"] },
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
      <section className="relative overflow-hidden"><Corner /><div className="wrap relative pt-16 pb-6 lg:pt-24"><h1 className="h1 max-w-[14ch]">Shopify and e-commerce services</h1><p className="lead mt-6 max-w-[36rem] text-soft">Pick one or combine several. Not sure what yours is called? <Link to="/services#problems" className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Start from the problem</Link>.</p></div></section>
      <section className="band"><div className="wrap">
        {groups.map((g) => (
          <div key={g.title} className="grid gap-x-16 gap-y-6 border-t border-line py-12 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[.6fr_1.4fr]">
            <div><h2 className="h2">{g.title}</h2><p className="mt-2 text-soft">{g.text}</p></div>
            <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {g.items.map((p) => { const s = serviceByPath(p)!; return <li key={p}><Link to={p} className="group block"><h3 className="font-display text-[1.45rem] leading-tight font-semibold decoration-orange decoration-2 underline-offset-4 group-hover:underline">{s.name}</h3><p className="mt-2 text-soft">{s.short}</p></Link></li>; })}
            </ul>
          </div>
        ))}
      </div></section>
      <section id="problems" className="on-dark band bg-brown text-white">
        <div className="wrap">
          <h2 className="h2">Start from the problem</h2>
          <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
            {problems.map(([q, to, n]) => <li key={q}><Link to={to} className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-t border-white/20 py-3"><span className="font-display text-[1.2rem] leading-tight font-medium">{q}</span><span className="text-amber underline-offset-4 group-hover:underline">{n}</span></Link></li>)}
          </ul>
        </div>
      </section>
      <section className="band"><div className="wrap"><Intro title="Shops we can support" /><ul className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">{industries.map((x) => <li key={x.name}><h3 className="font-display text-[1.15rem] leading-tight font-semibold">{x.name}</h3><p className="mt-1 text-soft">{x.note}</p></li>)}</ul></div></section>
      <section id="faq" className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]"><h2 className="h2">Questions store owners ask first</h2><Faq items={faqs} /></div></section>
      <FinalCta title="Need more than one?" text="Send us your whole list. We'll suggest an order that makes sense and a scope to match." />
    </>
  );
}
