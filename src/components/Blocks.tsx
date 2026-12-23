import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../data/portfolio";
import { whatsappLink } from "../data/site";
import { WhatsApp } from "./Icon";
import { Leaves, Swoop } from "./Shapes";
import { Shot, SocialWall } from "./Work";

export function Faq({ items, dark }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? "border-white/25" : "border-[#d9bba7]"}`}>
      {items.map((f) => (
        <details key={f.q} name="faq" className={`faq border-b ${dark ? "border-white/25" : "border-[#d9bba7]"}`}>
          <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-display text-[1.18rem] leading-snug font-semibold">{f.q}<Plus aria-hidden="true" className="plus shrink-0 text-orange" /></summary>
          <p className="max-w-[62ch] pb-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCta({ title = "Ready to Build a Better E-commerce Business?", text = "Whether you're starting from scratch, improving an existing Shopify store or looking for reliable e-commerce support, Bibloom is ready to help you take the next step.", button = "Start a Project", service, secondary = "contact" }: { title?: string; text?: string; button?: string; service?: string; secondary?: "contact" | "whatsapp" }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-brown text-white">
      <Swoop className="-z-10 right-0 bottom-0 h-[36%] w-full md:h-[88%] md:w-[52%]" />
      <Leaves className="absolute right-[14%] bottom-[30%] -z-10 hidden w-64 lg:block" a="var(--color-chestnut)" b="#8a2c0a" />
      <div className="wrap band pb-52! md:pb-[clamp(4.25rem,9vw,8rem)]!">
        <div className="max-w-2xl md:max-w-[34rem] lg:max-w-2xl">
          <h2 className="h2">{title}</h2>
          <p className="lead mt-6 text-blush">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" state={service ? { service } : undefined} className="btn btn-orange">{button}</Link>
            {secondary === "contact" ? <Link to="/contact#direct" className="btn btn-line">Contact Us</Link>
              : <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsApp /> Ask on WhatsApp</a>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ p, leaf = "leaf", heading: H = "h3" }: { p: Project; leaf?: string; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <div className={`${leaf} aspect-[16/10] bg-amber ring-1 ring-line transition-shadow duration-300 group-hover:shadow-[0_24px_40px_-22px_rgb(42_14_5/.55)]`} style={{ ["--leaf" as string]: "3rem" }}>
        {p.cover ? <Shot n={p.cover} alt={`${p.title} homepage`} className="h-full w-full object-cover object-top" /> : <SocialWall count={3} className="px-[8%] pt-[6%]" />}
      </div>
      <H className="h3 mt-5"><Link to={`/portfolio/${p.slug}`} className="decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.title}</Link></H>
      <p className="mt-1 text-soft">{p.industry}, {p.projectType.replace(/^(Online|Social)/, (w) => w.toLowerCase())}</p>
      <p className="mt-2 max-w-[52ch]">{p.summary}</p>
      {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="link relative z-[1]">Visit {p.url.replace("https://", "")}</a>}
    </article>
  );
}

export const Intro = ({ title, children, className = "" }: { title: string; children?: ReactNode; className?: string }) => (
  <div className={`max-w-3xl ${className}`}><h2 className="h2">{title}</h2>{children && <p className="lead mt-5">{children}</p>}</div>
);
