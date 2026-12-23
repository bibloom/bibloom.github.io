import { Corner, Faq, FinalCta } from "../components/Blocks";
import { processSteps } from "../data/content";

const faqs = [
  { q: "How long does a project take?", a: "It depends on the scope. A single repair is very different from a full store build. You receive a timeline with the scope, before you commit, and we tell you early if something will affect it." },
  { q: "How do payments work?", a: "The price and payment terms are agreed in writing with the scope. We also work on commission, for an agreed share of sales. Nothing is started until you have approved the terms." },
  { q: "What if I change my mind part-way through?", a: "Small changes are normal, which is why we show work early. If a change adds significant time, we tell you what it means for the cost and date before going ahead." },
  { q: "What access do you need to my store?", a: "Only what the work requires, through Shopify's collaborator access. You approve it and can remove it when the work is done. We never ask for your password." },
];
export default function Process() {
  return (
    <>
      <section className="relative overflow-hidden"><Corner /><div className="wrap relative pt-16 pb-6 lg:pt-24"><h1 className="h1 max-w-[16ch]">Six stages, and no guessing what comes next</h1><p className="lead mt-6 max-w-[38rem] text-soft">Small jobs move through these in one conversation. Larger projects take longer at each stage.</p></div></section>
      <section className="band"><div className="wrap">
        <ol>
          {processSteps.map((s, i) => (
            <li key={s.title} className="grid gap-x-16 gap-y-5 border-t border-line py-10 lg:grid-cols-[1fr_1fr_1fr]">
              <h2 className="font-display text-[1.6rem] leading-[1.12] font-semibold text-brown">{i + 1}. {s.title}</h2>
              <p>{s.text}</p>
              <dl className="text-soft"><dt className="font-semibold text-ink">Your part</dt><dd>{s.you}</dd><dt className="mt-3 font-semibold text-ink">What you receive</dt><dd>{s.get}</dd></dl>
            </li>))}
        </ol></div></section>
      <section className="band bg-paper"><div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[.7fr_1.3fr]"><h2 className="h2">Practical questions</h2><Faq items={faqs} /></div></section>
      <FinalCta title="Stage one is a conversation" text="There is no commitment until you have seen a scope and agreed to it." />
    </>
  );
}
