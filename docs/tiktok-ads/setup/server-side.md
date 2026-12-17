---
title: Events API
summary: Send conversions from your server to TikTok's Events API alongside the pixel, with the same event_id so TikTok counts each one once.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/events-api
  - https://ads.tiktok.com/resources/help/article/getting-started-events-api
  - https://ads.tiktok.com/help/article/event-deduplication
  - https://docs.tealium.com/server-side-connectors/tiktok-events-connector
  - https://github.com/rudderlabs/rudder-transformer/tree/develop/src/v0/destinations/tiktok_ads
  - https://www.rudderstack.com/docs/destinations/streaming-destinations/tiktok-ads/cloud-mode/
order: 3
---

The pixel loses events to ad blockers, browser limits and pages that close before the script loads. The Events API sends events from your server, so TikTok recommends it as a second channel next to the pixel, not a replacement.

## Ways to connect

| Route | For |
|---|---|
| Commerce partner (Shopify, WooCommerce and others) | Shops on those platforms. Usually one switch in the TikTok app |
| Data partner (CDP, server-side tag manager, CRM) | Teams that already route events through one |
| Direct integration | Teams that want full control and can maintain code |

## Direct integration

You need the pixel ID and an access token. TikTok says there are two ways to generate a token and documents both in its developer portal; we could not confirm the menu path. TikTok's developer reference is rendered by script and we could not read it, so the request below is assembled from TikTok's help pages and two open-source integrations (Tealium, RudderStack). It was not run.

```http
POST https://business-api.tiktok.com/open_api/v1.3/event/track/
Access-Token: YOUR_ACCESS_TOKEN
Content-Type: application/json

{
  "event_source": "web",
  "event_source_id": "CXXXXXXXXXXXXXXXXXXX",
  "data": [{
    "event": "Purchase",
    "event_time": 1765843200,
    "event_id": "ORDER-10001",
    "user": {
      "email": "<sha256 of trimmed lowercase email>",
      "phone": "<sha256 of E.164 phone>",
      "ttclid": "<value of the ttclid cookie or URL parameter>",
      "ttp": "<value of the _ttp cookie>",
      "ip": "203.0.113.7",
      "user_agent": "<the visitor's browser user agent>"
    },
    "properties": {
      "currency": "USD",
      "value": 25.00,
      "contents": [{ "content_id": "SKU-123", "quantity": 2, "price": 12.5 }]
    },
    "page": { "url": "https://www.example.com/thank-you" }
  }]
}
```

- `event_time` is Unix seconds.
- Hash email, phone and `external_id` with SHA-256. Send `ttclid`, `ttp`, IP and user agent unhashed.
- The user agent must be the visitor's browser, not your server's or a CDN's.
- One request can carry many events in `data`; RudderStack batches up to 1,000.
- `event_source` is also used for app, offline and CRM events, each with its own source ID.

## Deduplication

Send the same event name and `event_id` from the pixel and the server. TikTok keeps whichever copy arrives first and drops matching copies that arrive within [[fact:tiktok-ads#dedup_window]]. Between pixel and server, TikTok's page describes merging copies that arrive after 5 minutes and within 48 hours; it does not say what happens to a server copy that arrives within the first 5 minutes. Use an ID both sides know at the moment of the event, such as the order number.

If the pixel and the server send different events, for example `AddToCart` from the pixel and `Purchase` from the server, no ID is needed.

## Consent

The API has no consent flag of its own. If a visitor refused marketing cookies, decide in your own code whether to send their events, and record why.
