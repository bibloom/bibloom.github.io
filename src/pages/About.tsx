import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { FinalCta } from "../components/Blocks";
import { Leaf, Swoop } from "../components/Shapes";
import { site } from "../data/site";

const focus: [string, string, string][] = [
  ["Shopify and e-commerce solutions", "Store builds, redesigns, apps, catalogues and the settings that hold them together.", "/services"],
  ["Storefront design and functionality", "A page has to look right and work right. We treat those as one job.", "/store-redesign"],
  ["Technical troubleshooting", "Theme editor errors, missing sections and app conflicts, traced to a cause.", "/shopify-technical-support"],
  ["User experience", "Every decision is checked against one question: is this easier for the shopper?", "/store-optimisation"],
  ["Social media and email marketing", "Regular, useful contact with customers, tied to what the store is selling.", "/social-media-marketing"],
];
const beliefs = [
  { title: "Attention to detail", text: "The gap between two buttons, the wording of a returns note, the image that crops badly on one phone. Customers may not name these things, but they feel them." },
  { title: "Business-focused problem-solving", text: "The right fix depends on your stock, your margins and your time. Sometimes the best advice is to leave something alone." },
  { title: "Client communication", text: "You will know what is happening without having to chase. Technical matters are explained in plain English." },
  { title: "Quality-focused delivery", text: "Work is tested on desktop and mobile before handover, and known limits are written down." },
];
export default function About() {
  const name = site.founderName;
  return (
    <>
      <section className="on-orange relative isolate overflow-hidden bg-amber">
        <Swoop className="-z-10 right-0 bottom-0 h-[52%] w-full lg:h-full lg:w-[55%]" b="var(--color-brown)" />
        <div className="wrap grid items-end gap-x-14 gap-y-10 pt-14 lg:grid-cols-[1.15fr_.85fr] lg:pt-16">
          <div className="lg:self-center lg:pb-20"><h1 className="h1">A store owner's second pair of hands</h1>
            <p className="lead mt-6 max-w-[36rem]">Bibloom helps businesses build, improve and maintain their place online. It is a small, hands-on service for people who take their store seriously and want someone who will too.</p>
            <p className="mt-7 font-display text-2xl leading-tight font-bold">{name ? <>{name}<br /><span className="text-lg font-semibold">Founder of Bibloom</span></> : "Founder of Bibloom"}</p></div>
          <div className="leaf mx-auto w-full max-w-md rounded-bl-none! lg:max-w-none" style={{ ["--leaf" as string]: "9rem" }}><img src={founder} alt={`${name || "The founder of Bibloom"}, smiling, in a brown suit and matching headwrap`} width={900} height={1200} fetchPriority="high" className="aspect-[4/4.9] w-full object-cover object-top" /></div>
        </div>
      </section>
      <section className="band"><div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[.75fr_1.25fr]"><h2 className="h2">Hello, and welcome</h2>
        <div className="grid max-w-[62ch] gap-5 text-[1.14rem]"><p>{name ? `I'm ${name}, and I started Bibloom` : "I started Bibloom"} around a simple idea: an online store is never only a website. It is stock, customers, deadlines and money, and it deserves to be looked after that way.</p><p>Store owners often end up with one person for the design, another for the code and nobody for the emails. Each does their part, and you carry the messages between them. Bibloom brings that work together, from the first theme setup to the campaign that brings a customer back.</p><p>When you write to us, you can describe the problem the way you see it. Working out what is behind it, and explaining it clearly, is our job.</p><p className="font-display text-xl font-bold">{site.tagline}. That is the whole plan.</p></div></div></section>
      <section className="band bg-paper"><div className="wrap"><h2 className="h2 max-w-2xl">What we spend our time on</h2><ul className="mt-11 border-b border-[#d9bba7]">{focus.map(([t, d, to]) => <li key={t} className="border-t border-[#d9bba7]"><Link to={to} className="group grid gap-x-12 gap-y-1 py-6 md:grid-cols-2"><h3 className="font-display text-[1.5rem] leading-tight font-bold decoration-orange decoration-[3px] underline-offset-4 group-hover:underline">{t}</h3><p>{d}</p></Link></li>)}</ul></div></section>
      <section className="on-dark band bg-chestnut text-white"><div className="wrap"><h2 className="h2">How we like to work</h2><ul className="mt-11 grid gap-x-14 gap-y-11 md:grid-cols-2">{beliefs.map((b) => <li key={b.title} className="grid grid-cols-[2rem_1fr] gap-4"><Leaf className="mt-0.5 h-7 w-7 text-amber" /><div><h3 className="h3">{b.title}</h3><p className="mt-2 max-w-[50ch] text-blush">{b.text}</p></div></li>)}</ul></div></section>
      <section className="band"><div className="wrap flex flex-wrap items-end justify-between gap-8"><div className="max-w-2xl"><h2 className="h2">Curious how a project runs?</h2><p className="lead mt-4">See each stage, what we need from you and what you receive.</p></div><div className="flex flex-wrap gap-3"><Link to="/process" className="btn btn-brown">See our process</Link><Link to="/portfolio" className="btn btn-line">View the portfolio</Link></div></div></section>
      <FinalCta title="Let's talk about your store" text="Tell us what you sell, what is working and what is not. We will take it from there." secondary="whatsapp" />
    </>
  );
}
