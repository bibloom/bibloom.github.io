import { useEffect, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { services } from "./data/services";
import { site } from "./data/site";
import { metaFor } from "./lib/seo";
import About from "./pages/About";
import CaseStudy from "./pages/CaseStudy";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Portfolio from "./pages/Portfolio";
import Pricing from "./pages/Pricing";
import Process from "./pages/Process";
import Reviews from "./pages/Reviews";
import ServicePage from "./pages/ServicePage";
import Services from "./pages/Services";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Updates the page title and meta, scrolls to the right place and moves focus on navigation. */
function PageEffects() {
  const { pathname, hash, key } = useLocation();
  const first = useRef(true);
  useIso(() => {
    const m = metaFor(pathname); document.title = m.title;
    const set = (sel: string, attr: string, v: string) => document.head.querySelector(sel)?.setAttribute(attr, v);
    set('meta[name="description"]', "content", m.description); set('meta[property="og:title"]', "content", m.title); set('meta[property="og:description"]', "content", m.description);
    const url = site.url + pathname.replace(/\/?$/, "/");
    set('meta[property="og:url"]', "content", url); set('link[rel="canonical"]', "href", url);
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else if (!first.current) window.scrollTo({ top: 0, behavior: "instant" });
    if (!first.current) document.getElementById("main")?.focus({ preventScroll: true });
    first.current = false;
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only z-[60] bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          {services.map((s) => <Route key={s.path} path={s.path} element={<ServicePage key={s.path} path={s.path} />} />)}
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
