import { deckSlugs } from "./deck-slugs.mjs";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": "frame-ancestors 'none'",
};

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function trailingSlashRedirect(url) {
  for (const slug of deckSlugs) {
    if (url.pathname === `/${slug}`) {
      return Response.redirect(`${url.origin}/${slug}/`, 301);
    }
  }
  return null;
}

function isDeckAsset(pathname, slug) {
  return pathname.startsWith(`/${slug}/assets/`);
}

function isDeckIndex(pathname, slug) {
  return pathname === `/${slug}/` || pathname === `/${slug}/index.html`;
}

function shouldSpaFallback(pathname, slug) {
  const prefix = `/${slug}/`;
  if (!pathname.startsWith(prefix)) return false;
  const rest = pathname.slice(prefix.length);
  if (!rest || rest === "index.html") return false;
  if (rest.startsWith("assets/")) return false;
  const segment = rest.split("/")[0];
  if (segment.includes(".")) return false;
  return true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const redirect = trailingSlashRedirect(url);
    if (redirect) return withSecurityHeaders(redirect);

    let response;
    if (url.pathname === "/" || url.pathname === "/index.html") {
      response = await env.ASSETS.fetch(request);
    } else {
      let matched = false;
      for (const slug of deckSlugs) {
        if (isDeckAsset(url.pathname, slug) || isDeckIndex(url.pathname, slug)) {
          response = await env.ASSETS.fetch(request);
          matched = true;
          break;
        }
        if (shouldSpaFallback(url.pathname, slug)) {
          const indexUrl = new URL(`/${slug}/index.html`, url.origin);
          const indexRequest = new Request(indexUrl, { headers: request.headers });
          response = await env.ASSETS.fetch(indexRequest);
          matched = true;
          break;
        }
      }
      if (!matched) {
        response = await env.ASSETS.fetch(request);
      }
    }

    return withSecurityHeaders(response);
  },
};