import { Link, useParams } from "react-router-dom";
import { DemoTag, FinalCta } from "../components/Blocks";
import { MockByKey } from "../components/mocks/registry";
import { Leaf } from "../components/Shapes";
import { projectBySlug, projects } from "../data/portfolio";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const p = projectBySlug(useParams().slug);
  if (!p) return <NotFound />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const facts: [string, string][] = [["Industry", p.industry], ["Project type", p.projectType], ["Category", p.categories.join(", ")]];
  const shots = p.screenshots?.map((s) => ({ ...s, node: <img src={s.src} alt={s.alt} loading="lazy" className="w-full" /> })) ?? p.mock?.gallery.map((g) => ({ caption: g.caption, wide: g.wide, node: <MockByKey k={g.key} /> })) ?? [];
  return (
    <>
      <article>
        <header className="on-dark bg-brown pb-40 text-white md:pb-56"><div className="wrap pt-8">
          <nav aria-label="Breadcrumb"><Link to="/portfolio" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">Portfolio</Link></nav>
          <div className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-[1.4fr_1fr]">
            <div>{p.demo && <DemoTag className="mb-5" />}<h1 className="h1">{p.title}</h1><p className="lead mt-5 max-w-[36rem] text-blush">{p.summary}</p></div>
            <dl className="self-end">{facts.map(([k, v]) => <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-white/25 py-3"><dt className="text-blush">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-white/25 py-3"><dt className="text-blush">Services</dt><dd>{p.services.map((s) => <Link key={s.to} to={s.to} className="mr-4 inline-block py-0.5 font-semibold underline underline-offset-4">{s.label}</Link>)}</dd></div></dl>
          </div></div></header>
        {shots[0] && <div className="wrap -mt-28 md:-mt-44"><figure><div className="leaf bg-white shadow-[0_30px_60px_-25px_rgb(27_10_4/.55)]" style={{ ["--leaf" as string]: "clamp(2rem,6vw,5rem)" }}>{shots[0].node}</div><figcaption className="mt-3 text-soft">{shots[0].caption}</figcaption></figure></div>}
        <section className="band"><div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.2fr_1fr]">
          <div><h2 className="h2">Overview</h2>{p.overview.map((x) => <p key={x} className="lead mt-5 max-w-[60ch]">{x}</p>)}</div>
          <div className="grid content-start gap-10">
            {p.requirements && <div><h2 className="h3">{p.demo ? "The sample brief" : "What the client asked for"}</h2><ul className="mt-3">{p.requirements.map((x) => <li key={x} className="border-t border-[#d9bba7] py-3">{x}</li>)}</ul></div>}
            <div><h2 className="h3">{p.demo ? "What the concept covers" : "Work completed"}</h2><ul className="mt-3">{p.work.map((x) => <li key={x} className="grid grid-cols-[1.25rem_1fr] gap-3 border-t border-[#d9bba7] py-3"><Leaf className="mt-1.5 h-4 w-4 text-orange" />{x}</li>)}</ul></div>
          </div></div></section>
        <section className="band bg-paper"><div className="wrap"><h2 className="h2 max-w-2xl">Design and technical considerations</h2><ul className="mt-11 grid gap-x-10 gap-y-9 md:grid-cols-3">{p.considerations.map((c) => <li key={c.title} className="border-t-[3px] border-orange pt-5"><h3 className="h3">{c.title}</h3><p className="mt-2">{c.text}</p></li>)}</ul></div></section>
        {shots.length > 1 && <section className="band"><div className="wrap"><h2 className="h2">{p.demo ? "More views" : "Screenshots"}</h2><div className={`mt-11 grid items-start gap-8 ${shots.length > 2 ? "lg:grid-cols-[1.45fr_1fr]" : "max-w-4xl"}`}>{shots.slice(1).map((s, i) => <figure key={s.caption}><div className={`${i % 2 ? "leaf-flip" : "leaf"} ring-1 ring-line`} style={{ ["--leaf" as string]: "3rem" }}>{s.node}</div><figcaption className="mt-3 text-soft">{s.caption}</figcaption></figure>)}</div></div></section>}
        <section className="bg-[#ffe1c4]"><div className="wrap grid gap-x-16 gap-y-4 py-14 lg:grid-cols-[.75fr_1.25fr]"><h2 className="font-display text-[1.85rem] leading-[1.08] font-bold">{p.outcome ? "Outcome" : "About results"}</h2><p className="lead max-w-[60ch]">{p.outcome ?? (p.demo ? "This brand does not exist, so there are no results to report. Outcomes will appear only on real projects, once the client has confirmed them." : "Results will be added once the client has confirmed them.")}</p></div></section>
      </article>
      <nav aria-label="Next project" className="border-b border-line"><Link to={`/portfolio/${next.slug}`} className="group wrap flex flex-wrap items-baseline justify-between gap-4 py-12"><span className="text-soft">Next project</span><span className="h2 decoration-orange decoration-4 underline-offset-8 group-hover:underline">{next.title}</span></Link></nav>
      <FinalCta title="Have a similar project in mind?" text="Tell us about your store and what you would like to change." secondary="whatsapp" />
    </>
  );
}
