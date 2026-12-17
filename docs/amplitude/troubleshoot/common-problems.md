---
title: Common problems
summary: Symptom, cause and fix for events that never arrive, short IDs, users counted twice, events past the type limit, lost campaigns and blocked requests.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/analytics/debug-analytics
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/identity-and-sessions
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
  - https://amplitude.com/docs/data/limits-and-quotas
  - https://amplitude.com/docs/data/sources/amplitude-id-assignment
order: 1
---

## Tools

| Tool | Where | Use when |
|---|---|---|
| Ingestion Debugger | Data → Sources → Ingestion Debugger | Requests fail or are throttled; it also lists throttled users and devices from the last 30 minutes |
| User Lookup | Users → User Profiles, search by user or device ID | Events arrive but look wrong; the stream updates within about a minute |
| Instrumentation Explorer | Chrome extension | You want to see each event as the page sends it |

## Nothing arrives

| Cause | Fix |
|---|---|
| EU organization without `serverZone: "EU"` | Set it, or events go to the US endpoint |
| `amplitude is not defined` | The loader runs after your code, or CSP blocks `*.amplitude.com` |
| Ad blocker (`ERR_BLOCKED_BY_CLIENT`) | Bundle the SDK from npm; proxy uploads with `serverUrl` |
| Opted out | `amplitude.getOptOut()` returns true |
| `init()` runs on the server | Call it in browser code only (Next.js, Nuxt, Remix, SvelteKit) |
| Page opened from `file://` | Serve over HTTP(S) |

## Some events missing

- **ID too short.** User and device IDs under [[fact:amplitude#min_id_length]] are rejected. Test IDs like `123` never arrive.
- **Over the event type limit.** Past 2,000 event types, new ones are stored and billed but cannot be queried. Check project settings for orange or red counts, and delete stray types.
- **Blocked or deleted** in Amplitude Data. Blocked data is never ingested.
- **Page closed before upload.** Events wait in a queue for about a second. Large final events may need the `beacon` transport; small ones are sent with `keepalive`.
- **Over 1,000 queued events offline.** The rest are not saved.

## Users counted twice

| Cause | Fix |
|---|---|
| Email used as user ID, then changed | User IDs cannot be merged; use a permanent database ID |
| Different user ID formats in different projects | Use one format everywhere |
| Identity lost on each page load | Cookies blocked; set `identityStorage: "localStorage"` |
| Two domains | Pass `ampDeviceId` and `ampSessionId`; see [identify users](doc:amplitude/setup/user-id#across-domains) |
| Two Amplitude entry points on the page | Keep one: Browser SDK 2 or Unified, not both |

## Events from the next visitor credited to the last user

Without `reset()` at log-out, Amplitude assigns later anonymous events on that browser to the last user who logged in. Call `reset()`.

## Campaign data missing in a single-page app

The SDK reads UTM tags and the referrer when `init()` runs. If your router strips the query string first, the campaign is gone. Initialize before routing and keep parameters through redirects.

## Counts differ from raw exports

Amplitude merges anonymous and known Amplitude IDs when you query, not in raw exports such as Redshift. Amplitude puts the typical difference in daily users at around 5%.
