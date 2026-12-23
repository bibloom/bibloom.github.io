import { Link } from "react-router-dom";
import { Faq, FinalCta, ProjectCard, Split } from "../components/Blocks";
import { CalendarMock, CatalogueMock, EditorMock, EmailMock, FlowMock, SearchMock, SpeedMock } from "../components/mocks/Panels";
import { Shot, SocialWall } from "../components/Work";
import { projectBySlug } from "../data/portfolio";
import { enquiryServiceFor, serviceByPath, type Block, type Service } from "../data/services";
import type { ReactNode } from "react";

/** One colour per page, used only for the block beside the headline. */
const tones = { brown: "bg-brown", orange: "bg-orange", amber: "bg-amber", light: "bg-[#ffe1c4]" };
/** A desktop screenshot or illustration that runs off the right edge of the block. */
const Wide = ({ children }: { children: ReactNode }) => <div className="absolute top-1/2 left-[14%] w-[118%] -translate-y-1/2 overflow-hidden rounded-xl">{children}</div>;
const Fit = ({ children }: { children: ReactNode }) => <div className="absolute top-1/2 left-1/2 w-[84%] -translate-1/2 overflow-hidden rounded-xl">{children}</div>;

const Page = ({ n, alt }: { n: string; alt: string }) => <Shot n={n} alt={alt} />;

/** The hero shows the service; the second picture shows a related page from a live store. */
const visuals: Record<Service["visual"], [ReactNode, ReactNode, string]> = {
  storefront: [<Wide><Shot n="preserve-home" alt="Preserve Beauty homepage" eager /></Wide>, <Page n="preserve-product" alt="Preserve Beauty product page" />, "A product page from Preserve Beauty."],
  redesign: [<Wide><Shot n="belle-home" alt="Belle Distinguée homepage" eager /></Wide>, <Page n="belle-product" alt="Belle Distinguée product page" />, "A product page from Belle Distinguée."],
  editor: [<Fit><EditorMock /></Fit>, null, ""],
  speed: [<Fit><SpeedMock /></Fit>, null, ""],
  catalogue: [<Fit><CatalogueMock /></Fit>, <Page n="tmy-collection" alt="Beauty By Tmy category page with colour filters" />, "Search, colour filters and sorting on Beauty By Tmy, a store built by our founder."],
  search: [<Fit><SearchMock /></Fit>, null, ""],
  flow: [<Fit><FlowMock /></Fit>, <EmailMock />, "Example emails that a workflow like this could send."],
  calendar: [<Fit><CalendarMock /></Fit>, null, ""],
  banners: [<Wide><Shot n="preserve-home" alt="Preserve Beauty homepage banner" eager /></Wide>, <Page n="tmy-home" alt="Beauty By Tmy homepage" />, "The opening banner on Beauty By Tmy, another store built by our founder."],
  social: [<SocialWall count={2} className="absolute top-[14%] left-1/2 w-[72%] -translate-x-1/2" />, null, ""],
  email: [<Fit><EmailMock /></Fit>, <FlowMock />, "An example cart reminder workflow, from trigger to follow-up."],
};

