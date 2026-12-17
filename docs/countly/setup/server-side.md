---
title: Server-side tracking
summary: Send events to the /i write endpoint of your Countly server with the app key and the user's device ID, or use the Node.js or Java SDKs; set a timestamp for anything not happening now.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037092072-Server-API-Reference
  - https://countly.com/learn/server-side-event-tracking
  - https://countly.com/llms.txt
order: 5
---

The SDKs all talk to one HTTP API on your Countly server: `/i` for writes and `/o` for reads. Server SDKs exist for Node.js and Java; anything else can call the API.

```sh
curl -G "https://your-countly-server.example/i" \
  --data-urlencode "app_key=YOUR_APP_KEY" \
  --data-urlencode "device_id=user-48213" \
  --data-urlencode "timestamp=1765880400" \
  --data-urlencode 'events=[{"key":"Subscription Renewed","count":1,"sum":120,"segmentation":{"plan":"pro"}}]'
```

Built from the documented parameters; we have not run it.

| Parameter | Meaning |
|---|---|
| `app_key` | Required |
| `device_id` | Required. Use the ID the app or site uses, or the event lands on a new, empty user |
| `events` | JSON array of events: `key`, `count`, optional `sum`, `dur` and `segmentation` |
| `timestamp` | 10-digit Unix time in seconds. Without it, the event is dated when received |
| `begin_session`, `session_duration`, `end_session` | Session requests. Server events do not count as sessions unless you send these |
| `metrics` | Device details, only with `begin_session` |
| `ip_address` | The user's IP, only with `begin_session` |

Many requests can go in one bulk request, each with its own timestamp, which is also how you backfill history.

## Choose one source per event

If both the app and the server send the same purchase, revenue doubles. Send from the server only what the server knows for certain: payments, refunds, renewals, shipments.

## Check it

Open **Incoming Data** in the app, find the request by device ID, and read its query and the server's reply. A rule under filtering can accept the request and still drop the event.
