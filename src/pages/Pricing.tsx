import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Corner, Faq, FinalCta } from "../components/Blocks";
import { builds, jobs, monthly, others, priceFaqs, type Price } from "../data/pricing";

/** "from" sits small in front of the figure, so nobody reads a starting price as a final one. */
const Amount = ({ p, className = "", soft = "text-soft" }: { p: Price; className?: string; soft?: string }) => (
  <p className="flex flex-wrap items-baseline gap-x-2 whitespace-nowrap"><span className={soft}>from</span><strong className={`font-display leading-none font-semibold tracking-[-.02em] ${className}`}>{p.price}</strong>{p.unit && <span className={soft}>{p.unit}</span>}</p>
);

export default function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden"><Corner /><div className="wrap relative pt-16 pb-14 lg:pt-24 lg:pb-20">
        <h1 className="h1 max-w-[13ch]">Good stores, honest prices</h1>
        <p className="lead mt-6 max-w-[33rem] text-soft">These are starting prices in US dollars. You get the exact figure in writing before any work begins.</p>
      </div></section>

      <section aria-labelledby="builds"><div className="wrap">
        <div className="on-dark leaf bg-brown text-white" style={{ ["--leaf" as string]: "clamp(3.5rem,8vw,8rem)" }}>
          <div className="px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
            <h2 id="builds" className="h2">Build or redesign a store</h2>
            <ul className="mt-12 grid gap-y-14 lg:grid-cols-3">
              {builds.map((p) => (
                <li key={p.name} className="flex flex-col items-start border-white/20 max-lg:border-t max-lg:pt-10 lg:border-l lg:px-9 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
                  <h3 className="font-display text-[1.6rem] leading-tight font-semibold">{p.name}</h3>
                  <p className="mt-2 mb-8 max-w-[26ch] text-blush lg:min-h-[5.1rem] xl:min-h-[3.4rem]">{p.text}</p>
                  <Amount p={p} className="text-[clamp(3.2rem,5vw,4.1rem)] text-amber" soft="text-blush" />
                  <ul className="mt-8 mb-10 grid gap-3">{p.items!.map((t) => <li key={t} className="flex gap-3 leading-snug"><Check aria-hidden="true" size={19} className="mt-0.5 shrink-0 text-orange" />{t}</li>)}</ul>
                  <Link to="/contact" state={{ service: p.service }} className="btn btn-orange mt-auto">Start a Project<span className="sr-only">: {p.name}</span></Link>
                </li>))}
            </ul>
          </div>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <h2 className="h2">Single jobs</h2>
        <ul className="mt-10 grid gap-x-20 border-t-2 border-orange md:grid-cols-2">
          {jobs.map((p) => (
            <li key={p.name} className="group relative flex items-start justify-between gap-x-6 border-b border-line py-7">
              <div><h3 className="font-display text-[1.35rem] leading-tight font-semibold text-brown"><Link to="/contact" state={{ service: p.service }} className="decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.name}</Link></h3><p className="mt-1.5 text-soft">{p.text}</p></div>
              <div className="shrink-0 [&>p]:justify-end max-sm:[&>p]:max-w-[7rem]"><Amount p={p} className="text-[1.9rem] text-brown" /></div>
            </li>))}
        </ul>
      </div></section>

      <section className="band bg-paper"><div className="wrap">
        <h2 className="h2">Monthly support</h2>
        <ul className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-3">
          {monthly.map((p) => (
            <li key={p.name} className="flex flex-col items-start border-t-2 border-orange pt-7">
              <h3 className="font-display text-[1.6rem] leading-tight font-semibold text-brown">{p.name}</h3>
              <div className="mt-6"><Amount p={{ ...p, unit: "a month" }} className="text-[3rem] text-brown" /></div>
              <p className="mt-5 mb-5 max-w-[30ch] text-soft">{p.text}</p>
              <Link to="/contact" state={{ service: p.service }} className="link mt-auto">Discuss this<span className="sr-only">: {p.name}</span></Link>
            </li>))}
        </ul>
      </div></section>

      <section className="band"><ul className="wrap grid gap-8 lg:grid-cols-2">
        {others.map((o, i) => (
          <li key={o.name} className={`on-orange leaf flex flex-col items-start px-8 py-12 sm:px-12 sm:py-14 ${i ? "bg-orange" : "bg-amber"}`} style={{ ["--leaf" as string]: "clamp(3rem,6vw,5.5rem)" }}>
            <h2 className="font-display text-[1.35rem] font-semibold">{o.name}</h2>
            <p className="mt-3 font-display text-[clamp(2.3rem,4.2vw,3.5rem)] leading-none font-bold tracking-[-.022em]">{o.price}</p>
            <p className="lead mt-5 mb-8 max-w-[25rem]">{o.text}</p>
            <Link to="/contact" state={{ service: o.service }} className="btn btn-brown mt-auto">{o.button}</Link>
          </li>))}
      </ul></section>

      <section className="pb-[clamp(4.5rem,10vw,9rem)]"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]"><h2 className="h2">About the prices</h2><Faq items={priceFaqs} /></div></section>
      <FinalCta title="Want an exact price?" text="Tell me what you need and send your store link if you have one. I will reply with a scope and a figure." button="Get My Price" />
    </>
  );
}
