# Chart skills talk (Slidev)

Slidev source for Anne-Marie Tousch's **Compute! Paris 2026** talk, *Open Data Visualisation is Beautiful with Altair*: a short primer on data-visualisation practice, the Grammar of Graphics, and a demo of agent skills for charting.

- **Talk page:** [pretalx.com/compute-paris-2026/talk/RGZ7QL](https://pretalx.com/compute-paris-2026/talk/RGZ7QL/)
- **Video / recording:** not linked from the repo yet (add a URL here when the organisers publish one)

## Related repositories

| Repo | Role |
|------|------|
| [annemariet/chart-skills](https://github.com/annemariet/chart-skills) | Agent skills for building charts with intent |
| [annemariet/chart-skills-lab](https://github.com/annemariet/chart-skills-lab) | Eval harness and demo protocol for the talk |
| [annemariet/chart-skills-talk](https://github.com/annemariet/chart-skills-talk) | This Slidev deck |

Workshop source material also lives in the public [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course) repository.

## Licence

Repository code is released under the [MIT License](LICENSE) (Anne-Marie Tousch, 2026). Bundled images and downloaded datasets may need separate attribution; see [ATTRIBUTION.md](ATTRIBUTION.md).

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

Local Slidev output (root `dist/`, default base):

```bash
npm run build
```

Success: `dist/` is created and the command ends with `built in …` with exit code 0. `node_modules/` and `dist/` are gitignored and should not be committed.

Production hub + deck under `slides.tousch.eu/chart-skills-talk/`:

```bash
npm run build:site
```

Writes `dist/index.html`, `dist/chart-skills-talk/`, and generated `worker/deck-slugs.mjs`. See [docs/deployment.md](docs/deployment.md) for Cloudflare and GitHub Actions setup.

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