function Included({ b, layout }: { b: Block; layout: Service["layout"] }) {
  if (layout === "columns") {
    return (
      <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
        {b.groups.map((g, i) => {
          const n = b.groups.length;
          const span = n === 3 ? "lg:col-span-2" : n === 2 ? "lg:col-span-3" : "lg:col-span-3";
          return (
            <div key={g.title} className={`${span} ${n % 2 && i === n - 1 ? "md:col-span-2" : ""} border-t border-line pt-6`}>
              <h3 className="h3">{g.title}</h3><p className="mt-1 text-soft">{g.note}</p>
              <ul className="mt-5 grid gap-2.5">{g.items.map((x) => <li key={x} className="leading-snug">{x}</li>)}</ul>
            </div>
          );
        })}
      </div>
    );
  }
  if (layout === "stack") {
    return (
      <div className="mt-12 columns-1 gap-x-12 md:columns-2 lg:columns-3">
        {b.groups.map((g) => (
          <div key={g.title} className="mb-10 break-inside-avoid"><h3 className="h3">{g.title}</h3><p className="mt-1 text-soft">{g.note}</p><ul className="mt-4">{g.items.map((x) => <li key={x} className="py-1.5 leading-snug">{x}</li>)}</ul></div>
        ))}
      </div>
    );
  }
  return (
    <div className="mt-12 border-b border-line">
      {b.groups.map((g) => (
        <div key={g.title} className="grid gap-x-12 gap-y-5 border-t border-line py-8 lg:grid-cols-[.8fr_1.7fr]">
          <div><h3 className="font-display text-[1.45rem] leading-[1.15] font-semibold">{g.title}</h3><p className="mt-2 max-w-[34ch] text-soft">{g.note}</p></div>
          <ul className="grid content-start gap-x-10 gap-y-3 sm:grid-cols-2">{g.items.map((x) => <li key={x} className="leading-snug">{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export default function ServicePage({ path }: { path: string }) {
  const s = serviceByPath(path)!, [hero, second, caption] = visuals[s.visual];
  const cases = s.caseStudies.map(projectBySlug).filter((p) => p !== undefined);
  const two = s.blocks.length > 1;

  const included = s.blocks.map((b, i) => (
    <section key={b.id} id={b.id} className={`band ${i % 2 ? "" : "bg-paper"}`}>
      <div className="wrap"><div className="max-w-3xl"><h2 className="h2">{b.title}</h2><p className="lead mt-5 text-soft">{b.intro}</p>{b.id === "automation" && <Link to="/email-marketing" className="link">Go to Email Marketing</Link>}{b.id === "email" && <Link to="/integrations-automation#automation" className="link">Go to Automation setup</Link>}</div>
        <Included b={b} layout={i % 2 ? "ledger" : s.layout} /></div>
    </section>
  ));
  const problems = (
    <section key="problems" className="band">
      <div className="wrap">
                  <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[.75fr_1.25fr]"><h2 className="h2 lg:sticky lg:top-32 lg:self-start">{s.problemsTitle}</h2><ul>{s.problems.map((p) => <li key={p.title} className="border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0"><h3 className="font-display text-[1.45rem] leading-[1.15] font-semibold">{p.title}</h3><p className="mt-2 max-w-[56ch] text-soft">{p.text}</p></li>)}</ul></div>
      </div>
    </section>
  );
  const benefits = (
    <section key="benefits" className={`band ${two ? "bg-paper" : ""}`}>
      <div className="wrap">
        <h2 className="h2 max-w-3xl">{s.benefitsTitle}</h2>
        <ul className={`mt-11 grid gap-x-10 gap-y-9 ${s.benefits.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>{s.benefits.map((b) => <li key={b.title}><h3 className="h3">{b.title}</h3><p className="mt-2 text-soft">{b.text}</p></li>)}</ul>
        {second && <figure className="mt-16"><div className="leaf-flip ring-1 ring-line" style={{ ["--leaf" as string]: "2.5rem" }}>{second}</div><figcaption className="mt-4 text-soft">{caption}</figcaption></figure>}
      </div>
    </section>
  );
  const process = (
    <section key="process" className={"band"}>
      <div className="wrap"><h2 className="h2 max-w-3xl">{s.processTitle}</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">{s.process.map((p, i) => <li key={p.title} className="border-t border-line pt-5"><h3 className="h3">{i + 1}. {p.title}</h3><p className="mt-2 text-soft">{p.text}</p></li>)}</ol>
        <Link to="/process" className="link mt-10 decoration-current!">See how whole projects run</Link>
      </div>
    </section>
  );

  return (
    <>
      <Split className={`h-[22rem] sm:h-[30rem] lg:h-auto ${tones[s.tone]}`} panel={hero}>
        <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-2 text-soft"><li><Link to="/services" className="inline-flex min-h-11 items-center underline underline-offset-4">Services</Link></li><li aria-hidden="true" className="self-center">/</li><li aria-current="page" className="self-center">{s.name}</li></ol></nav>
        <h1 className="h1 mt-4 text-[clamp(2.3rem,4.2vw,3.6rem)]!">{s.headline}</h1><p className="lead mt-6 max-w-[34rem] text-soft">{s.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><Link to="/contact" state={{ service: enquiryServiceFor[s.path] }} className="btn btn-orange">{s.cta.button}</Link><Link to={`${s.path}#${s.blocks[0].id}`} className="link">See what's included</Link></div>
        <p className="mt-10 max-w-[34rem] text-[.95rem] text-soft">{s.visualCaption}</p>
      </Split>

      {s.path === "/shopify-technical-support" ? [problems, included, process, benefits] : [problems, included, benefits, process]}

      {s.note && <section className="bg-paper"><div className="wrap grid gap-x-16 gap-y-4 py-14 lg:grid-cols-[.75fr_1.25fr]"><h2 className="font-display text-[1.85rem] leading-[1.08] font-bold">{s.note.title}</h2><p className="lead max-w-[60ch]">{s.note.text}</p></div></section>}

      {cases.length > 0 && <section className="band"><div className="wrap"><h2 className="h2">{s.path === "/social-media-marketing" ? "Accounts we have worked on" : "Work by our founder"}</h2>
        <div className={`mt-11 grid gap-x-8 gap-y-12 ${cases.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>{cases.map((p) => <ProjectCard key={p.slug} p={p} />)}</div></div></section>}

      <section className="band border-t border-line"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
        <div><h2 className="h2">Before you ask</h2><h3 className="mt-10 font-semibold">Often combined with</h3><ul>{s.related.map((r) => <li key={r}><Link to={r} className="link">{serviceByPath(r)!.name}</Link></li>)}</ul></div>
        <Faq items={s.faqs} /></div></section>
      <FinalCta title={s.cta.title} text={s.cta.text} button={s.cta.button} service={enquiryServiceFor[s.path]} />
    </>
  );
}
