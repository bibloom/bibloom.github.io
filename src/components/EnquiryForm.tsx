import { CircleCheck, LoaderCircle, Mail, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AUDIT, enquiryServices } from "../data/services";
import { budgets, mailLink, site, timelines, whatsappLink } from "../data/site";
import { asText, channel, submitEnquiry, type Enquiry } from "../lib/enquiry";
import { WhatsApp } from "./Icon";

const empty: Enquiry = { full_name: "", email: "", business_name: "", website: "", service: "", budget: "", timeline: "", description: "" };
type Key = keyof Enquiry;
const KEY = "bibloom-enquiry-draft";

const cleanUrl = (v: string) => { const s = v.trim(); return !s ? "" : /^https?:\/\//i.test(s) ? s : `https://${s}`; };
function validate(d: Enquiry) {
  const e: Partial<Record<Key, string>> = {};
  if (d.full_name.trim().length < 2) e.full_name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Enter an email address like name@business.com.";
  if (!d.business_name.trim()) e.business_name = "Enter your business name, or a working title.";
  if (d.website.trim() && !/^https?:\/\/[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(cleanUrl(d.website))) e.website = "Enter a web address like yourstore.com, or leave this blank.";
  if (!d.service) e.service = "Choose a service. “Not sure yet” is fine.";
  if (d.service === AUDIT) { if (!d.website.trim()) e.website = "Enter your store link so we can audit it."; return e; }
  if (!d.budget) e.budget = "Choose a budget range.";
  if (!d.timeline) e.timeline = "Choose a timeline.";
  if (d.description.trim().length < 20) e.description = "Tell us a little more, at least 20 characters.";
  return e;
}

export function EnquiryForm() {
  const { state } = useLocation();
  const wanted = (state as { service?: string } | null)?.service;
  const [d, setD] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "ready" | "failed">("idle");
  const [trap, setTrap] = useState("");
  const audit = d.service === AUDIT;
  const done = useRef<HTMLDivElement>(null), form = useRef<HTMLFormElement>(null);

  // Keep an unfinished enquiry if the visitor looks at another page. Cleared once sent.
  useEffect(() => { let s: Partial<Enquiry> = {}; try { s = JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { /* storage unavailable */ } setD((x) => ({ ...x, ...s, ...(wanted ? { service: wanted } : {}) })); }, [wanted]);
  useEffect(() => { if (status === "sent" || status === "ready" || status === "failed") { done.current?.focus({ preventScroll: true }); done.current?.scrollIntoView({ block: "start" }); } }, [status]);

  const set = (k: Key, v: string) => {
    const n = { ...d, [k]: v }; setD(n);
    if (errors[k]) setErrors({ ...errors, [k]: validate(n)[k] });
    try { sessionStorage.setItem(KEY, JSON.stringify(n)); } catch { /* storage unavailable */ }
  };
  const clean = (): Enquiry => ({ ...(Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.trim()])) as Enquiry), website: cleanUrl(d.website), ...(audit ? { budget: "Not needed for an audit", timeline: "Not needed for an audit", description: `Please audit my store. ${d.description.trim()}`.trim() } : {}) });

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate(d); setErrors(e);
    const first = (Object.keys(empty) as Key[]).find((k) => e[k]);
    if (first) { form.current?.querySelector<HTMLElement>(`#${first}`)?.focus(); return; }
    if (trap) return; // hidden field: only bots fill it in
    if (channel === "handoff") { setStatus("ready"); return; }
    setStatus("sending");
    try { await submitEnquiry(clean()); setStatus("sent"); setD(empty); try { sessionStorage.removeItem(KEY); } catch { /* storage unavailable */ } }
    catch (err) { console.error(err); setStatus("failed"); }
  }

  const direct = () => { const text = asText(clean()); return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2"><a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="btn btn-orange"><WhatsApp /> Send on WhatsApp</a><a href={mailLink(`Project enquiry: ${d.service}`, text)} className="btn btn-brown"><Mail size={20} aria-hidden="true" /> Send by email</a></div>); };

  if (status === "sent") return (
    <div ref={done} tabIndex={-1} role="status" className="py-8 outline-none"><CircleCheck aria-hidden="true" className="h-14 w-14 text-orange" /><h2 className="h2 mt-5">Enquiry sent</h2><p className="lead mt-4">Thank you. We have your details and will reply by email or WhatsApp with a few questions.</p><button type="button" onClick={() => setStatus("idle")} className="link mt-6">Send another enquiry</button></div>
  );
  if (status === "ready") return (
    <div ref={done} tabIndex={-1} role="status" className="outline-none"><h2 className="font-display text-[2rem] leading-tight font-bold">Your enquiry is ready. Choose how to send it.</h2><p className="mt-3">It has not been sent yet. WhatsApp or your email app will open with everything filled in, and you press send.</p>{direct()}
      <h3 className="mt-8 font-semibold">Your message</h3><pre className="mt-2 max-h-80 overflow-auto bg-paper p-5 font-sans text-[1rem] whitespace-pre-wrap">{asText(clean())}</pre><p className="mt-4 text-soft">If neither opens, send it to {site.email} or {site.whatsappDisplay}.</p><button type="button" onClick={() => setStatus("idle")} className="link mt-3">Edit my answers</button></div>
  );

  const field = (k: Key, label: string, node: (p: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode, opt?: string, wide?: boolean) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={k} className="mb-1.5 block font-semibold">{label}{opt && <span className="font-normal text-soft"> ({opt})</span>}</label>
      {node({ id: k, name: k, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined, className: "field" })}
      {errors[k] && <p id={`${k}-error`} className="mt-1.5 font-medium text-[#a3160a]">{errors[k]}</p>}
    </div>
  );
  const select = (k: Key, label: string, list: string[], wide?: boolean) => field(k, label, (p) => <select {...p} required value={d[k]} onChange={(e) => set(k, e.target.value)}><option value="" disabled>Choose one</option>{list.map((o) => <option key={o}>{o}</option>)}</select>, undefined, wide);
  const n = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={form} onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <h2 id="form-title" className="font-display text-[2rem] leading-tight font-bold">{audit ? "Free store audit" : "Project enquiry"}</h2>
      <p className="mt-2 text-soft">All fields are required unless marked optional.</p>
      <div aria-live="polite">{n > 0 && <p className="mt-5 flex items-center gap-2 bg-[#fff0ed] p-4 font-semibold text-[#8f1a0c]"><TriangleAlert size={20} aria-hidden="true" /> {n === 1 ? "One answer needs" : `${n} answers need`} attention.</p>}</div>
      {status === "failed" && <div ref={done} tabIndex={-1} role="alert" className="mt-5 bg-[#fff0ed] p-5 outline-none"><p className="font-semibold text-[#8f1a0c]">Your enquiry was not sent. Your answers are still here.</p><p className="mt-1">Check your connection and try again, or send it directly.</p>{direct()}</div>}
      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {field("full_name", "Full name", (p) => <input {...p} required autoComplete="name" maxLength={120} value={d.full_name} onChange={(e) => set("full_name", e.target.value)} />)}
        {field("email", "Business email", (p) => <input {...p} type="email" required autoComplete="email" maxLength={200} value={d.email} onChange={(e) => set("email", e.target.value)} />)}
        {field("business_name", "Business name", (p) => <input {...p} required autoComplete="organization" maxLength={160} value={d.business_name} onChange={(e) => set("business_name", e.target.value)} />)}
        {field("website", "Website URL", (p) => <input {...p} inputMode="url" autoComplete="url" maxLength={300} value={d.website} onChange={(e) => set("website", e.target.value)} />, audit ? undefined : "optional")}
        {select("service", "Service required", enquiryServices, true)}
        {!audit && select("budget", "Project budget (US dollars)", budgets)}
        {!audit && select("timeline", "Project timeline", timelines)}
        {field("description", audit ? "Anything worrying you about the store?" : "Project description", (p) => <textarea {...p} required={!audit} maxLength={4000} value={d.description} onChange={(e) => set("description", e.target.value)} />, audit ? "optional" : undefined, true)}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" name="company_fax" value={trap} onChange={(e) => setTrap(e.target.value)} /></label></div>
      <button type="submit" disabled={status === "sending"} className="btn btn-orange mt-8 w-full disabled:opacity-70 sm:w-auto sm:min-w-64">{status === "sending" ? <><LoaderCircle aria-hidden="true" className="animate-spin" size={20} /> Sending your enquiry</> : channel === "handoff" ? "Review and send" : "Send enquiry"}</button>
      <p className="mt-4 text-[.98rem] text-soft">{channel === "handoff" ? "Next, you choose WhatsApp or email to send it." : "We use these details only to reply to your enquiry."}</p>
    </form>
  );
}
