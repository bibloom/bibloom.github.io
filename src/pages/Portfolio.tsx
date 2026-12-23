import { useState } from "react";
import { FinalCta, ProjectCard } from "../components/Blocks";
import { categories, projects, type Category } from "../data/portfolio";

export default function Portfolio() {
  const [cat, setCat] = useState<Category | null>(null);
  const shown = projects.filter((p) => !cat || p.categories.includes(cat));
  return (
    <>
      <section className="on-dark bg-brown text-white"><div className="wrap py-16 lg:py-24"><h1 className="h1 max-w-4xl">Real stores you can visit today</h1><p className="lead mt-6 max-w-[42rem] text-blush">These stores and social accounts are the work of our founder. Open any store, browse it on your phone and judge for yourself.</p></div></section>
      <section className="pt-10 pb-24"><div className="wrap">
        <div role="group" aria-label="Filter projects by type" className="-mx-1 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => <button key={c ?? "all"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 rounded-md px-4 font-semibold ${cat === c ? "bg-ink text-white" : "bg-paper ring-1 ring-line hover:bg-[#ffe1c4]"}`}>{c ?? "All work"}</button>)}
        </div>
        <p role="status" className="mt-6 text-soft">{shown.length} {shown.length === 1 ? "project" : "projects"}{cat ? ` in ${cat}` : ""}</p>
        <div className="mt-6 grid gap-x-8 gap-y-14 md:grid-cols-2">{shown.map((p, i) => <ProjectCard key={p.slug} p={p} heading="h2" leaf={i % 2 ? "leaf-flip" : "leaf"} />)}</div>
      </div></section>
      <FinalCta title="Would you like yours to be next?" text="Send your store link or your idea. We'll tell you what we would look at first." button="Get My Store Blooming" secondary="whatsapp" />
    </>
  );
}
