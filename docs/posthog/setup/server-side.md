---
title: Server-side collection and proxying
summary: Send events from servers with a PostHog SDK or the capture API, decide whether they create person profiles, and route browser traffic through a reverse proxy to get past ad blockers.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/api/capture
  - https://posthog.com/docs/api/capture-v1
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/advanced/proxy
  - https://posthog.com/docs/data/timestamps
order: 6
---

PostHog has server SDKs for Node.js, Python, PHP, Ruby, Go, Java, .NET, Elixir and Rust. Server events need an explicit `distinct_id`, and unlike browser events they are **identified by default**, so each one creates or updates a person profile and is billed at the identified rate.

## The capture API

The long-standing endpoints take the project token in the body:

```bash
curl -X POST https://us.i.posthog.com/i/v0/e/ \
  -H "Content-Type: application/json" \
  -d '{
    "api_key": "<ph_project_token>",
    "event": "subscription renewed",
    "distinct_id": "USER_ID",
    "properties": { "plan": "pro" },
    "timestamp": "2026-12-16T09:03:11Z"
  }'
```

This follows PostHog's API reference and was not run. Use `https://eu.i.posthog.com` for EU projects. `/batch/` takes many events in one request, up to 20 MB by default.

**Capture v1** (`/i/v1/analytics/events`) is the newer endpoint the latest SDKs use. It takes the token as `Authorization: Bearer`, requires a `uuid`, `timestamp` and `distinct_id` on every event, and reports a result per event. PostHog says the old endpoints stay supported and their retirement will be announced well ahead.

## Anonymous server events

To avoid creating profiles, set `$process_person_profile: false` in the event properties (or `process_person_profile: false` in the SDK options) and use a random ID that is not tied to a person.

## Duplicates and timestamps

Capture v1 drops repeated `uuid`s within one request. Give every event its own UUID and keep it on retries. Send `timestamp` in ISO 8601; without it, PostHog uses the time it received the event.

## Reverse proxy

Ad blockers block `*.posthog.com`. Routing events through your own subdomain typically recovers 10 to 30% of events, by PostHog's estimate.

- **Managed proxy:** free on PostHog Cloud. In organization settings → proxy, add a subdomain and create the DNS record PostHog gives you. Traffic passes through Cloudflare, which PostHog lists as a subprocessor.
- **Your own proxy:** PostHog publishes configurations for Cloudflare, CloudFront, nginx, Caddy, Vercel, Netlify, Next.js and others. It must forward headers and return PostHog's responses unchanged.

Then set `api_host` in `init` to the proxy address.

## Other routes in

Data pipeline sources import from Stripe, HubSpot, warehouses and many others into PostHog's data warehouse, and webhooks can turn third-party events into PostHog events.
