import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { slugify } from "../routes.js";
import { art } from "./og-art.mjs";

const read = (file) => readFileSync(file, "utf8");
const site = "https://" + read("CNAME").trim();
const people = JSON.parse(read("people.json"));
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
const template = read("index.html");
const home =
  "Explore AI policy, sponsored bills and campaign contributions across 77 US legislators.";
function page(html, path, slug, title, description) {
  const image = site + "/og/" + slug + ".jpg";
  const tags = [
    "<title>" + escape(title) + "</title>",
    '<link rel="canonical" href="' + site + path + '" />',
    ...Object.entries({
      "og:title": title,
      "og:description": description,
      "og:type": slug === "index" ? "website" : "profile",
      "og:site_name": "Open Legislation",
      "og:url": site + path,
      "og:image": image,
      "og:image:type": "image/jpeg",
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:alt": title,
    }).map(
      ([key, value]) => `<meta property="${key}" content="${escape(value)}" />`,
    ),
    ...Object.entries({
      description,
      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": image,
      "twitter:image:alt": title,
    }).map(
      ([key, value]) => `<meta name="${key}" content="${escape(value)}" />`,
    ),
  ].join("\n    ");
  const marker = "<!-- end social -->";
  const end = html.includes(marker) ? marker : "</title>";
  const result =
    html.slice(0, html.indexOf("<title>")) +
    tags +
    "\n    " +
    marker +
    html.slice(html.indexOf(end) + end.length);
  assert(result.includes(image));
  writeFileSync(
    path.slice(1) + (path.endsWith("/") ? "index.html" : ""),
    result,
  );
}
mkdirSync("og", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const slugs = new Set();
  for (const p of [null, ...people]) {
    const slug = p ? slugify(p.Member) : "index";
    assert(slug && !slugs.has(slug));
    slugs.add(slug);
    const portrait = p
      ? "data:image/jpeg;base64," +
        readFileSync("assets/portraits/" + p.Bioguide + ".jpg").toString(
          "base64",
        )
      : null;
    await tab.setContent(art(p, portrait));
    const fits = await tab.evaluate(async () => {
      await document.fonts.ready;
      const rect = (sel) => document.querySelector(sel).getBoundingClientRect();
      return (
        rect(".summary").bottom < rect("footer").top &&
        [...document.images].every((i) => i.naturalWidth > 0) &&
        document.querySelector("h1").scrollWidth <= rect("h1").width + 1
      );
    });
    assert(fits, slug);
    await tab.screenshot({ path: "og/" + slug + ".jpg", quality: 89 });
    if (p) {
      const path = "/legislators/" + slug + "/";
      mkdirSync(path.slice(1), { recursive: true });
      page(
        template,
        path,
        slug,
        p.Member + " · Open Legislation",
        p.State +
          " · US " +
          (p.CandidateID.startsWith("S") ? "Senate" : "House") +
          ". Explore " +
          p.Member +
          "’s campaign funding, sponsored bills and public statements.",
      );
    }
  }
  console.log(slugs.size, "social images checked");
} finally {
  await browser.close();
}
page(template, "/", "index", "Open Legislation", home);
page(
  read("report.html"),
  "/report.html",
  "index",
  "TRACE Act and NVIDIA oversight | Campaign finance records",
  home,
);
