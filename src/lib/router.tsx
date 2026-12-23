import { useLayoutEffect, useState, type ReactNode } from "react";
import { BrowserRouter, Router, type Navigator } from "react-router-dom";

/**
 * Normal builds use clean URLs (/store-development).
 * The hosted preview build (vite build --mode preview) can only use plain #names,
 * so it maps /portfolio/x#y to #portfolio--x---y. Real deployments never use this.
 */
export const isPreview = import.meta.env.MODE === "preview";
type To = Parameters<Navigator["push"]>[0];
const encode = (to: To) => {
  const o = typeof to === "string" ? { pathname: to.split("#")[0], hash: to.includes("#") ? "#" + to.split("#")[1] : "" } : to;
  const p = (o.pathname ?? "/").replace(/^\//, "").replace(/\//g, "--") || "home";
  return "#" + p + (o.hash ? "---" + o.hash.slice(1) : "");
};
const read = () => {
  const [p, h] = window.location.hash.slice(1).split("---");
  return { pathname: "/" + (p === "home" || !p ? "" : p.replace(/--/g, "/")), hash: h ? "#" + h : "", search: "" };
};
function PreviewRouter({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(() => ({ ...read(), state: null as unknown, key: "0" }));
  useLayoutEffect(() => {
    const on = () => setLoc((l) => ({ ...read(), state: pending.take(), key: String(+l.key + 1) }));
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return <Router location={loc} navigator={nav}>{children}</Router>;
}
const pending = { v: null as unknown, take() { const v = this.v; this.v = null; return v; } };
const go = (to: To, state?: unknown) => {
  pending.v = state ?? null;
  if (window.location.hash === encode(to)) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else window.location.hash = encode(to);
};
const nav: Navigator = { createHref: encode, push: go, replace: go, go: (n) => window.history.go(n) };

export const AppRouter = ({ children }: { children: ReactNode }) =>
  isPreview ? <PreviewRouter>{children}</PreviewRouter> : <BrowserRouter>{children}</BrowserRouter>;
