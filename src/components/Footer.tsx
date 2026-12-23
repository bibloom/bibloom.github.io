import { Link } from "react-router-dom";
import logo from "../assets/bibloom-logo.webp";
import { services } from "../data/services";
import { mailLink, site, whatsappLink } from "../data/site";

const quick = [["/", "Home"], ["/services", "Shopify Services"], ["/portfolio", "Portfolio"], ["/about", "About Bibloom"], ["/process", "Our Process"], ["/contact", "Start a Project"]];
const a = "inline-block py-2 leading-snug underline-offset-4 decoration-orange decoration-2 hover:underline";

export function Footer() {
  const half = Math.ceil(services.length / 2);
  return (
    <footer className="bg-white">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_2fr_1.25fr]">
        <div>
          <img src={logo} alt={site.name} width={960} height={255} loading="lazy" className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-soft">Shopify and e-commerce solutions for businesses that want to build, improve, manage and grow an online store.</p>
          <p className="mt-3 font-display text-lg font-bold">{site.tagline}</p>
        </div>
        <nav aria-label="Footer"><h2 className="h3 mb-2">Explore</h2><ul>{quick.map(([to, l]) => <li key={to}><Link to={to} className={a}>{l}</Link></li>)}</ul></nav>
        <nav aria-label="Services"><h2 className="h3 mb-2">Services</h2>
          <div className="grid items-start gap-x-8 sm:grid-cols-2">{[services.slice(0, half), services.slice(half)].map((g, i) => <ul key={i}>{g.map((s) => <li key={s.path}><Link to={s.path} className={a}>{s.name}</Link></li>)}</ul>)}</div>
        </nav>
        <div><h2 className="h3 mb-2">Contact</h2>
          <ul>
            <li><a href={mailLink()} className={`${a} font-semibold break-all`}>{site.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${a} font-semibold`}>WhatsApp {site.whatsappDisplay}</a></li>
          </ul>
          {site.socials.length > 0 && <ul className="mt-3">{site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className={a}>{s.label}</a></li>)}</ul>}
        </div>
      </div>
      <div className="border-t border-line"><div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-6 text-[.95rem] text-soft"><p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p><p>Bibloom is an independent service provider and is not part of Shopify.</p></div></div>
    </footer>
  );
}
