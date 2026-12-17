---
title: Server-side collection
summary: Send events from your servers with a Mixpanel library or the /import API, with a unique $insert_id on each event so retries are not counted twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/reference/ingestion-api
  - https://docs.mixpanel.com/reference/import-events
  - https://docs.mixpanel.com/reference/event-deduplication
  - https://docs.mixpanel.com/docs/tracking-best-practices/server-side-best-practices
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/tracking-methods/warehouse-connectors
order: 6
---

Server events are not blocked by ad blockers and can record things the browser never sees, such as a renewed subscription. They also lose what the browser adds for free: browser, device, referrer, UTM tags and location. You have to add those yourself.

## Choose an endpoint

| Endpoint | Use for | Auth | Age of events |
|---|---|---|---|
| `/track` | Live events, what the SDKs use | Project token | Up to [[fact:mixpanel#track_window]] old |
| `/import` | Server pipelines and history | Service account (Owner or Admin), or the project token | Any age after 1971 |

Both live under `https://api.mixpanel.com`, or the [EU or India host](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects). `/import` takes [[fact:mixpanel#import_batch]], JSON or newline-delimited JSON, optionally gzipped. Add `strict=1` so invalid events come back as a 400 with reasons instead of being dropped quietly.

## A minimal /import call

```bash
curl -X POST "https://api.mixpanel.com/import?strict=1" \
  -u "YOUR_PROJECT_TOKEN:" \
  -H "Content-Type: application/json" \
  -d '[{"event":"Subscription Renewed","properties":{
        "time":1797000000,
        "distinct_id":"USER_ID",
        "$insert_id":"9f1c2d3e-0000-4000-8000-000000000001",
        "plan":"pro"}}]'
```

This follows the documented format; we have not run it. The token goes in as the username with an empty password.

## Required fields

Every `/import` event needs `event`, `time` (seconds or milliseconds since 1970, or an ISO 8601 string), `distinct_id` and `$insert_id`. Events dated more than an hour in the future are refused.

`distinct_id` must not be a placeholder. Mixpanel rejects values such as `null`, `undefined`, `anonymous`, `0` and `-1`, because one fake ID would merge thousands of people. Use an empty string for events that belong to nobody.

## Stop duplicates

Mixpanel treats two events as one when the event name, `distinct_id`, `time` and `$insert_id` all match. Give every event a random `$insert_id` when it is created and reuse it on retries. Never reuse it for a different event, or that event disappears.

## Rate limits and retries

The limit is 2 GB of uncompressed JSON per minute, roughly 30,000 events a second. On 429, 502 or 503, back off exponentially with jitter. Do not retry a 400; it will fail again and still counts toward the limit.

## Add what the browser would have sent

- Forward the visitor's IP as `ip` for location, or omit it.
- Parse the `User-Agent` header into `$browser`, `$os` and `$device`, and pass the raw header as `$mp_raw_user_agent` so Mixpanel can label bot and AI-agent traffic.
- Copy UTM parameters and the referrer from the request if you need attribution.
- Send the same `$user_id` (and, if available, the browser's `$device_id`) so server and browser events [belong to one person](doc:mixpanel/setup/user-id).

## Other routes in

- **Warehouse Connectors** sync events and profiles from BigQuery, Snowflake, Databricks, Redshift or Postgres on a schedule.
- **CDPs** such as Segment, RudderStack, mParticle and Snowplow forward to Mixpanel.
- **A proxy** on your own domain forwards browser requests to `api.mixpanel.com`, which helps against ad blockers. Mixpanel publishes an nginx example. Enterprise plans can use a managed first-party subdomain instead.
