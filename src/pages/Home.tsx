import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { Faq, FinalCta, ProjectCard, Split } from "../components/Blocks";
import { Phone } from "../components/mocks/Storefront";
import { Shot } from "../components/Work";
import { faqs, processSteps, reasons } from "../data/content";
import { projects } from "../data/portfolio";
import { completedJobs, reviews } from "../data/reviews";
import { offers } from "../data/services";
import { site, whatsappLink } from "../data/site";

/** Counted from real records: Upwork job history, the service list and the process. */
const facts: [number, string][] = [
  [completedJobs, "jobs completed by our founder on Upwork"],
  [Object.keys(offers).length, "services, from store design to email"],
  [processSteps.length, "clear stages, with the price agreed first"],
];
const serviceGroups: [string, string[]][] = [
  ["Build", ["development", "redesign", "customisation", "support", "speed"]],
  ["Run", ["catalogue", "integrations", "automation", "management"]],
  ["Grow", ["seo", "creative", "growth", "social", "email"]],
];

export default function Home() {
  return (
    <>
      <Split tall className="h-[25rem] bg-orange sm:h-[32rem] lg:h-auto" panel={
        <div className="absolute top-[13%] left-1/2 w-[min(62%,17.5rem)] -translate-x-1/2 lg:w-[min(54%,21rem)]">
          <Phone><Shot n="belle-suit" alt="Belle Distinguée, a Shopify store built by our founder, open on a phone" eager /></Phone>
        </div>
      }>
        <h1 className="h1 hero-title">Your Store Should Be Selling. <span className="block whitespace-nowrap">Let's Make It <span className="text-orange">Bloom</span>.</span></h1>
        <p className="lead mt-6 max-w-[26rem] text-soft">We design, fix and market Shopify stores that shoppers trust.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link to="/contact" className="btn btn-orange">Get My Store Blooming</Link>
          <Link to="/services" className="link">See What We Do</Link>
        </div>
      </Split>

      <section aria-label="Track record" className="wrap pt-16 lg:pt-24">
        <ul className="grid gap-x-16 gap-y-8 md:grid-cols-3">
          {facts.map(([n, t]) => <li key={t}><strong className="block font-display text-[3.25rem] leading-none font-bold text-brown">{n}</strong><span className="mt-2 block max-w-[30ch] leading-snug text-balance text-soft">{t}</span></li>)}
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h2">Recent work</h2><Link to="/portfolio" className="link">View the portfolio</Link></div>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">{projects.slice(0, 2).map((p) => <ProjectCard key={p.slug} p={p} brief />)}</div>
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap">
          <h2 className="h2 max-w-[16ch]">Everything your store needs</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {serviceGroups.map(([g, keys]) => (
              <div key={g}><h3 className="font-display text-[1.5rem] font-semibold text-brown">{g}</h3>
                <ul className="mt-3">{keys.map((k) => <li key={k}><Link to={offers[k].to} className="inline-flex min-h-11 items-center leading-snug text-soft decoration-orange decoration-2 underline-offset-4 hover:text-ink hover:underline">{offers[k].title}</Link></li>)}</ul></div>
            ))}
          </div>
        </div>
      </section>

      {/* Why: four plain promises, next to the person making them */}
      <section id="why" className="on-dark relative bg-brown text-white">
        <div className="relative h-[24rem] overflow-hidden rounded-br-[5rem] sm:h-[32rem] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[43%] lg:rounded-br-[9rem]">
          <img src={founder} alt={`${site.founderName}, founder of Bibloom`} width={900} height={1200} loading="lazy" className="h-full w-full object-cover object-[50%_12%]" />
        </div>
        <div className="wrap grid gap-x-16 py-16 lg:grid-cols-[.9fr_1.1fr] lg:py-28">
          <div className="lg:col-start-2 lg:pl-6">
            <h2 className="h2">Why store owners choose Bibloom</h2>
            <ul className="mt-10 grid gap-7">
              {reasons.map((r) => <li key={r.title}><h3 className="font-display text-[1.5rem] leading-tight font-semibold">{r.title}</h3><p className="mt-1.5 text-blush">{r.text}</p></li>)}
            </ul>
            <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link to="/contact" className="btn btn-orange">Get My Store Blooming</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link">Ask on WhatsApp</a>
            </div>
            <p className="mt-4 text-blush">Asking is free.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h2">What clients say</h2><a href={site.upwork} target="_blank" rel="noopener noreferrer" className="link">Check them on Upwork</a></div>
          <ul className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.quote}><figure className="flex h-full flex-col">
                <blockquote className="font-display text-[1.4rem] leading-[1.32] font-medium text-brown">“{r.quote}”</blockquote>
                <figcaption className="mt-4 text-soft">{r.score && <>{r.score.toFixed(1)} out of 5, </>}{r.who}{r.job && <><br />{r.job}, {r.date}</>}</figcaption>
              </figure></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><h2 className="h2">Good questions</h2><Link to="/services#faq" className="link mt-3">See all questions</Link></div>
          <Faq items={[1, 2, 3, 11, 13].map((i) => faqs[i])} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
