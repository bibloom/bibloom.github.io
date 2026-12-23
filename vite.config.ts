import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const site = (loadEnv(mode, process.cwd()).VITE_SITE_URL || "https://bibloom.co").replace(/\/$/, "");
  // The hosted preview has no address of its own, so it leaves out canonical and share tags.
  const preview = { name: "preview-html", transformIndexHtml: { order: "post" as const, handler: (h: string) => mode !== "preview" ? h : h
    .replace(/\s*<(?:link rel="canonical"|meta (?:property="og:|name="twitter:))[^>]*>/g, "").replaceAll(" crossorigin", "")
    .replace("<title>Bibloom | Shopify Design, Support & Marketing</title>", `<title>Bibloom website</title><meta name="claude:search" content="A complete multi-page website for Bibloom, a Shopify and e-commerce solutions business. Visitors browse eleven service pages, a filterable portfolio of demonstration projects, about, process and contact pages, and prepare a project enquiry. Deep brown, orange and amber with leaf shapes. Also called an agency website or portfolio site.">`) } };
  return {
    base: mode === "preview" ? "./" : "/",
    plugins: [react(), tailwindcss(), { name: "site-url", transformIndexHtml: { order: "pre", handler: (h: string) => h.replaceAll("%SITE%", site) } }, preview],
    build: mode === "preview" ? { outDir: "dist-preview" } : {},
  };
});
