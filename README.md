# Chart skills talk (Slidev)

Slidev source for Anne-Marie Tousch's **Compute! Paris 2026** talk, *Open Data Visualisation is Beautiful with Altair*: a short primer on data-visualisation practice, the Grammar of Graphics, and a demo of agent skills for charting.

- **Talk page:** [pretalx.com/compute-paris-2026/talk/RGZ7QL](https://pretalx.com/compute-paris-2026/talk/RGZ7QL/)
- **Video / recording:** not linked from the repo yet (add a URL here when the organisers publish one)

## Related repositories

| Repo | Role |
|------|------|
| [annemariet/chart-skills](https://github.com/annemariet/chart-skills) | Agent skills for building charts with intent |
| [annemariet/chart-skills-lab](https://github.com/annemariet/chart-skills-lab) | Demo notebook and `--demo` setup used in the talk |
| [annemariet/chart-skills-talk](https://github.com/annemariet/chart-skills-talk) | This Slidev deck |

Workshop source material also lives in the public [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course) repository.

## Licence

Repository code is proposed under the [MIT License](LICENSE) (Anne-Marie Tousch, 2026). Bundled images and downloaded datasets may need separate attribution; see [ATTRIBUTION.md](ATTRIBUTION.md).

## Requirements

- Node.js 20+ (for Slidev 53)
- Optional: [uv](https://docs.astral.sh/uv/) to regenerate the Gapminder chart PNG

## Run from a fresh clone

```bash
git clone https://github.com/annemariet/chart-skills-talk.git
cd chart-skills-talk
npm install
npm run dev
```

Success: Slidev prints a local URL (default [http://localhost:3030](http://localhost:3030)) and opens the deck in your browser.

## Build static site

```bash
npm run build
```

Success: `dist/` is created and the command ends with `built in …` with exit code 0. `node_modules/` and `dist/` are gitignored and should not be committed.

## Export PDF

`npm run export` runs `slidev export --per-slide` so page numbers in `global-bottom.vue` stay correct.

From a fresh clone, after `npm install`:

```bash
npm install --no-save playwright-chromium
npx playwright install chromium
npm run export
```

Success: `slides-export.pdf` appears in the repo root (gitignored).

## Regenerate the Grammar of Graphics (GoG) chart

```bash
uv run --with-requirements scripts/requirements.txt python scripts/render_gog_chart.py
```

Success: `images/gog-gapminder-2000.png` is updated (Gapminder data is downloaded at run time via `vega_datasets`, not stored in git).

## Audit findings (npm)

Slidev 53.1.0 is the newest release. `npm audit` still reports 4 high and 4 low findings, and no Slidev release clears them:

- **High (4 entries, one root cause):** `image-size` 1.2.1 ([GHSA-5p2g-fcmc-qvqq](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq), [GHSA-w3rx-r6r6-pgpr](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr): denial of service on crafted JXL/HEIF/ICNS images), pulled in by `pptxgenjs` 4.0.1, which `@slidev/cli` and `@slidev/client` use for PPTX export. The fix is `image-size` 2.0.3, outside `pptxgenjs`'s `^1.2.1` range, so no semver-safe override exists. The `pptxgenjs` dist files never import `image-size`, and the static `dist/` site contains neither package.
- **Low (4 entries, one root cause):** `dompurify` 3.4.15, pinned exactly by `monaco-editor` 0.57.0 (Slidev's in-browser code editor). This deck has no Monaco code blocks, and the static `dist/` site contains no `dompurify` or Monaco code.

Do not run `npm audit fix --force`: it downgrades `@slidev/cli` and increases audit noise.