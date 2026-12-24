// Writes one complete HTML file per route, plus the sitemap, into backend/build.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const outDir = path.resolve("backend/build");
const { renderAllPages, sitemapUrls } = await import(pathToFileURL(path.resolve(".ssr/entry-server.js")).href);

const template = await readFile(path.join(outDir, "index.html"), "utf8");
if (!/gtag\/js\?id=G-\w+/.test(template)) throw new Error("Set VITE_GA_ID in .env.local before building.");
const fonts = (await readdir(path.join(outDir, "assets"))).filter((file) => file.endsWith(".woff2"));
const preloads = fonts
  .map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`)
  .join("\n    ");

for (const { path: route, head, body } of await renderAllPages()) {
  const html = template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => `${head}\n    ${preloads}`)
    .replace("<!--app-->", () => body);
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  await writeFile(path.join(outDir, file), html);
  console.log(`pre-rendered ${route} -> ${file}`);
}

const urls = sitemapUrls().map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile(
  path.join(outDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
