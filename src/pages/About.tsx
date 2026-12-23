import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { FinalCta } from "../components/Blocks";
import { Bloom, FiveStars } from "../components/Shapes";
import { Shot } from "../components/Work";
import { projectBySlug, projects } from "../data/portfolio";
import { completedJobs, reviews } from "../data/reviews";
import { offers } from "../data/services";
import { site } from "../data/site";

const beliefs = [
  { title: "Small things count", text: "Customers may not name the button that is hard to tap, but they feel it. I fix it." },
  { title: "Business first", text: "The right answer depends on your stock, margins and time. Sometimes it is to leave something alone." },
  { title: "No chasing", text: "You always know what is happening, in plain English." },
  { title: "Tested before handover", text: "Work is checked on desktop and mobile, and known limits are written down." },
];
/** Counted from the site's own records. */
const facts: [number, string][] = [
  [completedJobs, "jobs completed on Upwork"],
  [projects.filter((p) => p.url).length, "live stores in my portfolio"],
  [Object.keys(offers).length, "services, from design to email"],
];
const strip = ["bookishly", "belle-distinguee", "studio-raton"].map((s) => projectBySlug(s)!);
const [first, last] = site.founderName.split(" ");
const quote = reviews.find((r) => r.quote.includes(first)) ?? reviews[0];

export default function About() {
  return (
    <>
      {/* A profile page: the name set large, and a portrait that crosses into the next section */}
      <section className="relative overflow-x-clip">
        <div className="wrap relative grid gap-x-16 gap-y-12 pt-12 lg:grid-cols-[1.02fr_.98fr] lg:pt-16">
          <div className="relative z-[2] lg:pt-6 lg:pb-14">
            <h1 className="font-display text-[clamp(4.4rem,12.4vw,11.5rem)] leading-[.84] font-bold tracking-[-.045em] text-brown">{first}<br />{last}</h1>
            <p className="mt-9 max-w-[25ch] font-display text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.22] font-medium text-brown lg:mt-14">Shopify designer and founder of Bibloom.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><Link to="/portfolio" className="btn btn-orange">See My Work</Link><Link to="/contact" className="link">Start a project</Link></div>
          </div>
          <div className="relative z-[1] lg:-mb-60">
            <Bloom className="absolute top-[-9%] left-1/2 w-[158%] max-w-none -translate-x-1/2 lg:left-[60%] lg:w-[140%]" />
            <div className="leaf relative aspect-[3/4]" style={{ ["--leaf" as string]: "clamp(4rem,9vw,8.5rem)" }}>
              <img src={founder} alt={`${site.founderName}, smiling, in a brown suit and matching headwrap`} width={900} height={1200} fetchPriority="high" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="on-dark -mt-24 bg-brown text-white lg:mt-0">
        <div className="wrap pt-40 pb-20 lg:pt-28 lg:pb-28">
          <div className="lg:max-w-[56%]">
            <h2 className="h1">A store owner's second pair of hands</h2>
            <p className="lead mt-8 max-w-[34rem] text-blush">Store owners often end up with one person for the design, another for the code and nobody for the emails. You carry the messages between them.</p>
            <p className="lead mt-5 max-w-[34rem] text-blush">I bring that work together. Describe the problem the way you see it. Finding what is behind it, and explaining it clearly, is my job.</p>
          </div>
          <ul className="mt-16 grid border-t border-white/20 sm:grid-cols-3 lg:mt-24">
            {facts.map(([n, t]) => <li key={t} className="border-b border-white/20 py-7 sm:border-b-0 sm:border-l sm:py-9 sm:pl-8 sm:first:border-l-0 sm:first:pl-0"><strong className="block font-display text-[clamp(3.5rem,6vw,5.5rem)] leading-none font-bold tracking-[-.03em]">{n}</strong><span className="mt-3 block text-blush">{t}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h1">Work I'm proud of</h2><Link to="/portfolio" className="link">View the portfolio</Link></div>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3 md:items-start">
            {strip.map((p, i) => (
              <li key={p.slug} className={`group relative ${["", "md:mt-20", "md:mt-40"][i]}`}>
                <div className={i % 2 ? "leaf-flip" : "leaf"} style={{ ["--leaf" as string]: "clamp(2.5rem,5vw,4.5rem)" }}><Shot n={p.phone!} alt={`${p.title} on a phone`} className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" /></div>
                <h3 className="mt-5 font-display text-[1.6rem] leading-tight font-semibold"><Link to={`/portfolio/${p.slug}`} className="decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.title}</Link></h3>
                <p className="mt-1 text-soft">{p.industry}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-amber text-ink" aria-label="Client review">
        <figure className="wrap py-24 lg:py-36">
          <FiveStars className="h-8" color="var(--color-brown)" />
          <blockquote className="mt-9 max-w-[17ch] font-display text-[clamp(2.4rem,6.4vw,5.9rem)] leading-[1] font-bold tracking-[-.03em] text-brown">“{quote.quote}”</blockquote>
          <figcaption className="mt-10 flex flex-wrap items-center gap-x-6">{quote.score && <span className="font-semibold">{quote.score.toFixed(1)} out of 5, {quote.who}</span>}<a href={site.upwork} target="_blank" rel="noopener noreferrer" className="link decoration-ink!">Check it on Upwork</a></figcaption>
        </figure>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h1">How I like to work</h2>
          <ul className="mt-12 border-b border-line lg:mt-16">
            {beliefs.map((b) => <li key={b.title} className="grid gap-x-16 gap-y-3 border-t border-line py-9 lg:grid-cols-[1.25fr_1fr] lg:items-baseline lg:py-12"><h3 className="font-display text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.06] font-semibold tracking-[-.02em] text-brown">{b.title}</h3><p className="lead max-w-[30rem] text-soft">{b.text}</p></li>)}
          </ul>
        </div>
      </section>
      <FinalCta title="Let's talk about your store" text="Tell me what you sell, what is working and what is not. I will take it from there." />
    </>
  );
}
