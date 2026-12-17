---
title: Server-side tracking
summary: Send events, page views, people and transactions to api.gosquared.com/tracking/v1 with an API key and site token, or with GoSquared's Node, PHP or Ruby libraries.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/docs/tracking/event/
  - https://www.gosquared.com/docs/tracking/http/
  - https://www.gosquared.com/docs/libraries/
  - https://www.gosquared.com/docs/rate-limits/
  - https://www.gosquared.com/support/articles/1647628-what-is-the-gosquared-api
order: 5
---

The tracking API takes the same data as the browser tracker: page views, events, identify and properties, transactions, pings and timeouts. GoSquared publishes client libraries for Node, PHP and Ruby; any language can use HTTP.

## Credentials

Create an API key under **Settings → Your Account → API Access**, enabling the APIs you need. Keys belong to a **person**, not a project: if that person loses access to the project, the key stops working for it. Use a key from an account that will stay.

## An event over HTTP

```sh
curl -X POST "https://api.gosquared.com/tracking/v1/event?api_key=YOUR_API_KEY&site_token=GSN-123456-A" \
  -H "Content-Type: application/json" \
  -d '{
    "event": { "name": "Subscription Renewed", "data": { "plan": "pro" } },
    "person_id": "email:jane@example.com",
    "timestamp": "2026-12-16T10:00:00Z"
  }'
```

Built from the documented body; we have not run it.

| Field | Meaning |
|---|---|
| `event.name` | Required. Counts toward the 1,000 event names per project |
| `event.data` | Extra data, viewable on the profile only |
| `person_id` | The Contacts profile. Prefix an email with `email:` |
| `visitor_id` | The anonymous visitor, if not identified |
| `timestamp` | ISO 8601 time of the event |
| `page`, `ip`, `user_agent`, `language`, `referrer` | Optional browser context, used for location and reports |

Send `ip` and `user_agent` from the original request if you want location and device in reports; otherwise GoSquared sees your server.

## Limits

The tracking API is not rate-limited; it counts toward your plan's monthly pageview quota like browser data. The reporting APIs are limited to 750 units a minute per user, replenished continuously, with `429` and `Retry-After` when exceeded.
