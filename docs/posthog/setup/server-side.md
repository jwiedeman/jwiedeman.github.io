---
title: Server-side collection and proxying
summary: Server events are identified, and billed that way, unless you turn person processing off. Send them with an SDK or the capture API, and route browser traffic through a reverse proxy to get past ad blockers.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/data/anonymous-vs-identified-events
    quotes:
      - "PostHog's backend SDKs and API capture identified events by default."
      - "generate a random value, such as a UUID, and reuse it for the rest of the visit or session instead of sharing one ID like system across all anonymous events"
      - "On the capture v1 SDKs, set the process_person_profile option to false. Other SDKs and the legacy capture API use the $process_person_profile property."
      - "If the distinct ID already belongs to a person, the event is still linked to that person and counts as an identified event"
      - "Anonymous events are stored without person properties and don't link to groups"
  - url: https://posthog.com/docs/api/capture
    quotes:
      - "Every event request must contain an api_key, distinct_id, and event field with the name."
      - "the entire request body must be less than 20MB by default"
      - "The legacy capture endpoints still work and stay supported. We plan to retire them in the future and will announce a date well in advance."
      - "PostHog rejects the whole request with 400 when any event in it"
      - "https://eu.i.posthog.com for EU Cloud"
      - "https://us.i.posthog.com/i/v0/e/"
  - url: https://posthog.com/docs/libraries
    quotes:
      - "Every other SDK, including the JavaScript Web SDK, stays on legacy capture for now."
      - "Python 8.0.0 7.x.x to 8.0.0 Go 2.0.0 1.x.x to 2.0.0 Rust 1.0.0 0.x.x to 1.0.0 Node.js 6.0.0"
      - "iOS 4.0.0 3.x.x to 4.0.0 Android 4.0.0"
      - "React Native 5.0.0"
      - "the older major versions keep working and stay supported"
      - "Session recording and autocapture are not possible in server libraries."
  - url: https://posthog.com/docs/api/capture-v1
    quotes:
      - "Authorization: Bearer header"
      - "uuid, timestamp, distinct_id Optional or inferred Required on every event"
      - "Both take a batch of events and tell you what happened to each event in the batch, so one bad event never costs you the rest."
      - "PostHog keeps the first event with that UUID and drops the rest"
      - "A well-formed token that doesn't match a project still gets 200, with ok for every event, but nothing is stored."
  - url: https://posthog.com/docs/data/events
    quotes:
      - "Events that share the same uuid, event name, distinct_id, and UTC date of timestamp are treated as duplicates and are eventually de-duplicated."
      - "Until then, insights and SQL count both."
  - url: https://posthog.com/docs/data/timestamps
    quotes:
      - "as a fallback when no timestamp or offset are included in the payload, the capture time recorded by the server is used as the event timestamp"
      - "If the payload includes a timestamp but no sent_at field, then timestamp is directly used as the event timestamp."
  - url: https://posthog.com/docs/advanced/proxy
    quotes:
      - "This typically increases event capture by 10-30% depending on your user base."
      - "This option is free for all PostHog Cloud users."
      - "This feature routes traffic through Cloudflare, which is listed as a subprocessor in our Data Processing Agreement."
      - "This feature is not HIPAA-compliant and should not be used to process Protected Health Information (PHI)."
      - "Choose a neutral subdomain that doesn't include words like analytics, tracking, telemetry, posthog, or ph."
      - "make sure the proxy is disabled (gray cloud) for this CNAME record"
      - "Click new managed proxy"
      - "Always set both api_host (your proxy) and ui_host (PostHog's actual domain) so features like the toolbar work correctly."
      - "EU-only edge termination is not contractually enforced"
      - "AWS CloudFront Caddy Cloudflare Kubernetes Netlify Next.js rewrites"
      - "If you use a self-hosted proxy, PostHog can't help troubleshoot configuration issues."
  - url: https://posthog.com/docs/advanced/proxy/proxy-reference
    quotes:
      - "Older versions removed the Authorization header and kept the 1MB default request limit in nginx and ingress-nginx."
      - "Support 64MB request bodies, session recordings can be large."
      - "Forward X-Forwarded-For to preserve client IPs for geolocation."
      - "Set the Host header to the PostHog domain (e.g., Host: us.i.posthog.com). Without this, you'll get 401 errors."
      - "Static assets /static/* and config /array/*"
      - "If the response's error field is missing_authorization, your proxy dropped that header."
  - url: https://posthog.com/docs/data-pipelines
    quotes:
      - "Sync data from hundreds of tools and databases, upload a file, or push it in yourself with an incoming webhook."
      - "Send events to other tools as they happen, batch export PostHog data to your warehouse"
  - url: https://posthog.com/docs/data-pipelines/destinations/google-ads
    quotes:
      - "This is an experimental destination that we do not provide official support for."
      - "This means they use person data as it exists at the exact moment the event is processed, not data added later."
