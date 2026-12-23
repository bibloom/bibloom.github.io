import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { FinalCta, Split } from "../components/Blocks";
import { site } from "../data/site";

const beliefs = [
  { title: "Small things count", text: "Customers may not name the button that is hard to tap, but they feel it. We fix it." },
  { title: "Business first", text: "The right answer depends on your stock, margins and time. Sometimes it is to leave something alone." },
  { title: "No chasing", text: "You always know what is happening, in plain English." },
  { title: "Tested before handover", text: "Work is checked on desktop and mobile, and known limits are written down." },
];
export default function About() {
  return (
    <>
      <Split tall className="h-[27rem] bg-amber sm:h-[36rem] lg:h-auto" panel={
        <img src={founder} alt={`${site.founderName}, smiling, in a brown suit and matching headwrap`} width={900} height={1200} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[50%_10%]" />
      }>
        <h1 className="h1">A store owner's second pair of hands</h1>
        <p className="lead mt-6 max-w-[31rem] text-soft">I'm {site.founderName}, founder of Bibloom. I build, fix and look after online stores for people who take theirs seriously.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><Link to="/contact" className="btn btn-orange">Start a Project</Link><Link to="/portfolio" className="link">See my work</Link></div>
      </Split>

      <section className="band"><div className="wrap">
        <p className="max-w-[30ch] font-display text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.16] font-semibold tracking-[-.015em] text-brown">An online store is never only a website. It is stock, customers, deadlines and money.</p>
        <div className="mt-10 grid max-w-5xl gap-x-16 gap-y-5 text-soft md:grid-cols-2">
          <p>Store owners often end up with one person for the design, another for the code and nobody for the emails. Each does their part, and you carry the messages between them.</p>
          <p>Bibloom brings that work together. Describe the problem the way you see it. Finding what is behind it, and explaining it clearly, is our job.</p>
        </div>
      </div></section>

      <section className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
        <h2 className="h2">How we like to work</h2>
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">{beliefs.map((b) => <li key={b.title}><h3 className="h3">{b.title}</h3><p className="mt-2 text-soft">{b.text}</p></li>)}</ul>
      </div></section>
      <FinalCta title="Let's talk about your store" text="Tell us what you sell, what is working and what is not. We will take it from there." />
    </>
  );
}
