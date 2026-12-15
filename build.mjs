/* Build step for zoezhouyt.com.
 *
 * The site is static HTML with no framework and no deploy-time build: Vercel
 * serves the files in this repository as they are. This script is run by hand
 * and its output is committed, so the content lives in one place without the
 * page paying for a toolchain.
 *
 *   node build.mjs
 *
 * It reads content/experiences.json and content/case-studies/*.json and writes:
 *   - the flight plan, spliced into index.html between the flight-plan markers
 *   - work/<slug>/index.html for every case study
 *   - sitemap.xml, listing only the routes that are indexable
 *
 * Section bodies are authored HTML: paragraphs split on a blank line, inline
 * markup passes through. editorTodo is never rendered to a visitor.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SITE = "https://zoezhouyt.com";
const read = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (body) =>
  String(body || "").trim().split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${p.trim()}</p>`).join("\n");
const written = [];
function out(rel, text) {
  const abs = join(ROOT, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text, "utf8");
  written.push(rel);
}

/* ---------- shared pieces ---------- */

function plate(img, kind) {
  // An empty slot is a plain block. It used to print the filename it wanted and
  // a line about what belonged there, which was useful while shooting and reads
  // as unfinished scaffolding to anyone else. The filenames live in
  // assets/photos/flightplan/README.md instead.
  return (
    `<span class="shot shot-${kind}"><span class="shot-in">` +
    `<img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy" decoding="async">` +
    `</span></span>`
  );
}
const plates = (images, kind = "x") =>
  !images || !images.length ? "" : `\n<div class="plates">\n${images.map((i) => plate(i, kind)).join("\n")}\n</div>`;

// A horizontal strip of photographs, scrolled rather than cropped to a grid:
// each frame keeps its own proportions at one shared height, so a portrait shot
// simply sits narrower beside the landscape ones. The track is focusable and
// labelled because a scrolling region a keyboard can reach has to be reachable
// by keyboard, and width/height on every image keep the row from reflowing as
// the files arrive.
function reel(images, label) {
  if (!images || !images.length) return "";
  const frames = images
    .map(
      (i) =>
        `  <li><img src="${esc(i.src)}" alt="${esc(i.alt)}"` +
        (i.w && i.h ? ` width="${i.w}" height="${i.h}"` : "") +
        ` loading="lazy" decoding="async"></li>`
    )
    .join("\n");
  return (
    `\n<div class="reel">\n` +
    `<ul class="reel-track" tabindex="0" role="group" aria-label="${esc(label || "Photographs")}">\n` +
    `${frames}\n</ul>\n</div>`
  );
}

let studies = [];
function labelFor(l) {
  const m = !l.external && /^\/work\/([a-z-]+)$/.exec(l.href);
  const cs = m && studies.find((c) => c.slug === m[1]);
  return cs && cs.status === "draft" ? "Case study in progress" : l.label;
}
const link = (l) =>
  `<a class="cta${l.external ? " out" : ""}" href="${esc(l.href)}"` +
  (l.external ? ' rel="noopener noreferrer"' : "") +
  `>${esc(labelFor(l))}</a>`;

/* ---------- the flight plan ---------- */

function body(xp) {
  const hs = (xp.highlights || [])
    .map((h) => `<h5>${esc(h.heading)}</h5>\n${paras(h.body)}`)
    .join("\n");
  return `${hs}${plates(xp.images)}`;
}

// <details name> gives an accordion with no script; the fallback in index.html
// closes the others where the browser does not support the attribute. The
// summary is the control, so it carries the expanded state for free.
function fold(id, inner, label) {
  const head = label
    ? `<b>${esc(label.heading)}</b>${label.note ? `<span>${esc(label.note)}</span>` : ""}`
    : `<span class="xp-toggle"></span>`;
  return (
    `<details class="fold${label ? "" : " plain"}" name="flight-plan" id="more-${esc(id)}">\n` +
    `<summary>${head}</summary>\n` +
    `<div class="fold-body">\n${inner}\n</div>\n</details>`
  );
}

