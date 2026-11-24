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

```bash
npm run export
```

Needs a Playwright Chromium install (`npx playwright-core install chromium`). Uses `--per-slide` so the page numbers in `global-bottom.vue` are correct. Writes `slides-export.pdf`.

## Regenerate the Grammar of Graphics chart

```bash
uv run --with-requirements scripts/requirements.txt python scripts/render_gog_chart.py
```

Writes `images/gog-gapminder-2000.png`.
