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

Local Slidev output (root `dist/`, default base):

```bash
npm run build
```

Production hub + deck under `slides.tousch.eu/chart-skills-talk/`:

```bash
npm run build:site
```

Writes `dist/index.html`, `dist/chart-skills-talk/`, and `dist/_redirects`. See [docs/deployment.md](docs/deployment.md) for Cloudflare and GitHub Actions setup.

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
added 2 packages, and audited 692 packages in 1s

212 packages are looking for funding
  run `npm fund` for details

8 vulnerabilities (4 low, 4 high)

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   playwright-chromium@1.65.1 (install: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
```

Do not run `npm audit fix --force`: it downgrades `@slidev/cli` to 52.18.0, which has more findings, not fewer (see [Audit findings](#audit-findings)). The second command installs Chromium for that Playwright version; on this machine it printed no output (a warm cache is silent; a cold install still ends in a 0 exit). The third writes `slides-export.pdf`:

```
  ●■▲
  Slidev  v53.1.0 

  theme       @slidev/theme-seriph
  ...
  ✓ exported to ./slides-export.pdf
```

## Regenerate the Grammar of Graphics (GoG) chart

```bash
uv run --with-requirements scripts/requirements.txt python scripts/render_gog_chart.py
```

Writes `images/gog-gapminder-2000.png`.

## Audit findings

Slidev 53.1.0 is the newest release. `npm audit` still reports 4 high and 4 low findings, and no Slidev release clears them:

- **High (4 entries, one root cause):** `image-size` 1.2.1 ([GHSA-5p2g-fcmc-qvqq](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq), [GHSA-w3rx-r6r6-pgpr](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr): denial of service on crafted JXL/HEIF/ICNS images), pulled in by `pptxgenjs` 4.0.1, which `@slidev/cli` and `@slidev/client` use for PPTX export. The `@slidev/cli`, `@slidev/client` and `pptxgenjs` entries are that same advisory reported up the chain. The fix is `image-size` 2.0.3, outside `pptxgenjs`'s `^1.2.1` range, so no semver-safe override exists. The `pptxgenjs` dist files never import `image-size`, and the static `dist/` site contains neither package.
- **Low (4 entries, one root cause):** `dompurify` 3.4.15, pinned exactly by `monaco-editor` 0.57.0 (Slidev's in-browser code editor); `@slidev/parser`, `@slidev/types` and `monaco-editor` are that same chain. The advisories need an `IN_PLACE`, `SAFE_FOR_TEMPLATES` or XHTML sanitizer mode applied to attacker-controlled HTML. This deck has no Monaco code blocks, and the static `dist/` site contains no `dompurify` or Monaco code.