function row(xp) {
  const parts = [];
  parts.push(
    `<article class="xp" id="experience-${esc(xp.id)}" data-category="${esc(xp.category || "")}"` +
      ` data-span="${esc(xp.span || "")}">`
  );
  parts.push(`<span class="tl-dot" aria-hidden="true"></span>`);
  parts.push(`<div class="xp-grid">`);
  if (xp.thumbnail) {
    // a mark drawn in black ink needs a light-ink copy, or it vanishes on the
    // dark page. The coloured parts of it are the same file in both.
    const img =
      `<img class="mark" src="${esc(xp.thumbnail.src)}" alt="${esc(xp.thumbnail.alt)}"` +
      ` loading="lazy" decoding="async">`;
    parts.push(
      xp.thumbnail.dark
        ? `<picture class="markwrap">` +
          `<source srcset="${esc(xp.thumbnail.dark)}" media="(prefers-color-scheme: dark)">` +
          `${img}</picture>`
        : img
    );
  }
  // where there is a live site, the name is the way to it: a title a reader
  // already wants to click should not sit next to a second control that does
  // the same thing
  const site = (xp.links || []).find((l) => l.external);
  parts.push(
    site
      ? `<h4><a href="${esc(site.href)}" rel="noopener noreferrer">${esc(xp.title)}</a></h4>`
      : `<h4>${esc(xp.title)}</h4>`
  );
  // the category groups the work for the drawing; it is not printed on the entry
  parts.push(`<p class="xp-meta">${esc(xp.role)} &middot; ${esc(xp.dates || xp.year)}</p>`);
  parts.push(`<p class="xp-sum">${xp.summary}</p>`);
  // photographs sit in the open, above the controls rather than behind one: a
  // reader should see the work without being asked to expand anything first.
  // The fold below still holds the writing.
  parts.push(reel(xp.reel, xp.reelLabel));
  const rest = (xp.links || []).filter((l) => l !== site);
  if (rest.length) {
    parts.push(`<p class="xp-links">${rest.map(link).join("")}</p>`);
  }
  if (xp.groups && xp.groups.length) {
    // one disclosure per sub-project, so a reader does not have to open both to find either
    parts.push(`<div class="xp-groups">`);
    for (const g of xp.groups) {
      const when = g.dates ? `<p class="when">${esc(g.dates)}</p>\n` : "";
      parts.push(fold(`${xp.id}-${g.id}`, `${when}${paras(g.body)}${plates(g.images)}`, g));
    }
    parts.push(`</div>`);
  } else if (xp.expandable) {
    parts.push(fold(xp.id, body(xp)));
  }
  parts.push(`</div>`, `</article>`);
  return parts.join("\n");
}

function flightPlan(data) {
  const years = [...new Set(data.experiences.map((x) => x.year))].sort((a, b) => b - a);
  return years
    .map((y) => {
      const rows = data.experiences
        .filter((x) => x.year === y)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map(row)
        .join("\n\n");
      const rx = (data.yearOffsets && data.yearOffsets[y]) || "7.5rem";
      return (
        `<section class="tl-group" style="--rx: ${rx}" aria-labelledby="year-${y}">\n` +
        `<div class="tl-when"><span class="tl-mo" aria-hidden="true"></span>` +
        `<h3 class="tl-yr" id="year-${y}">${y}</h3></div>\n` +
        `<div class="tl-rows">\n\n${rows}\n\n</div>\n</section>`
      );
    })
    .join("\n\n");
}

/* ---------- case studies ---------- */

