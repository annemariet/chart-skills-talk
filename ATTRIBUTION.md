# Attribution and third-party content

Slide **code** (Slidev deck, layouts, scripts) is under the repository [LICENSE](LICENSE) unless noted below.

## Data used at render time (not bundled)

| Data | How it is used | Licence / source |
|------|----------------|------------------|
| Gapminder subset | Downloaded by `vega_datasets` when you run `scripts/render_gog_chart.py` | [Vega datasets](https://github.com/vega/vega-datasets) (see upstream terms) |

This deck does **not** ship Open Food Facts data. The live demo uses [chart-skills-lab](https://github.com/annemariet/chart-skills-lab).

## Bundled slide images

Many figures come from [annemariet/dataviz-course](https://github.com/annemariet/dataviz-course) (workshop materials). That repository uses a custom licence; respect its terms when reusing those assets outside this deck.

| File | Credit (as on slides or source) |
|------|----------------------------------|
| `images/datasaurus-dozen-identical-stats.png` | Datasaurus (Matejka & Fitzmaurice, 2017) |
| `images/expressiveness-types-and-effectiveness-ranks.png` | Figure 5.1, Munzner, *Visualization Analysis and Design* (2014) |
| `images/preattentive-attributes-examples.png` | [Storytelling with Data](http://www.storytellingwithdata.com/book/downloads) |
| `images/bad-chart-french-tv-*.png`, `images/bad-chart-fox-news-economic.png`, `images/bad-charts-pie-rounding.png` | Examples of misleading charts in the wild (news / TV screenshots; review before reuse outside criticism or education) |
| `images/portrait-andrew-gelman.gif`, `images/portrait-antony-unwin.jpeg` | Public portraits of cited researchers |
| `images/gog-gapminder-2000.png` | Generated from Gapminder via Altair (see script) |

If you redistribute slide images separately from this deck, check each source for permission.

## npm dependencies

Slidev, Vue, and other npm packages are licensed under their respective SPDX identifiers in `package-lock.json`.