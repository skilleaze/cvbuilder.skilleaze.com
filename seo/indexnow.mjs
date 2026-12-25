// Send changed addresses to Bing (and other IndexNow engines). Google does not use IndexNow.
// Run after a publish:  node seo/indexnow.mjs /dubai/cv-maker /about   (or with no paths: every URL in the sitemaps)
import fs from "node:fs";
const SITE = "https://cvbuilder.skilleaze.com", HOST = "cvbuilder.skilleaze.com";
const KEY = "988ad13be2834a64b1f4ff6b78cc4de6"; // key file: /988ad13be2834a64b1f4ff6b78cc4de6.txt
let urls = process.argv.slice(2).map((p) => (p.startsWith("http") ? p : SITE + p));
if (!urls.length) for (const f of ["sitemap.xml", "sitemap-guides.xml", "dist/sitemap-cities.xml"]) if (fs.existsSync(f)) urls.push(...[...fs.readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
urls = [...new Set(urls)].slice(0, 10000);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }) });
console.log(`IndexNow: sent ${urls.length} URLs, status ${r.status}`);
