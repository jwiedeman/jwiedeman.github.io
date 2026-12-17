---
title: Common problems
summary: Symptom, cause and fix for missing events, ad blockers, client rate limiting, refused merges, people counted twice, and bills higher than expected.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/product-analytics/troubleshooting
  - https://posthog.com/docs/product-analytics/identify
  - https://posthog.com/docs/getting-started/identify-users
  - https://posthog.com/docs/advanced/proxy
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/data/ingestion-warnings
order: 1
---

## Events do not appear

Work through these in order:

1. **Ad blocker.** Turn it off and watch the Network tab for requests to `us.i.posthog.com` (or `eu.`). In production, use a [reverse proxy](doc:posthog/setup/server-side#reverse-proxy).
2. **Wrong host or token.** An EU project sent to the US host, or a token from another project. Compare with Settings → Project.
3. **Opted out or cookieless.** `posthog.has_opted_out_capturing()` returns true; or cookieless mode is on in code but not enabled in the project, so events are ignored.
4. **A transformation drops them.** Check data pipeline transformations such as "drop events".
5. **They arrived but with warnings.** Open **Ingestion warnings** in Data management.
6. **Still unsure.** Temporarily point `api_host` at a request-catching URL (PostHog suggests webhook.site) to see exactly what the SDK sends.

Also check [status.posthog.com](https://status.posthog.com) for ingestion delays.

## "This capture call is ignored due to client rate limiting"

The browser SDK allows an average of 10 events a second (bursts of 100) and silently drops the rest. Look for `capture()` inside a render loop, a listener added on every render, or a handler on `scroll`, `mousemove` or `timeupdate`. Fix the code; raising `rate_limiting` only helps future events.

## One person split into several

| Cause | Fix |
|---|---|
| `identify()` not called on page load for a returning, signed-in user | Call it in the `loaded` callback |
| Separate domains | Pass and bootstrap the distinct ID; see [identify users](doc:posthog/setup/user-id#across-domains-and-apps) |
| Server uses a different ID | Use the same database ID everywhere |
| `person_profiles: 'never'` | Anonymous and logged-in activity are never joined |

Merge existing duplicates once with `$merge_dangerously`; it cannot be undone.

## Several people merged into one

Usually `identify()` with a fixed value or no `reset()` at log-out. PostHog refuses some placeholders (`null`, `0`, `NaN`) and refuses to re-identify an already identified ID, logging an ingestion warning, but other shared values get through. Use **Split IDs** on the person to separate them.

## The bill is higher than expected

- Events billed as **identified**: `person_profiles: 'always'`, server events with profiles, or `identify()` with properties on every page load.
- Autocapture on busy pages, or a loop.
- Set a billing limit per product and use spike detection.

## Is the project token safe to expose?

Yes. It can only send data. Personal API keys, which can read data, must stay secret.
