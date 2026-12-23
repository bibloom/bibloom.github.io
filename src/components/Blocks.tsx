import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import founder from "../assets/founder.webp";
import type { Project } from "../data/portfolio";
import { site, whatsappLink } from "../data/site";
import { Bloom } from "./Shapes";
import { DevicePair, Shot, SocialWall } from "./Work";

/** Text on the left, one block of colour on the right that runs to the edge of the screen. */
export function Split({ children, panel, className = "bg-orange", tall }: { children: ReactNode; panel: ReactNode; className?: string; tall?: boolean }) {
  return (
    <section className="relative">
      <div className={`wrap grid items-center gap-x-16 pt-12 pb-14 lg:grid-cols-[1.1fr_.9fr] lg:py-20 ${tall ? "lg:min-h-[min(46rem,calc(100svh-4.75rem))]" : "lg:min-h-[38rem]"}`}><div>{children}</div></div>
      <div className={`relative overflow-hidden rounded-bl-[5rem] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[43%] lg:rounded-bl-[9rem] ${className}`}>{panel}</div>
    </section>
  );
}

/** The flower growing in from the top right corner of a page. */
export const Corner = () => <Bloom className="absolute -top-[14rem] -right-[8rem] w-[34rem] max-lg:hidden" />;

/** The founder's portrait in one clean frame, with her name set underneath like a gallery label. */
export const Portrait = ({ eager, className = "" }: { eager?: boolean; className?: string }) => (
  <figure className={`relative ${className}`}>
    <Bloom still colors={["var(--color-chestnut)", "#611700"]} className="absolute top-[-9%] left-[-26%] w-[152%] max-w-none" />
    <div className="leaf relative aspect-[4/5]" style={{ ["--leaf" as string]: "clamp(4rem,9vw,7.5rem)" }}>
      <img src={founder} alt={`${site.founderName}, smiling, in a brown suit and matching headwrap`} width={900} height={1200} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover object-[50%_20%]" />
    </div>
    <figcaption className="relative mt-6 flex items-baseline justify-between gap-4">
      <span className="font-display text-[1.5rem] leading-tight font-semibold">{site.founderName}</span><span className="text-blush">Founder of Bibloom</span>
    </figcaption>
  </figure>
);

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} name="faq" className="faq border-b border-line">
          <summary className="flex min-h-[4.5rem] items-center justify-between gap-6 py-4 font-display text-[1.15rem] leading-snug font-medium">{f.q}<Plus aria-hidden="true" size={22} strokeWidth={1.75} className="plus shrink-0 text-orange" /></summary>
          <p className="max-w-[62ch] pb-7 text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCta({ title = "Ready to Build a Better E-commerce Business?", text = "Tell me what you need. I'll recommend the next step.", button = "Start a Project", service }: { title?: string; text?: string; button?: string; service?: string }) {
  return (
    <section className="on-orange relative overflow-hidden bg-orange text-ink">
      <Bloom still colors={["#ff6d1c", "#ff7a26"]} className="absolute top-1/2 right-[-14rem] w-[64rem] max-w-none -translate-y-1/2" />
      <div className="wrap band relative grid items-end gap-x-16 gap-y-9 lg:grid-cols-[1.4fr_1fr]">
        <h2 className="h1 max-w-[15ch]">{title}</h2>
        <div><p className="lead max-w-[30rem]">{text}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link to="/contact" state={service ? { service } : undefined} className="btn btn-brown">{button}</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link decoration-ink!">Ask on WhatsApp</a>
          </div></div>
      </div>
    </section>
  );
}

/** One project, shown large: the work itself on one side, what it is on the other. */
const tones = [
  { panel: "on-orange bg-amber text-ink", soft: "", btn: "btn-brown" },
  { panel: "on-dark bg-brown text-white", soft: "text-blush", btn: "btn-orange" },
  { panel: "bg-[#ffe9d2] text-ink", soft: "text-soft", btn: "btn-orange" },
  { panel: "on-orange bg-orange text-ink", soft: "", btn: "btn-brown" },
];
export function Feature({ p, i, heading: H = "h3" }: { p: Project; i: number; heading?: "h2" | "h3" }) {
  const t = tones[i % tones.length], flip = i % 2 === 1;
  return (
    <article className={`${flip ? "leaf-flip" : "leaf"} grid items-center gap-x-14 gap-y-10 px-7 py-14 sm:px-12 lg:min-h-[36rem] lg:px-20 lg:py-20 ${flip ? "lg:grid-cols-[.8fr_1.2fr]" : "lg:grid-cols-[1.2fr_.8fr]"} ${t.panel}`} style={{ ["--leaf" as string]: "clamp(3.5rem,9vw,9rem)" }}>
      <div className={flip ? "lg:order-2" : ""}>
        {p.cover && p.phone ? <DevicePair desktop={p.cover} phone={p.phone} name={p.title} /> : <SocialWall count={3} />}
      </div>
      <div>
        <H className="h1 text-[clamp(2.3rem,4vw,3.6rem)]!">{p.title}</H>
        <p className="mt-3 font-semibold">{p.industry}, {p.projectType.replace(/^(Online|Social)/, (w) => w.toLowerCase())}</p>
        <p className={`lead mt-5 max-w-[26rem] ${t.soft}`}>{p.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link to={`/portfolio/${p.slug}`} className={`btn ${t.btn}`}>View Project<span className="sr-only">: {p.title}</span></Link>
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className={`link ${t.btn === "btn-brown" ? "decoration-ink!" : ""}`}>Visit the store<span className="sr-only">: {p.title}</span></a>}
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ p, heading: H = "h3", brief }: { p: Project; heading?: "h2" | "h3"; brief?: boolean }) {
  return (
    <article className="group relative">
      <div className="leaf aspect-[1374/868] bg-amber" style={{ ["--leaf" as string]: "2.5rem" }}>
        {p.cover ? <Shot n={p.cover} alt={`${p.title} homepage`} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" /> : <SocialWall count={3} className="px-[10%] pt-[9%]" />}
      </div>
      <H className="mt-5 font-display text-[1.5rem] leading-tight font-semibold"><Link to={`/portfolio/${p.slug}`} className="decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.title}</Link></H>
      <p className="mt-1 text-soft">{p.industry}, {p.projectType.replace(/^(Online|Social)/, (w) => w.toLowerCase())}</p>
      {!brief && p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="link relative z-[1]">Visit {p.url.replace(/^https:\/\/(www\.)?/, "")}</a>}
    </article>
  );
}

export const Intro = ({ title, children, className = "" }: { title: string; children?: ReactNode; className?: string }) => (
  <div className={`max-w-3xl ${className}`}><h2 className="h2">{title}</h2>{children && <p className="lead mt-5 text-soft">{children}</p>}</div>
);
