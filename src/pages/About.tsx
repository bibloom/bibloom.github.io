import { Link } from "react-router-dom";
import { FinalCta, Portrait, ProjectCard } from "../components/Blocks";
import { FiveStars, Sprig } from "../components/Shapes";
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
const picks = ["belle-distinguee", "bookishly", "studio-raton"].map((s) => projectBySlug(s)!);
const quote = reviews.find((r) => r.quote.includes(site.founderName.split(" ")[0])) ?? reviews[0];

export default function About() {
  return (
    <>
      <section className="on-dark overflow-hidden bg-brown text-white">
        <div className="wrap grid items-center gap-x-24 gap-y-14 pt-14 pb-16 lg:grid-cols-[1.15fr_.85fr] lg:pt-20 lg:pb-20">
          <div className="relative z-[1]">
            <h1 className="h1">A store owner's second pair of hands</h1>
            <p className="lead mt-7 max-w-[31rem] text-blush">I build, fix and look after online stores for people who take theirs seriously.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"><Link to="/contact" className="btn btn-orange">Start a Project</Link><Link to="/portfolio" className="link">See my work</Link></div>
          </div>
          <Portrait eager className="w-full max-w-[29rem] lg:justify-self-end" />
        </div>
        <div className="wrap relative z-[1] pb-14 lg:pb-16">
          <ul className="grid gap-x-12 gap-y-6 border-t border-white/20 pt-9 sm:grid-cols-3">
            {facts.map(([n, t]) => <li key={t} className="flex items-baseline gap-4"><strong className="font-display text-[2.6rem] leading-none font-semibold">{n}</strong><span className="leading-snug text-blush">{t}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="band"><div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <Sprig className="w-16" />
          <p className="mt-6 max-w-[22ch] font-display text-[clamp(1.9rem,3.7vw,3.1rem)] leading-[1.12] font-semibold tracking-[-.018em] text-brown">An online store is never only a website. It is stock, customers, deadlines and money.</p>
        </div>
        <div className="lead grid content-end gap-6 text-soft">
          <p>Store owners often end up with one person for the design, another for the code and nobody for the emails. Each does their part, and you carry the messages between them.</p>
          <p>I bring that work together. Describe the problem the way you see it. Finding what is behind it, and explaining it clearly, is my job.</p>
        </div>
      </div></section>

      <section className="pb-[clamp(4.5rem,10vw,9rem)]"><div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><h2 className="h2">A few of my projects</h2><Link to="/portfolio" className="link">View the portfolio</Link></div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">{picks.map((p) => <ProjectCard key={p.slug} p={p} brief />)}</div>
      </div></section>

      <section className="band bg-paper"><div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
        <h2 className="h2">How I like to work</h2>
        <ul className="grid gap-x-14 gap-y-12 sm:grid-cols-2">{beliefs.map((b) => <li key={b.title} className="border-t-2 border-orange pt-6"><h3 className="font-display text-[1.6rem] leading-tight font-semibold text-brown">{b.title}</h3><p className="mt-3 text-soft">{b.text}</p></li>)}</ul>
      </div></section>

      <section className="band" aria-label="Client review"><figure className="wrap flex flex-col items-center text-center">
        <FiveStars className="h-6" color="var(--color-orange)" />
        <blockquote className="mt-7 max-w-[24ch] font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.14] font-semibold tracking-[-.015em] text-balance text-brown">“{quote.quote}”</blockquote>
        <figcaption className="mt-6 text-soft">{quote.score && `${quote.score.toFixed(1)} out of 5, `}<a href={site.upwork} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">{quote.who}</a></figcaption>
      </figure></section>
      <FinalCta title="Let's talk about your store" text="Tell me what you sell, what is working and what is not. I will take it from there." />
    </>
  );
}
