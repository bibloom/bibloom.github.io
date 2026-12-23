import { Faq, FinalCta } from "../components/Blocks";
import { Leaf } from "../components/Shapes";
import { processSteps } from "../data/content";

const faqs = [
  { q: "How long does a project take?", a: "It depends on the scope. A single repair is very different from a full store build. You receive a timeline with the scope, before you commit, and we tell you early if something will affect it." },
  { q: "How do payments work?", a: "The price and payment terms are agreed in writing with the scope. Nothing is started until you have approved both." },
  { q: "What if I change my mind part-way through?", a: "Small changes are normal, which is why we show work early. If a change adds significant time, we tell you what it means for the cost and date before going ahead." },
  { q: "What access do you need to my store?", a: "Only what the work requires, through Shopify's collaborator access. You approve it and can remove it when the work is done. We never ask for your password." },
];
export default function Process() {
  return (
    <>
      <section className="on-orange bg-orange"><div className="wrap py-16 lg:py-24"><h1 className="h1 max-w-4xl">Six stages, and no guessing what comes next</h1><p className="lead mt-6 max-w-[42rem]">Small jobs move through these stages in a short conversation. Larger projects take longer at each one. Either way, you know what we need and what you will receive.</p></div></section>
      <section className="band"><div className="wrap">
        <ol className="relative mx-auto max-w-5xl">
          <span aria-hidden="true" className="absolute top-3 bottom-0 left-[1.1rem] w-[3px] bg-orange lg:left-1/2 lg:-ml-[1.5px]" />
          {processSteps.map((s, i) => { const r = i % 2; return (
            <li key={s.title} className="relative pb-16 pl-14 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-x-28 lg:pl-0">
              <span aria-hidden="true" className={`absolute top-0 left-[1.15rem] w-9 lg:left-1/2 lg:w-11 ${r ? "text-amber" : "text-orange lg:-translate-x-full lg:-scale-x-100"}`}><Leaf className="w-full" /></span>
              <div className={r ? "lg:order-2" : "lg:text-right"}><h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.06] font-bold">{i + 1}. {s.title}</h2><p className="mt-3">{s.text}</p></div>
              <dl className={`mt-5 bg-paper p-6 lg:mt-0 ${r ? "" : "lg:order-2"}`}><dt className="font-semibold">Your part</dt><dd className="text-soft">{s.you}</dd><dt className="mt-3 font-semibold">What you receive</dt><dd className="text-soft">{s.get}</dd></dl>
            </li>); })}
        </ol></div></section>
      <section className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]"><h2 className="h2">Practical questions</h2><Faq items={faqs} /></div></section>
      <FinalCta title="Stage one is a conversation" text="Tell us about the store. There is no commitment until you have seen a scope and agreed to it." secondary="whatsapp" />
    </>
  );
}
