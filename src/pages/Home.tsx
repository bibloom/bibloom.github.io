import { Link } from "react-router-dom";
import { Feature, FinalCta, Portrait } from "../components/Blocks";
import { AuditArt, Bloom, FiveStars, Plant, ShareArt, Sprig } from "../components/Shapes";
import { DevicePair } from "../components/Work";
import { processSteps, reasons } from "../data/content";
import { projectBySlug } from "../data/portfolio";
import { completedJobs, reviews } from "../data/reviews";
import { AUDIT, COMMISSION, offers } from "../data/services";
import { site, whatsappLink } from "../data/site";

/** Counted from real records: Upwork job history, the service list and the process. */
const facts: [number, string][] = [
  [completedJobs, "jobs completed on Upwork"],
  [Object.keys(offers).length, "services, from store design to email"],
  [processSteps.length, "clear stages, with the price agreed first"],
];
const serviceGroups = [
  ["Build", "New stores, redesigns, theme changes and fixes."],
  ["Run", "Products, apps, automation and weekly upkeep."],
  ["Grow", "Search, social media, email and creative work."],
];

/** Four projects for the homepage. The hero already shows Belle Distinguée. */
const shown = ["preserve-beauty", "bookishly", "studio-raton", "social-media-client-accounts"].map((s) => projectBySlug(s)!);

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="wrap relative grid items-center gap-x-14 gap-y-24 pt-12 pb-24 lg:min-h-[min(44rem,calc(100svh-4.75rem))] lg:grid-cols-[1fr_1.12fr] lg:py-16">
          <div>
            <h1 className="h1 hero-title">Your Store Should Be Selling. <span className="block whitespace-nowrap">Let's Make It <span className="text-orange">Blo<span className="relative">o<Sprig className="absolute bottom-[78%] left-[24%] w-[.92em]" /></span>m</span>.</span></h1>
            <p className="lead mt-6 max-w-[28rem] text-soft">I design and build Shopify stores that are beautiful to look at and easy to buy from.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link to="/portfolio" className="btn btn-orange">See My Work</Link>
              <Link to="/contact" className="link">Get My Store Blooming</Link>
            </div>
          </div>
          <div className="relative">
            <Bloom className="absolute top-1/2 left-1/2 w-[108%] max-w-none -translate-1/2 lg:left-[63%] lg:w-[124%]" />
            <DevicePair desktop="belle-home" phone="belle-mobile" name="Belle Distinguée" eager className="relative" />
          </div>
        </div>
      </section>

      {/* The work comes first: this is a portfolio */}
      <section id="work" className="wrap pt-16 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h1">Selected work</h2><Link to="/portfolio" className="link">View the full portfolio</Link></div>
        <div className="mt-12 grid gap-8 lg:gap-10">{shown.map((p, i) => <Feature key={p.slug} p={p} i={i} />)}</div>
      </section>

      <section aria-label="Track record" className="wrap pt-20 pb-20 lg:pt-28 lg:pb-28">
        <ul className="grid gap-x-16 gap-y-8 md:grid-cols-3">
          {facts.map(([n, t]) => <li key={t}><strong className="block font-display text-[3.25rem] leading-none font-bold text-brown">{n}</strong><span className="mt-2 block max-w-[30ch] leading-snug text-balance text-soft">{t}</span></li>)}
        </ul>
      </section>

      <section className="band bg-paper">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h2">Everything your store needs</h2><Link to="/services" className="link">See all services</Link></div>
          <ul className="mt-6 grid gap-y-12 md:grid-cols-3">
            {serviceGroups.map(([g, t], i) => <li key={g}><div className="border-b-[3px] border-brown"><Plant stage={i as 0 | 1 | 2} className="h-36 w-36 lg:h-56 lg:w-56" /></div><h3 className="mt-7 font-display text-[2rem] leading-tight font-semibold text-brown">{g}</h3><p className="mt-2 max-w-[30ch] text-soft">{t}</p></li>)}
          </ul>
        </div>
      </section>

      {/* Two easy ways to start */}
      <section id="start" className="band">
        <ul className="wrap grid gap-8 lg:grid-cols-2">
          <li className="on-orange leaf group flex flex-col bg-amber" style={{ ["--leaf" as string]: "clamp(3.5rem,7vw,6.5rem)" }}>
            <AuditArt className="mt-9 w-full px-[5%]" />
            <div className="flex grow flex-col items-start bg-amber px-7 pt-9 pb-12 sm:px-12 sm:pb-14 lg:pl-16">
              <h2 className="h1 text-[clamp(1.95rem,3.3vw,2.95rem)]! leading-[1.06]!">I'll find the leaks.<br />For free.</h2>
              <p className="lead mt-5 mb-8 max-w-[27rem]">Send me your store link. I'll check it and tell you what to fix first.</p>
              <Link to="/contact" state={{ service: AUDIT }} className="btn btn-brown mt-auto">Get My Free Audit</Link>
            </div>
          </li>
          <li className="on-orange leaf group flex flex-col bg-orange" style={{ ["--leaf" as string]: "clamp(3.5rem,7vw,6.5rem)" }}>
            <ShareArt className="mt-9 w-full px-[5%]" />
            <div className="flex grow flex-col items-start px-7 pt-9 pb-12 sm:px-12 sm:pb-14 lg:pl-16">
              <h2 className="h1 text-[clamp(1.95rem,3.3vw,2.95rem)]! leading-[1.06]!">You keep the bloom.<br />I earn a petal.</h2>
              <p className="lead mt-5 mb-8 max-w-[27rem]">I work on commission too. Pay me an agreed share of sales instead of a fixed price, in writing before I start.</p>
              <Link to="/contact" state={{ service: COMMISSION }} className="btn btn-brown mt-auto">Ask About Commission</Link>
            </div>
          </li>
        </ul>
      </section>

      {/* Why: the person doing the work, and four plain promises */}
      <section id="why" className="on-dark overflow-hidden bg-brown text-white">
        <div className="wrap band grid items-center gap-x-24 gap-y-14 lg:grid-cols-[.82fr_1fr]">
          <Portrait className="w-full max-w-[29rem]" />
          <div className="relative">
            <h2 className="h2">Why store owners choose Bibloom</h2>
            <ul className="mt-10 border-t border-white/20">
              {reasons.map((r) => <li key={r.title} className="border-b border-white/20 py-5"><h3 className="font-display text-[1.4rem] leading-tight font-semibold">{r.title}</h3><p className="mt-1 text-blush">{r.text}</p></li>)}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link to="/contact" className="btn btn-orange">Get My Store Blooming</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews grow as leaves on one stem, which rises out of the section below */}
      <section id="reviews" className="overflow-hidden bg-white">
        <div className="wrap relative pt-20 pb-24 lg:pt-32 lg:pb-36">
          <div aria-hidden="true" className="vine absolute top-[7.5rem] bottom-0 left-[clamp(1.6rem,6vw,3.4rem)] w-[7px] -translate-x-1/2 bg-brown max-lg:top-[21rem] lg:top-[13rem] lg:left-1/2" />
          <Bloom still className="absolute top-[13.5rem] left-[clamp(1.6rem,6vw,3.4rem)] hidden w-60 -translate-x-1/2 lg:top-[5.5rem] lg:left-1/2 lg:block" />
          <Sprig className="absolute top-[19.65rem] left-[clamp(1.6rem,6vw,3.4rem)] w-10 -translate-x-[34%] lg:hidden" />
          <div className="grid gap-y-10 lg:grid-cols-2 lg:gap-x-28 lg:gap-y-0">
            <div className="lg:pt-4"><h2 className="h1 max-w-[9ch]">What clients say</h2><a href={site.upwork} target="_blank" rel="noopener noreferrer" className="link mt-6">Check them on Upwork</a></div>
            {reviews.map((r, i) => {
              const right = i % 2 === 0;
              return (
                <figure key={r.quote} className={`review relative ml-10 flex flex-col justify-between gap-8 px-8 py-10 sm:ml-16 sm:px-12 sm:py-12 lg:ml-0 lg:min-h-[19rem] ${["bg-amber text-ink lg:mt-44", "bg-brown text-white lg:-mt-16 lg:self-start", "bg-orange text-ink lg:mt-20"][i % 3]} ${right ? "leaf-r" : "leaf-r lg:leaf-l"}`}>
                  <svg viewBox="0 0 60 60" aria-hidden="true" className={`absolute bottom-0 left-0 w-[clamp(2.3rem,9vw,3.5rem)] -translate-x-[97%] translate-y-[58%] ${right ? "" : "lg:right-0 lg:left-auto lg:translate-x-[97%] lg:-scale-x-100"}`}><path d="M2 58C10 34 30 26 59 25" fill="none" stroke="var(--color-brown)" strokeWidth="7" /></svg>
                  <blockquote className="font-display text-[clamp(1.45rem,2.3vw,2rem)] leading-[1.24] font-semibold text-balance">“{r.quote}”</blockquote>
                  <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {r.score && <><FiveStars className="h-6" color={i % 3 === 1 ? "var(--color-amber)" : "var(--color-brown)"} /><span className="font-semibold">{r.score.toFixed(1)}<span className="sr-only"> out of 5</span></span></>}
                    <span className={i % 3 === 1 ? "text-blush" : ""}>{r.job ? `${r.job}, ${r.date}` : r.who}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
