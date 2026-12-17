---
title: Server-side, apps and the APIs
summary: POST page views and events to /api/event with the visitor's real User-Agent and IP or they count as new bot-filtered visitors; read stats with the Stats API v2 (Business plan); proxy the script through your domain to avoid ad blockers.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/events-api
  - https://plausible.io/docs/stats-api
  - https://plausible.io/docs/proxy/introduction
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/docs/sites-api
order: 5
---

## Events API

`POST https://plausible.io/api/event` (or your Community Edition host) records a page view or custom event. No key is needed. The body is JSON:

| Field | Required | Notes |
|---|---|---|
| `domain` | Yes | The site as named in Plausible |
| `name` | Yes | `pageview` or your event name |
| `url` | Yes | Full URL; path up to 2,000 characters |
| `referrer` | No | Used for the source when the event starts a visit |
| `props` | No | Up to 30 properties; extra ones are dropped |
| `revenue` | No | `{"currency": "USD", "amount": "49.90"}` |
| `interactive` | No | `false` keeps the event out of bounce rate |

Two headers decide who the visitor is: `User-Agent` (required) and `X-Forwarded-For` with the visitor's IP. From a server you must pass the visitor's own values. If you send your server's IP, bot filtering silently drops the event: the API still answers `202 Accepted`. If a `CF-Connecting-IP` header is present it takes precedence, which catches out Cloudflare Workers.

A test request, with placeholders (not run against a live site):

```bash
curl -i -X POST https://plausible.io/api/event \
  -H 'User-Agent: VISITOR_USER_AGENT' \
  -H 'X-Forwarded-For: VISITOR_IP' \
  -H 'Content-Type: application/json' \
  --data '{"name":"Signup","url":"https://example.com/welcome","domain":"example.com"}'
```

### When a server event joins a visit

Only if it carries the same user agent and IP as the visitor, its URL is on the same site, and it arrives within 30 minutes of their last event. Otherwise it starts a new visit, credited to the `referrer` and UTM tags you send, or to Direct. This is why Plausible advises sending purchase events from the request that renders your thank-you page, and not from payment webhooks or background jobs, which have no visitor headers and inflate visitor counts.

### Mobile apps

Add the app as a site; the "domain" can be the app's name. Send a `pageview` per screen with a path-like URL such as `app://localhost/settings`. There is no referrer, so app visits are Direct unless you add campaign tags.

## Stats API

The Stats API v2 is a single read-only endpoint, `POST /api/v2/query`, with a bearer key from your account settings. You send a JSON query with `site_id`, `metrics`, `date_range` and optional `dimensions` and `filters`:

```bash
curl --request POST --url 'https://plausible.io/api/v2/query' \
  --header 'Authorization: Bearer YOUR_KEY' \
  --data '{"site_id":"example.com","metrics":["visitors","pageviews"],"date_range":"7d"}'
```

It is on the Business plan and above, with [[fact:plausible#api_rate_limit]]. Viewers cannot create keys, and a key only reaches the team it was created in. The older Stats API v1 is documented separately for existing integrations. The **Sites API**, for creating sites and goals by code, is an Enterprise add-on.

## Proxy the script

Some ad blockers and privacy lists block `plausible.io`. Plausible's own estimate is that 5 to 25 percent of visitors can be missed, depending on audience. A proxy serves the script and the event endpoint from your own domain:

| Option | For |
|---|---|
| WordPress plugin toggle | WordPress sites; no configuration |
| Your own proxy (Cloudflare Worker, Vercel or Netlify rewrite, Nginx, Apache, Caddy) | Developers; free |
| Managed proxy | Enterprise, or as an add-on to Business |

Set `endpoint` in `plausible.init()` to your proxied event URL. The proxy must forward the visitor's IP and user agent, or every visitor looks the same and is filtered as a bot.
