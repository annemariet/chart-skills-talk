# Attribution and third-party content

Slide **code** (Slidev deck, layouts, scripts) is under the repository [LICENSE](LICENSE) unless noted below.

The MIT licence does not grant rights to third-party images in this deck (television and news screenshots, researcher portraits, the Munzner figure, and other figures listed below); those remain with their respective owners.

## Data used at render time (not bundled)

| Data | How it is used | Licence / source |
|------|----------------|------------------|
| Gapminder subset | Downloaded by `vega_datasets` when you run `scripts/render_gog_chart.py` | [Vega datasets](https://github.com/vega/vega-datasets) (see upstream terms) |

This deck does **not** ship Open Food Facts data. The live demo uses [chart-skills-lab](https://github.com/annemariet/chart-skills-lab).

## Bundled slide images (all 16 referenced in `slides.md`)

Most figures were copied from the public [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course) workshop deck (`slides/session1_principles.md` and related assets). That repository uses its own licence; respect it when reusing assets outside this talk.

| File | Source |
|------|--------|
| `images/bad-chart-french-tv-pie.png` | Television screenshot; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream capture source needed. |
| `images/bad-chart-fox-news-economic.png` | News broadcast screenshot (Fox News economic chart, as discussed in dataviz-course). Bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream capture source needed. |
| `images/bad-charts-pie-rounding.png` | Chart example bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/bad-chart-french-tv-bars.png` | Television screenshot; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream capture source needed. |
| `images/datasaurus-dozen-identical-stats.png` | Datasaurus (Matejka & Fitzmaurice, 2017); credited on the slide footer. Bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). |
| `images/portrait-andrew-gelman.gif` | Portrait of Andrew Gelman (cited on `slides.md` with Gelman & Unwin, 2013). Original photo source needed. |
| `images/portrait-antony-unwin.jpeg` | Portrait of Antony Unwin (same citation). Original photo source needed. |
| `images/oysters-explore.jpg` | Illustration on the Explore column; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/pearl-explain.jpg` | Illustration on the Explain column; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/preattentive-attributes-examples.png` | [Storytelling with Data book downloads](http://www.storytellingwithdata.com/book/downloads) (also cited on the slide). Bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). |
| `images/expressiveness-types-and-effectiveness-ranks.png` | Figure 5.1, Tamara Munzner, *Visualization Analysis and Design* (2014); slide caption. Copy from [dataviz-course `notebooks/public/expressiveness-types-and-effectiveness-ranks.png`](https://github.com/annemariet/dataviz-course/blob/main/notebooks/public/expressiveness-types-and-effectiveness-ranks.png). |
| `images/line-chart-bad-before-redesign.png` | Decluttered-line-chart example (before); bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/line-chart-good-after-redesign.png` | Same example (after redesign); bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/label-axes.jpg` | Axis-labelling example; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/truncated-baseline.png` | Truncated-baseline example; bundled via [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course). Upstream source needed. |
| `images/gog-gapminder-2000.png` | Rendered by `scripts/render_gog_chart.py` from Gapminder data via `vega_datasets` (not stored in git as data). |

If you redistribute slide images separately from this deck, check each source for permission.

## npm dependencies

Slidev, Vue, and other npm packages are licensed under their respective SPDX identifiers in `package-lock.json`.