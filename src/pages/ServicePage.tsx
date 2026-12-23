import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Faq, FinalCta, ProjectCard } from "../components/Blocks";
import { BannersMock, BeforeAfter, CalendarMock, CatalogueMock, EditorMock, EmailMock, FlowMock, SearchMock, SocialMock, SpeedMock } from "../components/mocks/Panels";
import { Monitor, Phone, PhoneProduct, StoreCollection, StoreHome, StoreProduct } from "../components/mocks/Storefront";
import { Leaf, Swoop } from "../components/Shapes";
import { projectBySlug } from "../data/portfolio";
import { enquiryServiceFor, serviceByPath, type Block, type Service } from "../data/services";
import type { ReactNode } from "react";

const tones = {
  brown: { bg: "bg-brown text-white on-dark", sub: "text-blush", a: "var(--color-orange)", b: "var(--color-amber)", main: "btn-orange" },
  orange: { bg: "bg-orange on-orange", sub: "", a: "var(--color-chestnut)", b: "var(--color-amber)", main: "btn-brown" },
  amber: { bg: "bg-amber on-orange", sub: "", a: "var(--color-orange)", b: "var(--color-brown)", main: "btn-brown" },
  light: { bg: "bg-paper", sub: "text-soft", a: "var(--color-orange)", b: "var(--color-amber)", main: "btn-orange" },
};
const Framed = ({ children }: { children: ReactNode }) => <div className="leaf shadow-[0_30px_60px_-25px_rgb(27_10_4/.6)]" style={{ ["--leaf" as string]: "3rem" }}>{children}</div>;
const Pair = ({ d, p }: { d: ReactNode; p: string }) => <div className="relative pr-[7%]"><Monitor>{d}</Monitor><Phone className="absolute right-0 bottom-[4%] w-[25%]"><PhoneProduct brand={p} /></Phone></div>;

/** The hero shows the service; the closing visual shows a different view of it. */
const visuals: Record<Service["visual"], [ReactNode, ReactNode, string]> = {
  storefront: [<Pair d={<StoreHome brand="fashion" eager />} p="fashion" />, <StoreProduct brand="fashion" />, "A demonstration product page for the same fictional brand."],
  redesign: [<Framed><BeforeAfter /></Framed>, <StoreProduct brand="beauty" />, "A product page from the demonstration redesign."],
  editor: [<Framed><EditorMock /></Framed>, null, ""],
  speed: [<Framed><SpeedMock /></Framed>, <StoreProduct brand="audio" />, "A demonstration product page built with light, custom sections."],
  catalogue: [<Framed><CatalogueMock /></Framed>, <StoreCollection />, "The tidied catalogue in a demonstration collection page."],
  search: [<Framed><SearchMock /></Framed>, <StoreHome brand="wellness" />, "The demonstration store behind the search listing."],
  flow: [<Framed><FlowMock /></Framed>, <EmailMock />, "Demonstration emails that a workflow like this could send."],
  calendar: [<Framed><CalendarMock /></Framed>, <StoreHome brand="home" />, "The demonstration homepage kept current by the schedule above."],
  banners: [<Framed><BannersMock /></Framed>, <StoreHome brand="jewellery" />, "Campaign visuals in place on a demonstration storefront."],
  social: [<Framed><SocialMock /></Framed>, <StoreHome brand="beauty" />, "The demonstration store that the posts lead to."],
  email: [<Framed><EmailMock /></Framed>, <FlowMock />, "A demonstration cart reminder workflow, from trigger to follow-up."],
};