order: 6
---

Use a server SDK for facts that must not be lost to ad blockers or closed tabs: payments, renewals, account changes. Servers cannot do autocapture or session replay.[^3]

Two things differ from the browser. You must supply the `distinct_id` yourself.[^2] And server events are **identified by default**, so each is billed at the [higher rate](doc:posthog/admin/plans#what-analytics-events-cost).[^1] Use the same database ID that you pass to [`identify()`](doc:posthog/setup/user-id) in the browser, so both sides meet on one person.

## The capture API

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

This follows PostHog's reference and was not run. EU projects use `https://eu.i.posthog.com`. `/batch/` takes many events in one body of up to 20 MB, but one event without a name or `distinct_id` gets the whole request refused.[^2]

**Capture v1** is the newer API. It takes the token in an `Authorization: Bearer` header, needs a `uuid`, `timestamp` and `distinct_id` on every event, and reports a result for each one.[^4] SDKs switch to it with a major version, among them Python 8, Node.js 6, Go 2, Rust 1, iOS 4, Android 4 and React Native 5. The browser SDK stays on the older endpoints for now, as do PHP, Ruby and the rest.[^3] Those stay supported, and PostHog promises long notice before retiring them.[^2]

A `200` from capture v1 does not prove that you used the right token. A well-formed token that matches no project gets `ok` for every event, and nothing is stored.[^4]

## Anonymous server events

To avoid creating profiles, set `$process_person_profile: false` in the event's properties. In the capture v1 SDKs it is the option `process_person_profile: false` instead.[^1] Use a random ID for each visit, not one shared value such as `system`. If the ID already belongs to a person, the event still counts as identified.[^1] Anonymous events cannot be tied to a [group](doc:posthog/setup/track-events#companies-group-analytics).[^1]

## Duplicates and timestamps

Give each event its own `uuid` and keep it when you retry. PostHog removes duplicates that share the `uuid`, event name, `distinct_id` and UTC day. It does so in the background, so both copies are counted for a while.[^5]

Send the time the event happened. Without a `timestamp`, PostHog uses the time it received the event, which is wrong for queued jobs.[^6]

## Reverse proxy

Ad blockers block PostHog's domain. PostHog estimates that sending events through your own subdomain recovers 10 to 30%.[^7]

**Managed proxy.** Free on PostHog Cloud. In the organization's proxy settings, click **New managed proxy**, enter a subdomain, and create the `CNAME` record it gives you.[^7] Before you choose it:

- Pick a neutral name. Blockers look for words like `analytics` and `posthog`.[^7]
- If your DNS is at Cloudflare, leave that record unproxied (gray cloud).[^7]
- Traffic passes through Cloudflare. It is not covered by PostHog's HIPAA agreement, and EU-only handling at the edge is not guaranteed.[^7]

**Your own proxy.** PostHog publishes setups for CloudFront, Caddy, Cloudflare, nginx, Netlify, Next.js, Vercel and others, but does not help debug them.[^7] The usual mistakes:[^8]

| Missing setting | Result |
|---|---|
| `Host` header set to PostHog's domain | `401` errors |
| `/static/*` and `/array/*` sent to the assets host | The SDK and its settings do not load |
| `X-Forwarded-For` passed on | Every visitor has the proxy's location |
| 64 MB request bodies allowed | Long session recordings fail |
| `Authorization` header passed on | Capture v1 SDKs are rejected. Setups copied from older guides strip it |

Then point the SDK at the proxy. Set both hosts, or the toolbar breaks:[^7]

```javascript
posthog.init("<ph_project_token>", {
  api_host: "https://e.example.com",
  ui_host: "https://us.posthog.com", // or https://eu.posthog.com
  defaults: "2026-08-30",
});
```

## Other routes in

**Sources** sync data from other tools and databases, or accept an incoming webhook. **Destinations** send events on as they happen, or export them in batches to your warehouse.[^9]

A destination sees the person as they were at the moment of the event. If a server event triggers it before the browser's `identify()` has arrived, the email is missing, so put what the destination needs on the event itself. The Google Ads destination is labeled experimental and has no official support.[^10]
