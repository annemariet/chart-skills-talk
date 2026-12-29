import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const deckSlug = "chart-skills-talk";
const base = `/${deckSlug}/`;

function fail(message) {
  console.error(`verify-dist: ${message}`);
  process.exit(1);
}

const indexPath = path.join(dist, "index.html");
const deckIndexPath = path.join(dist, deckSlug, "index.html");

if (!fs.existsSync(indexPath)) fail("missing dist/index.html");
if (!fs.existsSync(deckIndexPath)) fail(`missing dist/${deckSlug}/index.html`);

const hubHtml = fs.readFileSync(indexPath, "utf8");
const manifestPath = path.join(root, "hub", "decks.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
for (const category of manifest.categories) {
  const heading = `id="cat-${category.id}"`;
  if (category.decks.length > 0 && !hubHtml.includes(heading)) {
    fail(`hub index missing category heading for ${category.id}`);
  }
  if (category.decks.length === 0 && hubHtml.includes(heading)) {
    fail(`hub index shows empty category ${category.id}`);
  }
}
if (!hubHtml.includes("anne-marie.tousch.eu")) {
  fail("hub index missing link back to main site");
}
if (!fs.existsSync(path.join(dist, "hub.css"))) {
  fail("missing dist/hub.css");
}
if (!hubHtml.includes(`href="/${deckSlug}/"`)) {
  fail("hub index missing deck link");
}

const deckHtml = fs.readFileSync(deckIndexPath, "utf8");
if (!deckHtml.includes(`${base}assets/`)) {
  fail("deck index.html missing base-prefixed asset URLs");
}
const jsMatch = deckHtml.match(new RegExp(`${base.replace(/\//g, "\\/")}assets\\/index-[A-Za-z0-9_-]+\\.js`));
if (!jsMatch) fail("deck index.html missing main JS bundle reference");

const deckSlugsPath = path.join(root, "worker", "deck-slugs.mjs");
if (!fs.existsSync(deckSlugsPath)) fail("missing worker/deck-slugs.mjs (run build:site)");
if (!fs.readFileSync(deckSlugsPath, "utf8").includes(`"${deckSlug}"`)) {
  fail("worker/deck-slugs.mjs missing deck slug");
}

const wranglerPath = path.join(root, "wrangler.jsonc");
const wranglerText = fs.readFileSync(wranglerPath, "utf8");
if (!wranglerText.includes('"workers_dev": false')) {
  fail("wrangler.jsonc must set workers_dev to false");
}
if (!wranglerText.includes('"preview_urls": false')) {
  fail("wrangler.jsonc must set preview_urls to false");
}

const workerPath = path.join(root, "worker", "index.mjs");
const workerSource = fs.readFileSync(workerPath, "utf8");
for (const header of [
  "X-Content-Type-Options",
  "Referrer-Policy",
  "Content-Security-Policy",
  "frame-ancestors 'none'",
]) {
  if (!workerSource.includes(header)) {
    fail(`worker/index.mjs missing security header config: ${header}`);
  }
}

const slugs = manifest.categories.flatMap((c) => c.decks.map((d) => d.slug));
for (const slug of slugs) {
  const deckDir = path.join(dist, slug);
  if (!fs.statSync(deckDir).isDirectory()) fail(`missing dist/${slug}/`);
  const assetsDir = path.join(deckDir, "assets");
  if (!fs.existsSync(assetsDir)) fail(`missing dist/${slug}/assets/`);
}

console.log("verify-dist: OK");