import { useState } from "react";
import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import { FinalCta } from "../components/Blocks";
import { WhatsApp } from "../components/Icon";
import { Bloom, FiveStars } from "../components/Shapes";
import { record, reviews, type Review } from "../data/reviews";
import { site, whatsappLink } from "../data/site";

const sources = ["All", "Fiverr", "Upwork"] as const;
/** The more detailed Fiverr reviews come first. */
const ordered = [...reviews].sort((a, b) => Number(b.source === "Fiverr") - Number(a.source === "Fiverr"));

function Card({ r }: { r: Review }) {
  const long = r.quote.length > 180;
  return (
    <article className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-12">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span className="flex items-center gap-3"><FiveStars className="h-5" color="var(--color-orange)" /><strong className="font-semibold">{r.score?.toFixed(1)}<span className="sr-only"> out of 5</span></strong></span>
        <span className="text-soft">{r.date}</span>
      </div>
      <blockquote className={`mt-5 font-display font-medium text-brown ${long ? "text-[1.3rem] leading-[1.42]" : "text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.25] font-semibold"}`}>“{r.quote}”</blockquote>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1"><strong className="font-semibold">{r.job ?? "Upwork project"}</strong><span className="text-soft">{r.who.startsWith(r.source) ? r.who : `${r.who}, ${r.source}`}</span>{r.days && <span className="text-soft">Finished in {r.days} days</span>}</p>
      {r.renamed && <p className="mt-2 text-[.95rem] text-soft">This client knows me by my Fiverr name, shown here as Abibat.</p>}
      {r.original && (
        <details className="mt-2"><summary className="link text-[.98rem]">Translated from {r.original.name}. Read the original</summary><p lang={r.original.lang} className="mt-2 max-w-[62ch] text-soft">“{r.original.text}”</p></details>
      )}
    </article>
  );
}

export default function Reviews() {
  const [src, setSrc] = useState<(typeof sources)[number]>("All");
  const list = ordered.filter((r) => src === "All" || r.source === src);
  return (
    <>
      <section className="wrap grid gap-x-20 gap-y-14 pt-10 pb-[clamp(4.5rem,10vw,9rem)] lg:grid-cols-[21.5rem_1fr] lg:pt-16">
        <aside aria-label={site.founderName} className="on-dark leaf relative self-start bg-brown text-white lg:sticky lg:top-[6.25rem]" style={{ ["--leaf" as string]: "4.5rem" }}>
          <Bloom still colors={["var(--color-chestnut)", "#611700"]} className="absolute -top-28 -right-32 w-[27rem] max-w-none" />
          <div className="relative p-8 lg:px-9 lg:py-7">
            <div className="flex items-center gap-5">
              <img src={founder} alt="" width={900} height={1200} className="leaf h-24 w-20 shrink-0 object-cover object-[50%_12%]" style={{ ["--leaf" as string]: "1.5rem" }} />
              <p><strong className="block font-display text-[1.45rem] leading-tight font-semibold">{site.founderName}</strong><span className="text-blush">Founder of Bibloom</span></p>
            </div>
            <dl className="mt-6 lg:mt-5">
              {record.map(([n, t]) => <div key={t} className="flex flex-col-reverse border-t border-white/20 py-3.5"><dt className="leading-snug text-blush">{t}</dt><dd className="font-display text-[2.1rem] leading-[1.1] font-semibold text-amber">{n}</dd></div>)}
            </dl>
            <Link to="/contact" className="btn btn-orange mt-2 w-full">Start a Project</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link mt-2"><WhatsApp /> Message on WhatsApp</a>
          </div>
        </aside>

        <div>
          <h1 className="h1 max-w-[12ch]">What clients say about my work</h1>
          <div className="mt-9 mb-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b-2 border-orange pb-5">
            <div role="group" aria-label="Show reviews from" className="flex gap-2">
              {sources.map((s) => <button key={s} type="button" aria-pressed={src === s} onClick={() => setSrc(s)} className={`min-h-11 rounded-[0_.8rem_0_.8rem] px-5 font-semibold transition-colors ${src === s ? "bg-brown text-white" : "bg-paper hover:bg-[#ffe9d2]"}`}>{s}</button>)}
            </div>
            <a href={site.upwork} target="_blank" rel="noopener noreferrer" className="link">See my Upwork profile</a>
          </div>
          <p role="status" className="sr-only">{list.length} reviews shown</p>
          <div>{list.map((r) => <Card key={r.quote} r={r} />)}</div>
        </div>
      </section>
      <FinalCta title="Your store could be next" text="Tell me what you need. I read every message myself." />
    </>
  );
}
