import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { Faq, FinalCta, Intro, ProjectCard } from "../components/Blocks";
import { Icon, WhatsApp } from "../components/Icon";
import { shop } from "../components/mocks/brands";
import { EditorMock, EmailMock } from "../components/mocks/Panels";
import { Leaf, Leaves, Swoop } from "../components/Shapes";
import { SocialWall, StorePair, work } from "../components/Work";
import { faqs, industries, processSteps, values, worries } from "../data/content";
import { projects } from "../data/portfolio";
import { completedJobs, reviews } from "../data/reviews";
import { offers } from "../data/services";
import { site, whatsappLink } from "../data/site";

const LearnMore = ({ to, name, className = "" }: { to: string; name: string; className?: string }) => (
  <Link to={to} className={`link ${className}`}>Learn More<span className="sr-only"> about {name}</span></Link>
);
function Row({ k }: { k: string }) {
  const o = offers[k];
  return (
    <li className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-t border-[#e3c7b4] py-6">
      <Icon name={o.icon} className="mt-0.5 h-8 w-8 text-orange" />
      <div><h3 className="h3">{o.title}</h3><p className="mt-2 max-w-[46ch]">{o.text}</p><LearnMore to={o.to} name={o.title} className="mt-1" /></div>
    </li>
  );
}

/** Counted from real records: Upwork job history, the service list and the process. */
const facts: [number, string][] = [
  [completedJobs, "jobs completed by our founder on Upwork"],
  [Object.keys(offers).length, "services, from store design to email marketing"],
  [processSteps.length, "clear stages, with scope and price agreed before work starts"],
];
function Trust() {
  return (
    <section aria-label="Track record and client reviews" className="border-b border-line">
      <div className="wrap">
        <ul className="grid gap-x-12 gap-y-6 py-9 md:grid-cols-3">
          {facts.map(([n, t]) => <li key={t} className="grid grid-cols-[4.6rem_1fr] items-center gap-4 md:grid-cols-[auto_1fr]"><strong className="font-display text-[clamp(2.6rem,4.4vw,3.5rem)] leading-none font-extrabold">{n}</strong><span className="max-w-[25ch] leading-snug">{t}</span></li>)}
        </ul>
        {reviews.length > 0 && (
          <div className="border-t border-line pt-12 pb-16">
            <h2 className="h2">What clients say</h2>
            <p className="mt-3 text-soft">Excerpts from reviews of our founder's freelance work. <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Check them on Upwork</a>.</p>
            <ul className="mt-8 grid gap-6 lg:grid-cols-3">
              {reviews.map((r, i) => (
                <li key={r.quote} className={`${i % 2 ? "leaf-flip bg-[#ffe1c4]" : "leaf bg-paper"} p-8`} style={{ ["--leaf" as string]: "2.5rem" }}>
                  <figure className="flex h-full flex-col">
                    {r.score && <p className="flex items-center gap-1 font-semibold"><Star aria-hidden="true" size={20} className="fill-orange text-orange" /> {r.score.toFixed(1)}<span className="sr-only"> out of 5</span></p>}
                    <blockquote className="mt-3 font-display text-[1.3rem] leading-snug font-semibold">“{r.quote}”</blockquote>
                    <figcaption className="mt-auto pt-5 text-soft"><span className="font-semibold text-ink">{r.job}</span><br />{r.link ? <a href={r.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{r.who}</a> : r.who}, {r.date}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const o = offers;
  return (
    <>
      {/* Hero */}
      <section className="on-dark relative isolate overflow-hidden bg-brown text-white">
        <Swoop className="-z-10 right-0 bottom-0 h-[39%] w-[135%] sm:h-[46%] max-w-none lg:h-[92%] lg:w-[57%]" />
        <div className="wrap grid items-center gap-x-8 gap-y-12 pt-8 pb-14 lg:min-h-[min(46rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-12">
          <div className="relative">
            <p className="font-display text-[1.06rem] font-semibold text-blush lg:text-xl">Shopify Design, Support &amp; Marketing</p>
            <h1 className="hero-title mt-3 font-display font-extrabold lg:mt-4">Your Store Should Be Selling. <span className="block whitespace-nowrap">Let's Make It <span className="text-amber">Bloom</span>.</span></h1>
            <p className="lead mt-4 max-w-[34rem] text-blush lg:mt-6">We design, fix and market Shopify stores. Get a store shoppers trust and find easy to buy from, plus the social media and email marketing to keep them coming back.</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
              <Link to="/contact" className="btn btn-orange">Get My Store Blooming</Link>
              <Link to="/services" className="btn btn-line">See What We Do</Link>
            </div>
            <p className="mt-5 max-w-[30rem]">New store, redesign or urgent fix? Tell us what you need and we'll recommend the next step.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[44rem] lg:mr-[-3%] lg:max-w-none">
            <Leaves className="absolute -top-[17%] left-[48%] w-[25%]" />
            <div className="relative"><StorePair id="belle" name="Belle Distinguée" eager drift /></div>
            <p className="mt-4 text-[.95rem]"><Link to="/portfolio/belle-distinguee" className="inline-block rounded bg-brown px-2.5 py-1.5 text-white underline decoration-amber decoration-2 underline-offset-4">Belle Distinguée, a store by our founder</Link></p>
          </div>
        </div>
      </section>

      <Trust />

      {/* Positioning */}
      <section className="band">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[.85fr_1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h2">Build it well. Fix what breaks. Keep it growing.</h2>
            <p className="lead mt-5 max-w-[36rem]">Most store owners need more than a designer. They need someone who can shape the storefront, sort out the code and help bring customers back. Bibloom covers all of it, so you are not explaining your store to five different people.</p>
            <div className="leaf mt-10 hidden lg:block"><img src={work("preserve-home")} alt="Homepage of Preserve Beauty, a store built by our founder" loading="lazy" className="w-full" /></div>
          </div>
          <ul>
            {values.map((v) => (
              <li key={v.title} className="rise border-t-2 border-ink first:border-t-0 lg:first:border-t-2">
                <Link to={v.to} className="group grid grid-cols-[1.6rem_1fr] gap-x-4 py-7"><Leaf className="mt-1.5 h-6 w-6 text-orange transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125" /><div><h3 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.08] font-bold decoration-orange decoration-[3px] underline-offset-[6px] group-hover:underline">{v.title}</h3><p className="mt-2 max-w-[48ch] text-soft">{v.text}</p></div></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="band bg-paper">
        <div className="wrap">
          <Intro title="Everything an online store needs, in one place">Choose one service or combine several. Each has its own page with the full list of what is included.</Intro>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <article className="on-dark leaf grid bg-brown text-white lg:col-span-12 lg:grid-cols-[1fr_1.35fr]">
              <div className="flex flex-col items-start p-8 md:p-12"><Icon name={o.support.icon} className="h-10 w-10 text-amber" /><h3 className="mt-5 font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05] font-bold">Shopify {o.support.title}</h3><p className="lead mt-4 text-blush">{o.support.text}</p><p className="mt-3 text-blush">Try it: switch the editor between before and after.</p><LearnMore to={o.support.to} name={o.support.title} className="mt-4" /></div>
              <div className="self-end lg:pt-10"><EditorMock /></div>
            </article>
          </div>

          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">{["development", "redesign", "customisation", "speed", "catalogue", "seo"].map((k) => <Row key={k} k={k} />)}</ul>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="on-orange leaf-flip flex flex-col bg-orange"><div className="p-8 md:p-10"><Icon name={o.social.icon} className="h-10 w-10" /><h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.05] font-bold">{o.social.title}</h3><p className="mt-3 max-w-[44ch]">{o.social.text}</p><LearnMore to={o.social.to} name={o.social.title} className="mt-2 decoration-ink!" /></div><div className="mt-auto max-h-[27rem] overflow-hidden px-8 md:px-10"><SocialWall count={3} /></div></article>
            <article className="on-orange leaf flex flex-col bg-amber"><div className="p-8 md:p-10"><Icon name={o.email.icon} className="h-10 w-10" /><h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.05] font-bold">{o.email.title}</h3><p className="mt-3 max-w-[44ch]">{o.email.text}</p><LearnMore to={o.email.to} name={o.email.title} className="mt-2 decoration-ink!" /></div><div className="mt-auto max-h-[27rem] overflow-hidden"><EmailMock /></div></article>
          </div>

          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">{["integrations", "automation", "management", "creative", "growth"].map((k) => <Row key={k} k={k} />)}
            <li className="flex flex-col items-start justify-center border-t border-[#e3c7b4] py-6"><p className="h3 max-w-[22ch]">Know the problem, but not the service?</p><Link to="/services#problems" className="btn btn-brown mt-5">Start from the problem</Link></li>
          </ul>
        </div>
      </section>

      {/* Why: each reason answers a worry store owners have before hiring */}
      <section id="why" className="on-dark relative isolate overflow-hidden bg-brown text-white">
        <Swoop className="-z-10 bottom-0 left-0 hidden h-[38%] w-[34%] -scale-x-100 lg:block" />
        <div className="wrap band">
          <div className="max-w-3xl"><h2 className="h2">Why store owners choose Bibloom</h2><p className="lead mt-5 text-blush">Handing over your store is a big decision. Here is how we take the risk out of it.</p></div>
          <div className="mt-12 grid items-start gap-x-14 gap-y-14 lg:grid-cols-[.78fr_1.22fr]">
            <figure className="mx-auto w-full max-w-md lg:max-w-none">
              <div className="leaf bg-amber" style={{ ["--leaf" as string]: "7rem" }}><img src={founder} alt={`${site.founderName}, founder of Bibloom, smiling in a brown suit`} width={900} height={1200} loading="lazy" className="aspect-[4/4.5] w-full object-cover object-top" /></div>
              <figcaption className="leaf-flip mt-5 bg-white p-6 text-ink" style={{ ["--leaf" as string]: "1.75rem" }}>
                <blockquote className="font-display text-[1.25rem] leading-snug font-semibold">“I made the right choice for choosing to work with Abibat.”</blockquote>
                <p className="mt-2 flex items-center gap-1.5 text-soft"><Star aria-hidden="true" size={18} className="fill-orange text-orange" /> 5.0 from an <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Upwork client</a></p>
                <p className="mt-4 border-t border-line pt-4 font-display text-lg leading-tight font-bold">{site.founderName}<span className="block font-sans text-[1rem] font-normal text-soft">Founder of Bibloom</span></p>
              </figcaption>
            </figure>
            <div>
              <ul>
                {worries.map((w) => (
                  <li key={w.worry} className="grid gap-x-8 gap-y-2 border-t border-white/25 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_1.35fr]">
                    <p className="text-[1.08rem] text-blush">“{w.worry}”</p>
                    <div><h3 className="h3 grid grid-cols-[1.4rem_1fr] gap-2.5"><Leaf className="mt-0.5 h-5 w-5 text-amber" />{w.title}</h3><p className="mt-1.5 sm:pl-[2.05rem]">{w.text}</p></div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/25 pt-8">
                <Link to="/contact" className="btn btn-orange">Get My Store Blooming</Link>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line bg-brown"><WhatsApp /> Ask on WhatsApp</a>
              </div>
              <p className="mt-4 max-w-[34rem]">Asking is free. Nothing starts until you have seen the scope and price and said yes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="band bg-paper">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Intro title="Real stores. Open one and look around.">These are live stores and social accounts by our founder. See how they feel on your own phone.</Intro>
            <Link to="/portfolio" className="btn btn-brown">View the portfolio</Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.slug} p={p} leaf={i % 2 ? "leaf-flip" : "leaf"} />)}</div>
        </div>
      </section>

      {/* Process: a stem with a leaf for each step */}
      <section className="on-orange band bg-amber">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6"><Intro title="How we work, from first message to handover" /><Link to="/process" className="link decoration-ink!">See the full process</Link></div>
          <ol className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <li key={s.title} className="relative border-t-[3px] border-ink pt-7">
                <span aria-hidden="true" className="absolute -top-[2.1rem] left-0 text-brown" style={{ width: `${1.4 + i * 0.16}rem` }}><Leaf className="w-full" /></span>
                <h3 className="h3">{i + 1}. {s.title}</h3><p className="mt-2 max-w-[38ch]">{s.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industries */}
      <section className="band">
        <div className="wrap">
          <Intro title="Shops we can support">A ring, a sack of dog food and a sofa are bought in very different ways. The store should reflect that.</Intro>
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {industries.filter((x) => x.img).map((x) => (
              <li key={x.name}><div className="leaf aspect-[4/5]" style={{ ["--leaf" as string]: "2.25rem" }}><img src={x.img!.startsWith("tile") ? work(x.img!) : shop(x.img!)} alt="" loading="lazy" className="h-full w-full object-cover" /></div><h3 className="mt-3 font-display text-[1.12rem] leading-tight font-bold">{x.name}</h3><p className="mt-1 text-[.98rem] leading-snug text-soft">{x.note}</p></li>
            ))}
          </ul>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.filter((x) => !x.img).map((x, i) => (
              <li key={x.name} className={`flex items-start gap-4 p-5 ${["bg-[#ffe1c4]", "bg-orange", "bg-amber", "bg-brown text-white"][i]}`}><Icon name={x.icon} className="mt-0.5 h-8 w-8 shrink-0" /><div><h3 className="font-display text-[1.12rem] leading-tight font-bold">{x.name}</h3><p className="mt-1 text-[.98rem] leading-snug">{x.note}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="band bg-paper">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
          <div className="lg:sticky lg:top-32 lg:self-start"><h2 className="h2">Questions store owners ask first</h2><p className="mt-5">Something else on your mind? <Link to="/contact#direct" className="font-semibold underline decoration-orange decoration-2 underline-offset-4">Ask us directly</Link>.</p></div>
          <Faq items={faqs} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
