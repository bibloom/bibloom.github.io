import { useState } from "react";
import { useLocation } from "react-router-dom";
import { FinalCta, ProjectCard } from "../components/Blocks";
import { categories, projects, type Category } from "../data/portfolio";

export default function Portfolio() {
  const { state } = useLocation();
  const [cat, setCat] = useState<Category | null>((state as { category?: Category } | null)?.category ?? null);
  const shown = projects.filter((p) => !cat || p.categories.includes(cat));
  const allDemo = projects.every((p) => p.demo), someDemo = projects.some((p) => p.demo);
  return (
    <>
      <section className="on-dark bg-brown text-white"><div className="wrap py-16 lg:py-24"><h1 className="h1 max-w-4xl">Work you can walk around in</h1><p className="lead mt-6 max-w-[44rem] text-blush">{allDemo ? "Everything here is a demonstration project for a fictional brand, designed to show how we approach real store problems. Client work will be added as it is approved for publication." : someDemo ? "A mix of client work and demonstration projects. Demonstrations are for fictional brands and are clearly labelled." : "A selection of store design, development and marketing projects."}</p></div></section>
      <section className="pt-10 pb-24"><div className="wrap">
        <div role="group" aria-label="Filter projects by type" className="-mx-1 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => <button key={c ?? "all"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 rounded-md px-4 font-semibold ${cat === c ? "bg-ink text-white" : "bg-paper ring-1 ring-line hover:bg-[#ffe1c4]"}`}>{c ?? "All work"}</button>)}
        </div>
        <p role="status" className="mt-6 text-soft">{shown.length} {shown.length === 1 ? "project" : "projects"}{cat ? ` in ${cat}` : ""}</p>
        <div className="mt-6 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
          {shown.map((p, i) => { const tail = shown.length % 5, last = i >= shown.length - tail; const wide = last ? tail !== 3 : i % 5 < 2; return <div key={p.slug} className={wide ? "lg:col-span-3" : "lg:col-span-2"}><ProjectCard p={p} heading="h2" ratio={wide ? "aspect-[16/11]" : undefined} leaf={i % 2 ? "leaf-flip" : "leaf"} /></div>; })}
        </div>
      </div></section>
      <FinalCta title="Would you like yours to be next?" text="Send your store link or your idea. We will tell you what we would look at first." />
    </>
  );
}