function casePage(cs) {
  const live = (cs.sections || []).filter((s) => String(s.body || "").trim());
  const pending = (cs.sections || []).some((s) => s.editorTodo);
  const indexable = cs.status !== "draft";
  const url = `${SITE}/work/${cs.slug}`;
  const sections = live
    .map(
      (s) =>
        `  <section class="cs" id="${esc(s.id)}">\n    <h2>${esc(s.heading)}</h2>\n` +
        paras(s.body).split("\n").map((l) => `    ${l}`).join("\n") +
        `${s.media ? plates(s.media) : ""}\n  </section>`
    )
    .join("\n\n");
  const related = (cs.related || [])
    .map(
      (r) =>
        `      <li><a href="${esc(r.href)}">${esc(r.label)}</a>${r.note ? `<span>${esc(r.note)}</span>` : ""}</li>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(cs.title)} &middot; Zoe Zhou</title>
<meta name="description" content="${esc(cs.description)}">
${indexable ? "" : '<meta name="robots" content="noindex">\n'}<meta name="theme-color" content="#fbfbfa" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#191817" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Zoe Zhou">
<meta property="og:title" content="${esc(cs.title)} &middot; Zoe Zhou">
<meta property="og:description" content="${esc(cs.description)}">
<meta name="twitter:card" content="summary">
<link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/work.css">
</head>
<body>
<main class="wrap">
  <a class="back" href="/#experience-${esc(cs.experienceId)}">&larr; Flight plan</a>

  <header class="hero">
    <p class="kicker">${esc(cs.kicker)} &middot; ${cs.year}</p>
    <h1>${esc(cs.title)}</h1>
    <p class="sub">${cs.subtitle}</p>
    <dl class="facts">
      <dt>Role</dt><dd>${esc(cs.role)}</dd>
      <dt>When</dt><dd>${esc(cs.timeframe)}</dd>
    </dl>
${cs.links && cs.links.length ? `    <p class="xp-links">${cs.links.map(link).join("")}</p>\n` : ""}${
    cs.hero ? `    ${plate(cs.hero, "x")}\n` : ""
  }  </header>

${sections}

${
  pending
    ? `  <p class="wip">This case study is still being written. What is above is the whole of what is\n  claimed so far; the sections still to come are the detail, not a different story.</p>\n`
    : ""
}${
    related
      ? `  <nav class="related" aria-label="Related work">\n    <h2>Related</h2>\n    <ul>\n${related}\n    </ul>\n  </nav>\n`
      : ""
  }
  <footer class="end">
    <a href="/#flight-plan">Back to the flight plan</a>
    <a href="https://calendly.com/zoezhou0912/call-with-zoe" rel="noopener noreferrer">Book a call</a>
    <a href="/#contact">Contact</a>
    <a href="https://www.linkedin.com/in/zoezhouyt912/" rel="noopener noreferrer">LinkedIn</a>
  </footer>
</main>
</body>
</html>
`;
}

/* ---------- the work index ---------- */

function workIndex(list) {
  const rows = list
    .map((cs) => {
      const draft = cs.status === "draft";
      return (
        `    <li>\n` +
        `      <a href="/work/${esc(cs.slug)}">\n` +
        `        <h2>${esc(cs.title)}${draft ? ' <span class="tag">In progress</span>' : ""}</h2>\n` +
        `        <p class="sub">${cs.subtitle}</p>\n` +
        `        <p class="meta">${esc(cs.role)} &middot; ${esc(cs.timeframe)}</p>\n` +
        `      </a>\n    </li>`
      );
    })
    .join("\n");
  const url = `${SITE}/work`;
  const desc =
    "Case studies on the learning tools and learning environments Zoe Zhou has built: " +
    list.map((c) => c.title).join(", ") + ".";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Work &middot; Zoe Zhou</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#fbfbfa" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#191817" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Zoe Zhou">
<meta property="og:title" content="Work &middot; Zoe Zhou">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/work.css">
</head>
<body>
<main class="wrap">
  <a class="back" href="/">&larr; Zoe Zhou</a>

  <header class="hero">
    <p class="kicker">Work</p>
    <h1>Four things I built, and what each one does not yet prove.</h1>
    <p class="sub">None of these ships as a demo you can click through today, so each is
    written up instead: the problem, the decision, what exists, and the evidence with its
    limits named. They sit on the flight plan too, in date order.</p>
  </header>

  <ul class="worklist">
${rows}
  </ul>

  <footer class="end">
    <a href="/#flight-plan">Flight plan</a>
    <a href="https://calendly.com/zoezhou0912/call-with-zoe" rel="noopener noreferrer">Book a call</a>
    <a href="/#contact">Contact</a>
    <a href="https://www.linkedin.com/in/zoezhouyt912/" rel="noopener noreferrer">LinkedIn</a>
  </footer>
</main>
</body>
</html>
`;
}

/* ---------- run ---------- */

studies = readdirSync(join(ROOT, "content/case-studies"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => read(join("content/case-studies", f)))
  .sort((a, b) => (a.order || 99) - (b.order || 99) || a.slug.localeCompare(b.slug));

const data = read("content/experiences.json");
const marker = [/<!-- flight-plan:start -->/, /<!-- flight-plan:end -->/];
let index = readFileSync(join(ROOT, "index.html"), "utf8");
const a = index.search(marker[0]);
const b = index.search(marker[1]);
if (a < 0 || b < 0) throw new Error("index.html is missing the flight-plan markers");
index =
  index.slice(0, a) +
  `<!-- flight-plan:start -->\n<!-- Generated by build.mjs from content/experiences.json. Do not edit by hand. -->\n\n` +
  flightPlan(data) +
  `\n\n` +
  index.slice(b);
// the atlas reads the same table, so the page and the drawing cannot disagree
const catJson = JSON.stringify(data.categories || {}, null, 2)
  .split("\n")
  .map((l, i) => (i ? "  " + l : l))
  .join("\n");
index = index.replace(
  /(\/\* categories:start \*\/\n)[\s\S]*?(\n\s*\/\* categories:end \*\/)/,
  (_m, a2, b2) => `${a2}  var CATEGORIES = ${catJson};${b2}`
);
out("index.html", index);

for (const cs of studies) out(`work/${cs.slug}/index.html`, casePage(cs));
out("work/index.html", workIndex(studies));

const routes = ["/", "/work", ...studies.filter((c) => c.status !== "draft").map((c) => `/work/${c.slug}`)];
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    routes.map((r) => `  <url><loc>${SITE}${r === "/" ? "/" : r}</loc></url>`).join("\n") +
    `\n</urlset>\n`
);

console.log("wrote:\n  " + written.join("\n  "));
const todos = studies.flatMap((c) =>
  (c.sections || []).filter((s) => s.editorTodo).map((s) => `  ${c.slug} / ${s.id}: ${s.editorTodo}`)
);
const xpTodos = data.experiences.filter((x) => x.editorTodo).map((x) => `  flight plan / ${x.id}: ${x.editorTodo}`);
console.log(`\n${todos.length + xpTodos.length} open content TODOs:\n` + [...xpTodos, ...todos].join("\n"));
