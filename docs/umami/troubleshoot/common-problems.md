---
title: Common problems
summary: "Why Umami shows no data, counts one visitor for a whole office, misses server-side events or loses visitors to ad blockers, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/collect-data
  - https://umami.is/docs/tracker-configuration
  - https://umami.is/docs/distinct-ids
  - https://umami.is/docs/api/sending-stats
  - https://umami.is/docs/environment-variables
  - https://umami.is/docs/bypass-ad-blockers
  - https://umami.is/docs/updates
order: 1
---

## No data

| Cause | Fix |
|---|---|
| Script missing, or wrong `data-website-id` | View source; compare with the website's tracking code |
| Script blocked | In the browser Network tab, look for the request to your Umami host. Ad blockers often block it; see [ad blockers](doc:umami/setup/install#ad-blockers) |
| `data-domains` does not include the real hostname | It matches `window.location.hostname` exactly; add both `example.com` and `www.example.com` |
| You excluded yourself | Run `localStorage.removeItem('umami.disabled')` |
| Next.js | Load the script with `next/script` |
| Self-hosted instance not starting after an update | Since v3.5.0, `APP_SECRET` is required |

## Everyone in an office is one visitor

Visitors behind the same IP address with the same browser produce the same session hash. On office, school and VPN networks that merges people. Identify logged-in users with `data-distinct-id` so they are separated from the first page view.

## All visitors come from one place, or look like one visitor

On a self-hosted instance behind a proxy, load balancer or CDN, Umami may be reading the proxy's IP. Set `CLIENT_IP_HEADER` (and `TRUSTED_PROXIES`) to the header that carries the real client IP.

## Server-side events don't appear

Requests to `/api/send` need a real browser `User-Agent` header or they are not recorded. Send the visitor's own user agent and IP, not your server's.

## Returning visitors jump at the start of the month

The default salt rotates monthly, so every browser gets a new session ID on the first of the month. Retention and returning-visitor figures break at that boundary. This is by design; see [identity](doc:umami/setup/consent#how-long-one-browser-keeps-the-same-id).

## Event properties are strings

Properties set with `data-umami-event-*` attributes are always strings. Send numbers and booleans with `umami.track()` instead.

## Bot traffic

Bots are excluded by default. If a dashboard looks empty in a test environment driven by automation, that may be why; `DISABLE_BOT_CHECK=1` turns the check off on self-hosted instances.
