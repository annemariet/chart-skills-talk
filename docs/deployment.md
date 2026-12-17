# Deploying slides.tousch.eu

This repository publishes the **slides hub** at [https://slides.tousch.eu/](https://slides.tousch.eu/) and the Chart skills talk deck at [https://slides.tousch.eu/chart-skills-talk/](https://slides.tousch.eu/chart-skills-talk/). Deployment uses **Cloudflare Workers Static Assets** and is **independent** of the `annemariet/tousch-eu` site and its API tokens.

## What gets built

- `npm run build:site` writes:
  - `dist/index.html` — categorized hub (Talks / Courses) from `hub/decks.json`
  - `dist/chart-skills-talk/` — Slidev build with `--base /chart-skills-talk/`
  - `worker/deck-slugs.mjs` — generated slug list for SPA fallback in `worker/index.mjs`

## Cloudflare Dashboard (one-time)

**Hard constraints (do not skip):**

- Only attach the hostname **`slides.tousch.eu`**. Do **not** move apex **`tousch.eu`** DNS or MX to Cloudflare for this work.
- Do **not** enable **Cloudflare Email Routing** on apex `tousch.eu` (OVH MX/SPF must stay as they are).
- Create a **new** API token for this hub. Do **not** reuse the `tousch-eu` deployment token.

### Machine: your laptop or Cloud Agent

1. Open **Cloudflare Dashboard** → **My Profile** → **API Tokens** → **Create Token**.

2. Use **Edit Cloudflare Workers** template, or custom token with at least:
   - Account → Workers Scripts → Edit
   - Account → Workers KV Storage → Edit (if prompted)
   - Zone → Workers Routes → Edit (for `tousch.eu` zone, only if you attach routes via API)

3. Create the token and copy it once.

**Success check:** token appears in the token list with the scopes above.

### Machine: Cloudflare Dashboard

1. **Workers & Pages** → worker **`slides-tousch-eu`** (created on first `wrangler deploy`) → **Settings** → **Domains & Routes**.

2. Add custom domain **`slides.tousch.eu`** (subdomain only).

3. In DNS for zone `tousch.eu`, ensure `slides` points to the Worker (dashboard usually offers the CNAME/A record).

**Success check:** visiting `https://slides.tousch.eu/` serves the hub after a successful deploy.

### Machine: GitHub (`annemariet/chart-skills-talk`)

1. **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

```text
CLOUDFLARE_API_TOKEN
```

Paste the dedicated slides hub token (not the tousch-eu token).

2. Add:

```text
CLOUDFLARE_ACCOUNT_ID
```

From Cloudflare Dashboard → any zone → **Overview** → **Account ID** in the right column.

**Success check:** repository secrets list shows both names; values are hidden.

## CI deploy

Pushes to **`main`** run `.github/workflows/deploy.yml`: `npm run build:site`, `npm run verify:dist`, then `wrangler deploy`. Pull requests only run `.github/workflows/pr-site-check.yml` (build + verify, no deploy).

## Adding a deck from another repo (multi-deck hub)

Each Slidev repo can deploy **only its slug** under the same hostname using **Worker routes** and its **own** API token:

1. Build with `slidev build --base /<slug>/ -o dist/<slug>/ --router-mode history`.

2. Deploy static files to a Worker that serves `directory: "./dist"` **or** use a route pattern on the account:

   - Route: `slides.tousch.eu/<slug>/*` → that repo’s Worker.

3. Use a **scoped token** limited to that Worker (or to Workers Routes on the zone), not shared with `tousch-eu` or this repo unless you intend full hub updates.

4. Add an entry to `hub/decks.json` in **this** repo and redeploy the hub when you want the index page to list the new deck (or maintain a shared manifest later).

SPA deep links (e.g. `/chart-skills-talk/2`) are handled by `worker/index.mjs` using slugs from `hub/decks.json` (emitted as `worker/deck-slugs.mjs` during `build:site`).

## Local preview

**Machine: project root**

```bash
npm run build:site
```

**Success check:** `dist/index.html` and `dist/chart-skills-talk/index.html` exist.

**Machine: project root**

```bash
npx wrangler dev --port 8788
```

**Success check:** open `http://localhost:8788/`, `http://localhost:8788/chart-skills-talk/`, and `http://localhost:8788/chart-skills-talk/2` with no 404 on assets or slide navigation.