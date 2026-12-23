// Writes a real HTML file for every route (so search engines and link previews see each page),
// plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { notFound, render, routes, site } from "../dist-ssr/entry-server.js";

const tpl = readFileSync("dist/index.html", "utf8");
const url = site.url.replace(/\/$/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const page = (path, m) => tpl
  .replace(/<title>.*?<\/title>/s, () => `<title>${esc(m.title)}</title>`)
  .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, a) => a + esc(m.description))
  .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(m.title))
  .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, (_, a) => a + url + path.replace(/\/?$/, "/"))
  .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);

for (const [path, m] of Object.entries(routes)) {
  const file = path === "/" ? "dist/index.html" : `dist${path}/index.html`;
  mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, page(path, m));
}
writeFileSync("dist/404.html", page("/404", notFound).replace("</title>", '</title>\n    <meta name="robots" content="noindex" />'));
const today = new Date().toISOString().slice(0, 10);
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(routes).map((p) => `  <url><loc>${url}${p.replace(/\/?$/, "/")}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`);
rmSync("dist-ssr", { recursive: true });
console.log(`Prerendered ${Object.keys(routes).length} pages for ${url}`);
if (url.endsWith(".example")) console.warn("NOTE: set VITE_SITE_URL to your real domain before you go live.");
