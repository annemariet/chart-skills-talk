#!/usr/bin/env python3
"""Render the first Altair example from dataviz-course notebooks/02_gog_altair.py.

The chart construction is the Gapminder 2000 scatter in that notebook
(mark_point, fertility × life expectancy, color by region). The region
labels and data load follow the same notebook cells.

Run from the repo root:

    uv run --with-requirements scripts/requirements.txt python scripts/render_gog_chart.py
"""

from __future__ import annotations

from pathlib import Path

import altair as alt
from vega_datasets import data as vega_data

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "images" / "gog-gapminder-2000.png"

# Data load and region mapping: notebooks/02_gog_altair.py (gapminder cell)
gapminder = vega_data.gapminder()
region_names = {
    0: "South Asia",
    1: "Europe & Central Asia",
    2: "Sub-Saharan Africa",
    3: "Americas",
    4: "East Asia & Pacific",
    5: "Middle East & N. Africa",
}
gapminder["region"] = gapminder["cluster"].map(region_names)

# Chart construction: first Altair example in that notebook (cleaned for the slide)
#region chart
gm2000 = gapminder[gapminder["year"] == 2000]
chart = alt.Chart(gm2000).mark_point(
    filled=True
).encode(
    x="fertility:Q",
    y="life_expect:Q",
    color="region:N",
)
#endregion

# Legend, axis, and point sizes for a projector; kept out of the slide snippet
chart = chart.configure_legend(
    labelFontSize=16,
    titleFontSize=18,
    symbolSize=200,
    labelLimit=0,
).configure_axis(
    labelFontSize=16,
    titleFontSize=18,
).configure_point(
    size=90,
)

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
# Scale up so the PNG is sharp on a 16:9 slide
chart.save(str(OUTPUT), ppi=200)
print(f"wrote {OUTPUT} ({OUTPUT.stat().st_size} bytes)")
