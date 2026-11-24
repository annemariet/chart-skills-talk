# Chart skills talk

Slidev deck for Anne-Marie Tousch's Compute talk on chart skills.

## Install

```bash
npm install
```

## Dev

```bash
npm run dev
```

Opens the deck in the browser (default http://localhost:3030).

## Build

```bash
npm run build
```

Writes a static site to `dist/`.

## Export PDF

`npm run export` runs `slidev export --per-slide` so the page numbers in `global-bottom.vue` are correct, and writes `slides-export.pdf`. Slidev's PDF export needs the `playwright-chromium` package *and* a Chromium download. The package is a peer dependency, not listed in `package.json`. Its npm install script is also blocked by npm's `allowScripts` prompt, so the browser must be installed in a separate step.

From a fresh clone, after `npm install`:

```bash
npm install --no-save playwright-chromium
npx playwright install chromium
npm run export
```

The first command adds the package and warns that `playwright-chromium@1.65.1` has an install script not yet covered by `allowScripts` (so the browser is not downloaded in that step):

```
added 2 packages, and audited 678 packages in 1s

10 vulnerabilities (3 low, 3 moderate, 4 high)

To address all issues, run:
  npm audit fix --force

Run `npm audit` for details.
npm warn install-scripts 2 packages have install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
npm warn install-scripts   playwright-chromium@1.65.1 (install: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
```

Do not run `npm audit fix --force`. The second command installs Chromium for that Playwright version; on this machine it printed no output (a warm cache is silent; a cold install still ends in a 0 exit). The third writes `slides-export.pdf`:

```
  ●■▲
  Slidev  v52.15.2 

  theme       @slidev/theme-seriph
  ...
  ✓ exported to ./slides-export.pdf
```

## Regenerate the Grammar of Graphics (GoG) chart

```bash
uv run --with-requirements scripts/requirements.txt python scripts/render_gog_chart.py
```

Writes `images/gog-gapminder-2000.png`.
