import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/bibloom-logo.webp";
import { AUDIT, services } from "../data/services";
import { site, whatsappLink } from "../data/site";
import { WhatsApp } from "./Icon";

const links = [["/portfolio", "Portfolio"], ["/about", "About"], ["/process", "Our Process"], ["/contact", "Contact"]] as const;
const cls = ({ isActive }: { isActive: boolean }) => `inline-flex min-h-11 items-center px-3 font-medium underline-offset-8 decoration-2 decoration-orange hover:underline ${isActive ? "underline" : ""}`;

export function Header() {
  const [drop, setDrop] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname: rawPath, hash } = useLocation();
  const pathname = rawPath.replace(/(.)\/$/, "$1");
  const box = useRef<HTMLLIElement>(null), burger = useRef<HTMLButtonElement>(null), trigger = useRef<HTMLButtonElement>(null);
  const inServices = pathname === "/services" || services.some((s) => s.path === pathname);

  useEffect(() => { setDrop(false); setOpen(false); }, [pathname, hash]);
  useEffect(() => {
    const out = (e: Event) => { if (!box.current?.contains(e.target as Node)) setDrop(false); };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrop((d) => { if (d) trigger.current?.focus(); return false; });
      setOpen((o) => { if (o) burger.current?.focus(); return false; });
    };
    document.addEventListener("pointerdown", out); document.addEventListener("focusin", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("focusin", out); document.removeEventListener("keydown", esc); };
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const mq = window.matchMedia("(min-width: 66rem)"); const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => { document.documentElement.style.overflow = ""; mq.removeEventListener("change", close); };
  }, [open]);

  return (
    <>
    {/* Hidden while the mobile menu is open, so the menu starts right under the header. */}
    <aside aria-label="Announcement" hidden={open} className="on-orange bg-amber text-ink">
      <div className="wrap flex min-h-11 flex-wrap items-center justify-center gap-x-8 py-2 text-center text-[.98rem] leading-snug nav:justify-between">
        <p>Is your store leaking sales? <Link to="/contact" state={{ service: AUDIT }} className="font-bold whitespace-nowrap underline decoration-2 underline-offset-4">Get a free store audit</Link></p>
        <p>We work on commission too. <Link to="/#start" className="font-bold whitespace-nowrap underline decoration-2 underline-offset-4">You sell, we earn</Link></p>
      </div>
    </aside>
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link to="/" aria-label={`${site.name} home`} className="shrink-0"><img src={logo} alt={site.name} width={960} height={255} className="h-11 w-auto nav:h-[3.1rem]" /></Link>

        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex items-center gap-1">
            <li><NavLink to="/" end className={cls}>Home</NavLink></li>
            <li ref={box}>
              <button ref={trigger} type="button" aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop(!drop)} className={`${cls({ isActive: inServices })} gap-1.5`}>
                Services <ChevronDown aria-hidden="true" size={18} className={`transition-transform ${drop ? "rotate-180" : ""}`} />
              </button>
              <div id="services-menu" hidden={!drop} className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_24px_40px_-20px_rgb(42_14_5/.35)]">
                <div className="wrap py-9">
                  <ul className="grid grid-cols-3 gap-x-10">
                    {services.map((s) => <li key={s.path}><Link to={s.path} aria-current={pathname === s.path ? "page" : undefined} className="flex min-h-12 items-center py-2 leading-tight font-medium decoration-orange decoration-2 underline-offset-4 hover:underline aria-[current=page]:underline">{s.name}</Link></li>)}
                    <li><Link to="/services" className="link min-h-12!">See all services</Link></li>
                  </ul>
                </div>
              </div>
            </li>
            {links.map(([to, l]) => <li key={to}><NavLink to={to} className={cls}>{l}</NavLink></li>)}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-brown hidden min-h-11! px-5! text-base! sm:inline-flex">Start a Project</Link>
          <button ref={burger} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid h-12 w-12 place-items-center nav:hidden">
            {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}<span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="on-dark fixed inset-x-0 top-[calc(4.75rem+1px)] bottom-0 overflow-y-auto bg-brown text-white nav:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col py-5">
          <ul className="font-display text-[1.65rem] font-bold">
            <li className="border-b border-white/20"><Link to="/" className="flex min-h-16 items-center">Home</Link></li>
            <li className="border-b border-white/20">
              <details>
                <summary className="flex min-h-16 items-center justify-between">Services <ChevronDown aria-hidden="true" /></summary>
                <ul className="pb-4 font-sans text-[1.06rem] font-medium">
                  <li><Link to="/services" className="flex min-h-12 items-center font-bold text-amber">All services</Link></li>
                  {services.map((s) => <li key={s.path}><Link to={s.path} className="flex min-h-12 items-center">{s.name}</Link></li>)}
                </ul>
              </details>
            </li>
            {links.map(([to, l]) => <li key={to} className="border-b border-white/20"><Link to={to} className="flex min-h-16 items-center">{l}</Link></li>)}
          </ul>
          <div className="mt-auto grid gap-3 pt-8 pb-4">
            <Link to="/contact" className="btn btn-orange">Start a Project</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsApp /> Message on WhatsApp</a>
          </div>
        </nav>
      </div>
    </header>
    </>
  );
}
