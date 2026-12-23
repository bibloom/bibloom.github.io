import { Mail } from "lucide-react";
import { WhatsApp } from "../components/Icon";
import { EnquiryForm } from "../components/EnquiryForm";
import { afterContact } from "../data/content";
import { mailLink, site, whatsappLink } from "../data/site";

export default function Contact() {
  return (
    <>
      <section><div className="wrap pt-14 pb-12 lg:pt-20 lg:pb-16"><h1 className="h1 max-w-3xl">Tell us about your store</h1><p className="lead mt-6 max-w-[42rem] text-soft">A few lines are enough to begin. If you are not sure what the problem is called or which service you need, describe it in your own words.</p></div></section>
      <section className="pb-24"><div className="wrap grid items-start gap-x-14 gap-y-14 lg:grid-cols-[1.45fr_1fr]">
        <div className="bg-paper p-6 sm:p-10"><EnquiryForm /></div>
        <div className="grid gap-12 lg:pt-4">
          <div id="direct"><h2 className="font-display text-[1.85rem] leading-tight font-bold">Prefer to talk directly?</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-brown mt-5 w-full"><WhatsApp className="h-6 w-6" /> Message us on WhatsApp</a>
            <dl className="mt-6"><div className="border-t border-line py-4"><dt className="flex items-center gap-2 text-soft"><WhatsApp /> WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-display text-xl font-bold underline decoration-orange decoration-2 underline-offset-4">{site.whatsappDisplay}</a></dd></div>
              <div className="border-y border-line py-4"><dt className="flex items-center gap-2 text-soft"><Mail size={20} aria-hidden="true" /> Email</dt><dd><a href={mailLink()} className="inline-flex min-h-11 items-center font-display text-xl font-bold break-all underline decoration-orange decoration-2 underline-offset-4">{site.email}</a></dd></div></dl></div>
          <div><h2 className="font-display text-[1.85rem] leading-tight font-bold">What happens next</h2><ol className="mt-5 grid gap-5">{afterContact.map((a, i) => <li key={a.title} className=""><div><h3 className="font-display text-lg font-bold">{i + 1}. {a.title}</h3><p className="text-soft">{a.text}</p></div></li>)}</ol></div>
        </div></div></section>
    </>
  );
}
