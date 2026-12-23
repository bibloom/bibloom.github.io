import { useState } from "react";
import { Corner, FinalCta, ProjectCard } from "../components/Blocks";
import { categories, projects, type Category } from "../data/portfolio";

export default function Portfolio() {
  const [cat, setCat] = useState<Category | null>(null);
  const shown = projects.filter((p) => !cat || p.categories.includes(cat));
  return (
    <>
      <section className="relative overflow-hidden"><Corner /><div className="wrap relative pt-16 pb-6 lg:pt-24"><h1 className="h1 max-w-4xl">Real stores you can visit today</h1><p className="lead mt-6 max-w-[42rem] text-soft">All of it is work by our founder. Open a store on your phone and judge for yourself.</p></div></section>
      <section className="pt-10 pb-24"><div className="wrap">
        <div role="group" aria-label="Filter projects by type" className="-mx-3 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => <button key={c ?? "all"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 px-3 font-medium underline-offset-8 decoration-2 decoration-orange hover:underline ${cat === c ? "text-brown underline" : "text-soft"}`}>{c ?? "All work"}</button>)}
        </div>
        <p role="status" className="mt-6 text-soft">{shown.length} {shown.length === 1 ? "project" : "projects"}{cat ? ` in ${cat}` : ""}</p>
        <div className="mt-6 grid gap-x-8 gap-y-14 md:grid-cols-2">{shown.map((p) => <ProjectCard key={p.slug} p={p} heading="h2" />)}</div>
      </div></section>
      <FinalCta title="Would you like yours to be next?" text="Send your store link or your idea. We'll tell you what we would look at first." button="Get My Store Blooming" />
    </>
  );
}
