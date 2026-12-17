---
title: Server-side collection
summary: Send events, identities and user or account properties from your servers to Heap's HTTP APIs, naming each user by identity or Heap user ID and using an idempotency key to stop duplicates.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.heap.io/reference/server-side-apis-overview
  - https://developers.heap.io/reference/track-1
  - https://developers.heap.io/reference/bulk-track
  - https://developers.heap.io/reference/identify-1
  - https://developers.heap.io/reference/add-user-properties
  - https://developers.heap.io/reference/add-account-properties
  - https://help.heap.io/hc/en-us/articles/37271904669457-How-do-I-stop-Ad-Blockers-from-preventing-event-autocapture
order: 6
---

Server events reach Heap when ad blockers stop the snippet, and match your backend exactly (an order's real amount, a renewal). They carry none of Heap's autocaptured properties, such as page, referrer or device.

## Endpoints

| API | US endpoint | Use |
|---|---|---|
| Track | [[fact:heap#server_track_url]] | One event |
| Bulk Track | same URL, with an `events` array | Up to 1,000 events per request |
| Identify | `https://heapanalytics.com/api/v1/identify` | Merge a Heap user ID into an identity |
| Add User Properties | see Heap's reference | Properties on identified users |
| Add Account Properties | see Heap's reference | Properties on accounts |

EU accounts use `https://c.eu.heap-api.com/api/track` and `https://c.eu.heap-api.com/api/v1/identify`, not `heapanalytics.com`; check each API's reference page for its EU host. Requests are made with the environment's `app_id` in the body; no secret key is needed for these.

## A minimal Track call

```bash
curl -X POST https://heapanalytics.com/api/track \
  -H "Content-Type: application/json" \
  -d '{
    "app_id": "YOUR_ENVIRONMENT_ID",
    "identity": "USER_ID",
    "event": "Subscription Renewed",
    "timestamp": "2026-12-16T09:03:11+00:00",
    "idempotency_key": "9f1c2d3e-0000-4000-8000-000000000001",
    "properties": { "plan": "pro" }
  }'
```

Not run; it follows Heap's reference. Send either `identity` or `user_id` (Heap's numeric user ID from `heap.getUserId()`), never both. `timestamp` is ISO 8601 and defaults to now. Do not use `user_id`, `session_id` or `screen_name` as property names. Arrays are stored as one string joined with `||`, up to 1,024 characters.

## Stop duplicates

Send an `idempotency_key` with every event and reuse it on retries. Later calls with the same key do not change the data.

## Limits

Track allows 30 requests per 30 seconds per identity per `app_id`. Bulk Track takes 1,000 events per request. Identities are limited to 255 characters.

## Getting data out

Heap Connect (an add-on on Pro, included in Premier) syncs your Heap data to a warehouse such as Snowflake, BigQuery, Databricks or S3. It is also the way to keep data longer than the app's [history limit](doc:heap/admin/data-retention).
