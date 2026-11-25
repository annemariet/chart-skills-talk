---
theme: seriph
title: Open Data Visualisation is Beautiful with Altair
info: |
  Compute talk on chart skills
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
transition: slide-left
mdc: true
colorSchema: light
showSlideNumber: true
layout: cover
background: /hero-atmosphere.jpg
---

# Open Data Visualisation is Beautiful with Altair

<p class="title-meta">
<span class="title-speaker">Anne-Marie Tousch</span>
<span class="title-event">Compute! Paris, November 26th, 2026</span>
</p>

---

# Bad charts are everywhere

We may see charts like these less often now, thanks to agents.

<div class="grid grid-cols-2 gap-3 mt-2">
<div class="text-center">
<img src="/images/bad-chart-french-tv-pie.png" class="mx-auto w-full" style="max-height:150px; object-fit:contain" />
</div>
<div class="text-center">
<img src="/images/bad-chart-fox-news-economic.png" class="mx-auto w-full" style="max-height:150px; object-fit:contain" />
</div>
<div class="text-center">
<img src="/images/bad-charts-pie-rounding.png" class="mx-auto w-full" style="max-height:150px; object-fit:contain" />
</div>
<div class="text-center">
<img src="/images/bad-chart-french-tv-bars.png" class="mx-auto w-full" style="max-height:150px; object-fit:contain" />
</div>
</div>

<!--They may be better looking with agents, but we need to develop a critical eye-->

---

# What to expect from this talk

- a primer on datavis best practices
- an intro to the Grammar of Graphics and Altair
- a demo of a skill to build charts with intent


---
layout: one-col-footer
---

<img src="/images/datasaurus-dozen-identical-stats.png" class="w-full" style="max-height: 420px; object-fit: contain;" />

::footer::
Datasaurus (Matejka & Fitzmaurice, 2017)

<!--Why as data scientists, visualizing data is so important-->
---
layout: two-cols-footer
---

# Discovery or Communication?

Two different types of goals.

<div class="flex items-center gap-3 mb-1">
<img src="/images/portrait-andrew-gelman.gif" class="rounded-full" style="height:40px; width:40px; object-fit:cover" />
<img src="/images/portrait-antony-unwin.jpeg" class="rounded-full" style="height:40px; width:40px; object-fit:cover" />
</div>

<!--The first step: know why you are visualizing, define your goal. The difference between explore and exploit has been underlined by 2 researchers in the early 2000s-->

::left::

**Explore** (Discovery)

<img src="/images/oysters-explore.jpg" class="w-full my-1" style="max-height:88px; object-fit:cover" />

Understand your data before you model it.

- Observe **deviation** from expectations
- Overview / check **assumptions**, look for patterns
- Give a sense of the **complexity** of the data
- Flexible displays / interaction

::right::

**Explain** (Communication)

<img src="/images/pearl-explain.jpg" class="w-full my-1" style="max-height:88px; object-fit:cover" />

Communicate what you found to someone else.

- Display a **convincing** pattern
- Share information readily **understandable**
- **Storytelling**
- Attract attention, **stimulate** interest

::footer::

*Gelman & Unwin, "Infovis and Statistical Graphics: Different Goals, Different Looks" (2013), [vis14.pdf](http://www.stat.columbia.edu/~gelman/research/published/vis14.pdf)*

---
layout: one-col-footer
---

# Preattentive attributes

<!--The key element in dataviz is to take advantage of how our visual system works. Our brain is wired to process visual information in different stages. And the power of dataviz, vs text, is that we can process some information even before we think about it.-->

Processed in < 200ms, *before* conscious attention.

<img src="/images/preattentive-attributes-examples.png" class="w-full mt-2" style="max-height:340px; object-fit:contain" />

::footer::

Source: http://www.storytellingwithdata.com/book/downloads

---
layout: center
---

# Channels: effectiveness ranks by attribute type

<!--We can rely on some research to rank attributes. It's fairly noisy, but even then, clear patterns emerge-->

<img src="/images/expressiveness-types-and-effectiveness-ranks.png" class="mx-auto mt-2" style="max-height:400px; object-fit:contain" />

<p class="text-sm text-gray-500 mt-2">(Figure 5.1, Munzner, Visualization Analysis and Design, 2014)</p>

---

# Clutter is your worst enemy

<!-- 
Clutter is any visual element that takes up space but does not increase understanding.
You want people to make no effort to grasp your message.
-->

<div class="grid grid-cols-2 gap-6 mt-4">
<div>

<img src="/images/line-chart-bad-before-redesign.png" class="w-full" style="max-height:200px; object-fit:contain" />

</div>
<div>

<img src="/images/line-chart-good-after-redesign.png" class="w-full" style="max-height:200px; object-fit:contain" />

</div>
</div>

---
layout: two-cols-header
---

# Be honest, show rigor

::left::

- Check the data
- Label axes
- Include units
- Check the lie factor, keep your geometry in check
- Include your sources
- Include a baseline

::right::

<img src="/images/label-axes.jpg" class="w-full" style="max-height:180px; object-fit:contain" />

<img src="/images/truncated-baseline.png" class="w-full mt-2" style="max-height:180px; object-fit:contain" />

<!--As data scientists and engineers, we have to be examples in rigor.-->

---

# How vocabulary maps across frameworks

The Grammar of Graphics (GoG) formalizes the structure of data charts.

| Munzner | GoG layer | Altair API |
|---------|-----------|------------|
| Mark | Geometry | `.mark_point()`, `.mark_line()`, `.mark_bar()`, … |
| Channel (position) | Aesthetics `x`, `y` | `.encode(x="col:Q", y="col:Q")` |
| Channel (color hue) | Aesthetics `color` | `.encode(color="cat:N")` |
| Channel (size / area) | Aesthetics `size` | `.encode(size="pop:Q")` |
| Attribute type | Variable type | `:Q`, `:N`, `:O`, `:T` |

---
layout: two-cols-header
---

# Altair implements the Grammar of Graphics in Python

::left::

<<< @/scripts/render_gog_chart.py#chart python

::right::

<img src="/images/gog-gapminder-2000.png" class="w-full" style="max-height:400px; object-fit:contain" />

---
layout: section
---

# Demo

---
layout: two-cols-footer
---

# Demo

::left::

The demo notebook:

<p style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; letter-spacing: 0;">eval/demo-notebook.ipynb</p>

prepared with <code>&#45;&#45;demo</code>

::right::

Three experiments:

- no-skill
- evident-skill
- our-skill

::tagline::

Demo setup: [github.com/annemariet/chart-skills-lab](https://github.com/annemariet/chart-skills-lab)

Skills: [github.com/annemariet/chart-skills](https://github.com/annemariet/chart-skills)

Other chart skills: [evident-charts](https://github.com/rhiever/evident-charts) · [Claude's data-visualization](https://github.com/anthropics/knowledge-work-plugins/blob/main/data/skills/data-visualization/SKILL.md)

---
layout: center
---

# Want to go further?

### Contact me

[linkedin.com/in/annemariet](https://www.linkedin.com/in/annemariet/)

[anne-marie.tousch.eu](https://anne-marie.tousch.eu/)

### Contribute on GitHub

Skills: [github.com/annemariet/chart-skills](https://github.com/annemariet/chart-skills)

Demo setup: [github.com/annemariet/chart-skills-lab](https://github.com/annemariet/chart-skills-lab)

### These slides

[github.com/annemariet/chart-skills-talk](https://github.com/annemariet/chart-skills-talk)
