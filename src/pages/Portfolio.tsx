import { useState } from "react";
import { Link } from "react-router-dom";
import { FinalCta, ProjectCard } from "../components/Blocks";
import { Phone } from "../components/mocks/Storefront";
import { Shot, SocialWall } from "../components/Work";
import { categories, insidePages, projects, type Category } from "../data/portfolio";

/** A gallery, not a landing page: plain background, compact heading and as much work on screen as possible. */
export default function Portfolio() {
  const [cat, setCat] = useState<Category | null>(null);
  const shown = projects.filter((p) => !cat || p.categories.includes(cat));
  const stores = shown.filter((p) => p.cover), phones = shown.filter((p) => p.phone);
  const pages = insidePages.filter(({ p }) => shown.includes(p)), social = shown.find((p) => !p.cover);
  return (
    <>
      <div className="wrap pt-10 pb-24 lg:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <h1 className="h1">Portfolio</h1>
          <p className="max-w-[27rem] text-soft lg:pb-2">Stores and social media accounts I have designed, built or supported. Every store is live, so open one and try it.</p>
        </div>
        <div className="sticky top-[4.75rem] z-20 mt-8 border-y border-line bg-white">
          <div role="group" aria-label="Filter projects by type" className="-mx-3 flex gap-1 overflow-x-auto py-1">
            {[null, ...categories].map((c) => <button key={c ?? "all"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-12 shrink-0 px-3 font-medium underline-offset-8 decoration-2 decoration-orange hover:underline ${cat === c ? "text-brown underline" : "text-soft"}`}>{c ?? "All work"}</button>)}
          </div>
        </div>
        <p role="status" className="sr-only">{shown.length} {shown.length === 1 ? "project" : "projects"}{cat ? ` in ${cat}` : ""}</p>

        {stores.length > 0 && (
          <section aria-labelledby="stores" className="mt-10"><h2 id="stores" className="sr-only">Stores</h2>
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">{stores.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
          </section>
        )}

        {pages.length > 0 && (
          <section aria-labelledby="inside" className="mt-20 border-t border-line pt-14"><h2 id="inside" className="h2">Inside the stores</h2>
            <div className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map(({ p, shot }) => (
                <figure key={shot.n} className="group relative"><div className="overflow-hidden rounded-lg ring-1 ring-line"><Shot n={shot.n} alt={shot.alt} className="aspect-[1374/868] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" /></div>
                  <figcaption className="mt-3"><Link to={`/portfolio/${p.slug}`} className="font-semibold decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.title}</Link><span className="block text-soft">{shot.caption}</span></figcaption></figure>
              ))}
            </div>
          </section>
        )}

        {phones.length > 0 && (
          <section aria-labelledby="phones" className="mt-20 border-t border-line pt-14"><h2 id="phones" className="h2">On a phone</h2>
            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
              {phones.map((p) => <figure key={p.slug} className="group relative"><Phone><Shot n={p.phone!} alt={`${p.title} on a phone`} className="aspect-[485/990] w-full object-cover object-top" /></Phone><figcaption className="mt-4 text-center"><Link to={`/portfolio/${p.slug}`} className="font-semibold decoration-orange decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{p.title}</Link></figcaption></figure>)}
            </div>
          </section>
        )}

        {social && (
          <section aria-labelledby="social" className="mt-20 border-t border-line pt-14">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2"><h2 id="social" className="h2">Social media</h2><Link to={`/portfolio/${social.slug}`} className="link">About these accounts</Link></div>
            <SocialWall className="mt-9 lg:px-[6%]" />
          </section>
        )}
      </div>
      <FinalCta title="Would you like yours to be next?" text="Send your store link or your idea. I'll tell you what I would look at first." button="Get My Store Blooming" />
    </>
  );
}
