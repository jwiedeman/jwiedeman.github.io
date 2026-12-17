---
title: Server-side collection
summary: Send events from your servers with a server SDK or the HTTP V2 API, with the same user and device IDs as the browser and an insert_id on each event to stop duplicates.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/apis/analytics/http-v2
  - https://amplitude.com/docs/apis/analytics/batch-event-upload
  - https://amplitude.com/docs/data/client-side-vs-server-side
  - https://amplitude.com/docs/data/data-backfill
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
order: 6
---

Server events reach Amplitude even when the browser blocks scripts, and record things the browser cannot see, such as a renewal or a refund. They lose what the browser adds for free: device, location from the visitor's IP, referrer and campaign. Send those yourself if you need them.

Amplitude has server SDKs for Node.js, Python, Java and Go. For other languages, call the HTTP API directly.

## Endpoints

| API | US | EU | Use for |
|---|---|---|---|
| HTTP V2 | [[fact:amplitude#http_v2_us]] | [[fact:amplitude#http_v2_eu]] | Live events |
| Batch Event Upload | `https://api2.amplitude.com/batch` | `https://api.eu.amplitude.com/batch` | High volume and backfills |

Both take a JSON body with `api_key` and an `events` array, using the same event format. The API key is the project's public key.

## A minimal request

```bash
curl -X POST https://api2.amplitude.com/2/httpapi \
  -H "Content-Type: application/json" \
  -d '{"api_key":"AMPLITUDE_API_KEY","events":[{
        "user_id":"USER_ID",
        "event_type":"Subscription Renewed",
        "time":1797000000000,
        "insert_id":"9f1c2d3e-0000-4000-8000-000000000001",
        "event_properties":{"plan":"pro"}}]}'
```

This follows Amplitude's documented format and was not run. `time` must be milliseconds since 1970; any other format returns 400. Each event needs a `user_id` or a `device_id`, at least [[fact:amplitude#min_id_length]] long.

## Stop duplicates

Give every event a unique `insert_id` and reuse it on retries. Amplitude ignores a repeat with the same `insert_id` (on the same device ID, if there is one) within 7 days. Retries after that window are counted again.

## Limits

| | HTTP V2 | Batch Event Upload |
|---|---|---|
| Events per request | 2,000 (10 on the Free plan) | 2,000 |
| Request size | Under 1 MB | 20 MB |
| Per user or device | 30 events a second, averaged over 30 seconds | 1,000 events a second |
| Per project | 50,000 events a second | |

Over the per-user limit you get 429; pause that user or device for 30 seconds. Over the project limit, wait 60 seconds. 413 means the request is too large. A user or device may also send at most 500,000 events in 24 hours. Send each user's events in order, because Amplitude stamps user properties onto events as they arrive.

## Join server and browser events

Use the same `user_id` as the browser. For anonymous visitors, pass the browser's device ID (`amplitude.getDeviceId()`) to your server and send it as `device_id`. Add `"ip": "$remote"` only if the request comes from the visitor's device; from your server it would record your server's location.

## Backfilling history

Backfilled events count toward the month's event volume. Events dated 30 days or more in the past can take up to 48 hours to show in some charts. If backfilled user IDs differ from current ones, people are counted twice, and Amplitude cannot delete that afterwards. Test in a separate project first.

## Other routes in

Amplitude's source catalog imports from warehouses (Snowflake, BigQuery, Databricks and others), cloud storage, CDPs and ad platforms. A proxy on your own domain, set as `serverUrl` in the browser SDK, keeps browser collection working behind ad blockers.
