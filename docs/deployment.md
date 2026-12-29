# Deploying slides.tousch.eu

This repository publishes the **slides hub** at [https://slides.tousch.eu/](https://slides.tousch.eu/) and the Chart skills talk deck at [https://slides.tousch.eu/chart-skills-talk/](https://slides.tousch.eu/chart-skills-talk/). Deployment uses **Cloudflare Workers Static Assets** and a **dedicated** GitHub Actions token (not the main personal site repo).

`wrangler.jsonc` sets `workers_dev: false` and `preview_urls: false` so the site is not served on `*.workers.dev` after deploy. Local preview still uses `wrangler dev`.

## What gets built

- `npm run build:site` writes:
  - `dist/index.html` and `dist/hub.css` from `hub/decks.json`
  - `dist/chart-skills-talk/` (Slidev with `--base /chart-skills-talk/`)
  - `worker/deck-slugs.mjs` for SPA routing in `worker/index.mjs`

Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Content-Security-Policy: frame-ancestors 'none'`) are applied on every response in the Worker because `run_worker_first` is enabled.

## Cloudflare API token (minimum scope)

Create a **new** user or account API token for this repository only. Do **not** reuse tokens from other projects.

**Strongest isolation:** use a separate Cloudflare account for `slides.tousch.eu` so a leaked token cannot affect other zones.

### Machine: Cloudflare Dashboard

1. Open [API Tokens](https://dash.cloudflare.com/profile/api-tokens) (**My Profile → API Tokens**, or **Manage account → Account API tokens**).

2. **Create Token → Create Custom Token** (do not use the broad “Edit Cloudflare Workers” template).

3. **Permissions** (exact names in the [permissions reference](https://developers.cloudflare.com/fundamentals/api/reference/permissions/)):
   - Account → **Workers Scripts** → **Edit**

4. **Account resources:** include only the account that owns this Worker.

5. Do **not** grant: Workers KV Storage, Workers R2 Storage, Workers Routes, Zone settings, or any **Zone** permission. Custom domain attachment is done once in the dashboard (below), not via this token.

6. Create the token and copy it once.

**Success check:** token list shows only **Workers Scripts — Edit** on the chosen account.

### Machine: GitHub (`annemariet/chart-skills-talk`)

1. **Settings → Secrets and variables → Actions** → add:

```text
CLOUDFLARE_API_TOKEN
CLOUDFLARE_ACCOUNT_ID
```

**Success check:** both secrets exist; values are hidden.

## Custom domain (dashboard, one-time)

Attach **`slides.tousch.eu`** manually. The deploy token does not need route or DNS permissions.

### Machine: Cloudflare Dashboard

1. [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) → Worker **`slides-tousch-eu`** (created on first deploy).

2. **Settings → Domains & Routes → Add → Custom Domain**.

3. Enter **`slides.tousch.eu`** and confirm.

Cloudflare creates the DNS records and certificate for that hostname. See [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#set-up-a-custom-domain-in-the-dashboard).

**Success check:** `https://slides.tousch.eu/` serves the hub after a successful deploy.

## DNS and mail (read before you change anything)

- Apex **`tousch.eu`** nameservers are already on Cloudflare.
- **Mail stays at OVH:** keep MX and SPF records pointing to OVH. Do **not** enable **Cloudflare Email Routing** on apex `tousch.eu`.
- For this project, **do not** edit apex DNS or MX. Only attach the **`slides.tousch.eu`** custom domain to the Worker as above.

## CI deploy

Pushes to **`main`** run `.github/workflows/deploy.yml`:

1. **build** job (no secrets): `npm ci`, `build:site`, `verify:dist`, upload `dist/`, `worker/`, `wrangler.jsonc`.

2. **deploy** job: download artifact, `npx wrangler@4.176.0 deploy` with the repository secrets.

Pull requests run `.github/workflows/pr-site-check.yml` only (build + verify, no deploy).

## Adding another deck

Build with `slidev build --base /<slug>/ -o dist/<slug>/ --router-mode history`, add a manifest entry in `hub/decks.json`, redeploy this repo. Other repos can use their own scoped **Workers Scripts — Edit** tokens.

SPA deep links use `worker/index.mjs` and generated `worker/deck-slugs.mjs`.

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

**Success check:** `http://localhost:8788/`, `/chart-skills-talk/`, and `/chart-skills-talk/2` return 200 with security headers on responses.