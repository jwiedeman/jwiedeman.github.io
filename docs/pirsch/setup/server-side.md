---
title: Server-side integration
summary: Create an access key under Settings → Integration → Clients, then POST each page view to /api/v1/hit with the visitor's full URL, IP and User-Agent; Pirsch recommends this because it cannot be blocked.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/get-started/backend-integration
  - https://docs.pirsch.io/faq
  - https://docs.pirsch.io/advanced/proxy
  - https://docs.pirsch.io/advanced/sessions
  - https://docs.pirsch.io/api-sdks/sdks
order: 2
---

Instead of a script, your backend reports each page view to Pirsch's API. Nothing runs in the visitor's browser, so blockers cannot stop it.

## 1. Create a client

In your site's **Settings → Integration → Clients**, click **Add Client**, choose **Access Key**, and save the secret shown once. An access key is used directly as a bearer token. The alternative, a client ID and secret, needs a call to `POST /api/v1/token` first and again whenever the API answers 401.

## 2. Send a hit per page view

```http
POST https://api.pirsch.io/api/v1/hit
Authorization: Bearer YOUR_ACCESS_KEY

{
  "url": "https://example.com/full/url?with=parameters",
  "ip": "VISITOR_IP",
  "user_agent": "VISITOR_USER_AGENT",
  "accept_language": "VISITOR_ACCEPT_LANGUAGE",
  "referrer": "VISITOR_REFERER"
}
```

Optional fields carry client hints (`sec_ch_ua` and related headers) and `tags`. Send from a middleware on your router so every page is covered, and skip requests for assets, health checks and API calls. Pirsch offers SDKs for several languages that do this for you. This request is based on Pirsch's documented format; we did not run it.

## Things that go wrong

- **The API returns 200 but nothing appears.** Tracking endpoints accept almost anything and process it later; requests that look like bots are dropped silently. The usual cause is sending your server's IP or a missing or odd user agent.
- **Your site is behind a CDN or proxy.** You must read the visitor's real IP from your proxy's trusted header and send that. Pirsch refuses to read forwarded-IP headers itself, because they can be spoofed, and filters most data-center IPs.
- **Screen size and clicks are missing.** The server cannot see them. Combine the server integration with events sent from the browser if you need them.

## Proxy the script instead

If you want the script's browser data but first-party requests, Pirsch publishes a self-hosted proxy and a Cloudflare Worker that serve the script from your domain and forward the real IP. Plain rewrites (Vercel, Netlify and similar) do not work, because Pirsch then sees the rewrite server's IP. Pirsch Plus also offers custom domains.

## Long-lived pages

For apps where one page stays open for a long time, sessions can be extended without new page views. Each extension counts as a tenth of a page view toward your limit.