function Included({ b, layout }: { b: Block; layout: Service["layout"] }) {
  if (layout === "columns") {
    return (
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {b.groups.map((g, i) => {
          const n = b.groups.length;
          const span = n === 3 ? "lg:col-span-2" : n === 2 ? "lg:col-span-3" : "lg:col-span-3";
          return (
            <div key={g.title} className={`${span} ${n % 2 && i === n - 1 ? "md:col-span-2" : ""} border-t-[3px] border-orange bg-white p-7`}>
              <h3 className="h3">{g.title}</h3><p className="mt-1 text-soft">{g.note}</p>
              <ul className="mt-5 grid gap-2.5">{g.items.map((x) => <li key={x} className="grid grid-cols-[1.25rem_1fr] gap-3 leading-snug"><Leaf className="mt-1 h-4 w-4 text-orange" />{x}</li>)}</ul>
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
          <div key={g.title} className="mb-10 break-inside-avoid"><h3 className="h3">{g.title}</h3><p className="mt-1 text-soft">{g.note}</p><ul className="mt-4">{g.items.map((x) => <li key={x} className="border-t border-[#e3c7b4] py-2.5 leading-snug font-medium">{x}</li>)}</ul></div>
        ))}
      </div>
    );
  }
  return (
    <div className="mt-12 border-b border-[#d9bba7]">
      {b.groups.map((g) => (
        <div key={g.title} className="grid gap-x-12 gap-y-5 border-t border-[#d9bba7] py-8 lg:grid-cols-[.8fr_1.7fr]">
          <div><h3 className="font-display text-[1.6rem] leading-[1.1] font-bold">{g.title}</h3><p className="mt-2 max-w-[34ch] text-soft">{g.note}</p></div>
          <ul className="grid content-start gap-x-10 gap-y-3 sm:grid-cols-2">{g.items.map((x) => <li key={x} className="grid grid-cols-[1.4rem_1fr] gap-2.5 leading-snug"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 text-orange" strokeWidth={2.6} />{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export default function ServicePage({ path }: { path: string }) {
  const s = serviceByPath(path)!, t = tones[s.tone], [hero, second, caption] = visuals[s.visual];
  const cases = s.caseStudies.map(projectBySlug).filter((p) => p !== undefined);
  const two = s.blocks.length > 1;

  const included = s.blocks.map((b, i) => (
    <section key={b.id} id={b.id} className={`band ${i % 2 ? "" : "bg-paper"}`}>
      <div className="wrap"><div className="max-w-3xl"><h2 className="h2">{b.title}</h2><p className="lead mt-5">{b.intro}</p>{b.id === "automation" && <Link to="/email-marketing" className="link">Go to Email Marketing</Link>}{b.id === "email" && <Link to="/integrations-automation#automation" className="link">Go to Automation setup</Link>}</div>
        <Included b={b} layout={i % 2 ? "ledger" : s.layout} /></div>
    </section>
  ));
  const problems = (
    <section key="problems" className="band">
      <div className="wrap">
        {s.layout === "stack" ? (
          <><h2 className="h2 max-w-3xl">{s.problemsTitle}</h2><ul className="mt-12 grid gap-6 md:grid-cols-2">{s.problems.map((p, i) => <li key={p.title} className={`${["leaf bg-paper", "leaf-flip bg-[#ffe1c4]", "leaf-flip bg-[#ffe1c4]", "leaf bg-paper"][i]} p-8 md:p-10`} style={{ ["--leaf" as string]: "2.5rem" }}><h3 className="font-display text-[1.6rem] leading-[1.1] font-bold">{p.title}</h3><p className="mt-3 max-w-[48ch]">{p.text}</p></li>)}</ul></>
        ) : (
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[.75fr_1.25fr]"><h2 className="h2 lg:sticky lg:top-32 lg:self-start">{s.problemsTitle}</h2><ul>{s.problems.map((p) => <li key={p.title} className="border-t-2 border-ink py-7 last:pb-0"><h3 className="font-display text-[1.6rem] leading-[1.1] font-bold">{p.title}</h3><p className="mt-2 max-w-[56ch] text-soft">{p.text}</p></li>)}</ul></div>
        )}
      </div>
    </section>
  );
  const benefits = (
    <section key="benefits" className={`band ${two ? "bg-paper" : ""}`}>
      <div className="wrap">
        <h2 className="h2 max-w-3xl">{s.benefitsTitle}</h2>
        <ul className={`mt-11 grid gap-x-10 gap-y-9 ${s.benefits.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>{s.benefits.map((b) => <li key={b.title}><Leaf className="h-9 w-9 text-orange" /><h3 className="h3 mt-4">{b.title}</h3><p className="mt-2 text-soft">{b.text}</p></li>)}</ul>
        {second && <figure className="mt-16"><div className="leaf-flip ring-1 ring-line" style={{ ["--leaf" as string]: "clamp(2.5rem,7vw,6rem)" }}>{second}</div><figcaption className="mt-4 text-soft">{caption}</figcaption></figure>}
      </div>
    </section>
  );
  const process = (
    <section key="process" className={`band ${s.tone === "brown" ? "bg-amber on-orange" : "bg-chestnut text-white on-dark"}`}>
      <div className="wrap"><h2 className="h2 max-w-3xl">{s.processTitle}</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">{s.process.map((p, i) => <li key={p.title} className="border-t-[3px] border-current pt-5"><h3 className="h3">{i + 1}. {p.title}</h3><p className="mt-2">{p.text}</p></li>)}</ol>
        <Link to="/process" className="link mt-10 decoration-current!">See how whole projects run</Link>
      </div>
    </section>
  );

  return (
    <>
      <section className={`relative isolate overflow-hidden ${t.bg}`}>
        <Swoop className="-z-10 right-0 bottom-0 h-[40%] w-full lg:h-[84%] lg:w-[56%]" a={t.a} b={t.b} />
        <div className="wrap grid items-center gap-x-14 gap-y-12 pt-8 pb-16 lg:grid-cols-[1fr_1.05fr] lg:pt-10 lg:pb-20">
          <nav aria-label="Breadcrumb" className="lg:col-span-2"><ol className="flex flex-wrap gap-2 font-medium"><li><Link to="/services" className="inline-flex min-h-11 items-center underline underline-offset-4">Services</Link></li><li aria-hidden="true" className="self-center">/</li><li aria-current="page" className="self-center">{s.name}</li></ol></nav>
          <div><h1 className="h1 text-[clamp(2.4rem,4.7vw,4rem)]!">{s.headline}</h1><p className={`lead mt-6 max-w-[36rem] ${t.sub}`}>{s.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/contact" state={{ service: enquiryServiceFor[s.path] }} className={`btn ${t.main}`}>{s.cta.button}</Link><Link to={`${s.path}#${s.blocks[0].id}`} className="btn btn-line">See what's included</Link></div></div>
          <figure className="mx-auto w-full max-w-2xl">{hero}<figcaption className="mt-4"><span className="box-decoration-clone rounded bg-ink px-2.5 py-1 text-[.95rem] leading-[1.9] text-white">{s.visualCaption}</span></figcaption></figure>
        </div>
      </section>

      {s.path === "/shopify-technical-support" ? [problems, included, process, benefits] : [problems, included, benefits, process]}

      {s.note && <section className="bg-[#ffe1c4]"><div className="wrap grid gap-x-16 gap-y-4 py-14 lg:grid-cols-[.75fr_1.25fr]"><h2 className="font-display text-[1.85rem] leading-[1.08] font-bold">{s.note.title}</h2><p className="lead max-w-[60ch]">{s.note.text}</p></div></section>}

      <section className="band"><div className="wrap"><h2 className="h2">{cases.length > 1 ? "See the thinking in practice" : "A worked example"}</h2>
        <div className={`mt-11 grid gap-x-8 gap-y-12 ${cases.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>{cases.map((p, i) => <ProjectCard key={p.slug} p={p} leaf={i % 2 ? "leaf-flip" : "leaf"} />)}</div></div></section>

      <section className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]">
        <div><h2 className="h2">Before you ask</h2><h3 className="mt-10 font-semibold">Often combined with</h3><ul>{s.related.map((r) => <li key={r}><Link to={r} className="link">{serviceByPath(r)!.name}</Link></li>)}</ul></div>
        <Faq items={s.faqs} /></div></section>
      <FinalCta title={s.cta.title} text={s.cta.text} button={s.cta.button} service={enquiryServiceFor[s.path]} secondary="whatsapp" />
    </>
  );
}
