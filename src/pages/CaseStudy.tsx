import { ExternalLink } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FinalCta } from "../components/Blocks";
import { Phone } from "../components/mocks/Storefront";
import { Leaf } from "../components/Shapes";
import { Shot, SocialWall } from "../components/Work";
import { projectBySlug, projects } from "../data/portfolio";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const p = projectBySlug(useParams().slug);
  if (!p) return <NotFound />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const facts: [string, string][] = [["Industry", p.industry], ["Project type", p.projectType]];
  const [first, ...rest] = p.shots;
  return (
    <>
      <article>
        <header className="on-dark bg-brown pb-40 text-white md:pb-56"><div className="wrap pt-8">
          <nav aria-label="Breadcrumb"><Link to="/portfolio" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">Portfolio</Link></nav>
          <div className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-[1.4fr_1fr]">
            <div><h1 className="h1">{p.title}</h1><p className="lead mt-5 max-w-[36rem] text-blush">{p.summary}</p>
              {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-8">Visit the live store <ExternalLink size={19} aria-hidden="true" /></a>}</div>
            <dl className="self-end">{facts.map(([k, v]) => <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-white/25 py-3"><dt className="text-blush">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-white/25 py-3"><dt className="text-blush">Related services</dt><dd>{p.services.map((s) => <Link key={s.to} to={s.to} className="mr-4 inline-block py-0.5 font-semibold underline underline-offset-4">{s.label}</Link>)}</dd></div></dl>
          </div></div></header>
        <div className="wrap -mt-28 md:-mt-44">
          {first ? <figure><div className="leaf bg-white shadow-[0_30px_60px_-25px_rgb(27_10_4/.55)]" style={{ ["--leaf" as string]: "clamp(2rem,6vw,5rem)" }}><Shot n={first.n} alt={first.alt} eager /></div><figcaption className="mt-3 text-soft">{first.caption}</figcaption></figure>
            : <div className="leaf bg-amber px-[7%] pt-[6%] pb-[7%]" style={{ ["--leaf" as string]: "clamp(2rem,6vw,5rem)" }}><SocialWall /></div>}
        </div>
        <section className="band"><div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.2fr_1fr]">
          <div><h2 className="h2">Overview</h2>{p.overview.map((x) => <p key={x} className="lead mt-5 max-w-[60ch]">{x}</p>)}</div>
          <div><h2 className="h3">{p.url ? "What you'll find in the store" : "The accounts"}</h2><ul className="mt-3">{p.features.map((x) => <li key={x} className="grid grid-cols-[1.25rem_1fr] gap-3 border-t border-[#d9bba7] py-3"><Leaf className="mt-1.5 h-4 w-4 text-orange" />{x}</li>)}</ul></div>
        </div></section>
        <section className="band bg-paper"><div className="wrap"><h2 className="h2 max-w-2xl">{p.url ? "What makes it work" : "What to look for"}</h2><ul className="mt-11 grid gap-x-10 gap-y-9 md:grid-cols-3">{p.considerations.map((c) => <li key={c.title} className="border-t-[3px] border-orange pt-5"><h3 className="h3">{c.title}</h3><p className="mt-2">{c.text}</p></li>)}</ul></div></section>
        {rest.length > 0 && <section className="band"><div className="wrap"><h2 className="h2">More from the store</h2><div className="mt-11 grid items-start gap-x-12 gap-y-10 md:grid-cols-[2.6fr_1fr]">{rest.map((s) => <figure key={s.n}><div className="leaf ring-1 ring-line" style={{ ["--leaf" as string]: "3rem" }}><Shot n={s.n} alt={s.alt} /></div><figcaption className="mt-3 text-soft">{s.caption}</figcaption></figure>)}{p.phone && <figure className="mx-auto w-full max-w-[17rem]"><Phone><Shot n={p.phone} alt={`${p.title} on a phone`} /></Phone><figcaption className="mt-6 text-center text-soft">On a phone</figcaption></figure>}</div></div></section>}
        {p.outcome && <section className="bg-[#ffe1c4]"><div className="wrap grid gap-x-16 gap-y-4 py-14 lg:grid-cols-[.75fr_1.25fr]"><h2 className="h2">Outcome</h2><p className="lead max-w-[60ch]">{p.outcome}</p></div></section>}
      </article>
      <nav aria-label="Next project" className="border-y border-line"><Link to={`/portfolio/${next.slug}`} className="group wrap flex flex-wrap items-baseline justify-between gap-4 py-12"><span className="text-soft">Next project</span><span className="h2 decoration-orange decoration-4 underline-offset-8 group-hover:underline">{next.title}</span></Link></nav>
      <FinalCta title={p.url ? "Want a store like this?" : "Want your pages to look like this?"} text={p.url ? "Tell us about your products and what you would like to change. We'll recommend the next step." : "Tell us about your brand and send your social links. We'll recommend the next step."} button="Get My Store Blooming" secondary="whatsapp" />
    </>
  );
}
