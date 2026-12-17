---
title: Conversions API
summary: Send events from your server to Reddit's v3 conversion_events endpoint with a conversion access token, within 7 days of the event, and with the same conversionId the pixel sent so Reddit keeps one copy.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/migration
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/click-id-persistence
  - https://ads-api.reddit.com/docs/v4/guides/programs/capi/verify-events
  - https://business.reddithelp.com/articles/Knowledge/conversion-access-token
  - https://business.reddithelp.com/articles/Knowledge/event-deduplication
order: 3
---

Reddit recommends running CAPI alongside the pixel, because browser blocking and cookie limits lose pixel events. CAPI takes website, app and offline events.

## Before you send

1. **Pixel ID**, from Events Manager (**Configure data source → Conversions API → Set up manually**).
2. **Conversion access token.** In Events Manager, open **Conversions API → Generate Access Token**, name it and copy it at once; it cannot be shown again. Tokens do not expire, work for any pixel in the business, and are revoked by deleting them. A business may have 25. Reddit prefers these to developer tokens for CAPI.

Shopify, Google Tag Manager server containers and other partners can send CAPI without code.

## Send an event

Assembled from Reddit's v3 guide; not run by us.

```http
POST https://ads-api.reddit.com/api/v3/pixels/a2_XXXXXXXXXXXX/conversion_events
Authorization: Bearer YOUR_CONVERSION_ACCESS_TOKEN
Content-Type: application/json

{
  "data": {
    "events": [{
      "event_at": 1765843200000,
      "action_source": "WEBSITE",
      "event_source_url": "https://www.example.com/thank-you",
      "type": { "tracking_type": "PURCHASE" },
      "click_id": "<rdt_cid from the landing URL>",
      "user": {
        "email": "person@example.com",
        "ip_address": "203.0.113.7",
        "user_agent": "<visitor's browser user agent>",
        "uuid": "<value the pixel set>"
      },
      "metadata": {
        "conversion_id": "ORDER-10001",
        "currency": "USD",
        "value": 25.00,
        "item_count": 2,
        "products": [{ "id": "SKU-123", "name": "Tee shirt", "quantity": 2, "item_price": 12.5 }]
      }
    }]
  }
}
```

| Field | Rule |
|---|---|
| `event_at` | Unix time in milliseconds. Events must be sent within [[fact:reddit-ads#capi_max_age]] of happening |
| `action_source` | Required. `WEBSITE` for site events |
| `type.tracking_type` | Upper snake case: `PAGE_VISIT`, `PURCHASE`, `CUSTOM` (with `custom_event_name`) |
| `click_id` | The `rdt_cid` value. Not sent automatically by CAPI; you must keep it |
| `user` | `email`, `phone_number`, `external_id`, `ip_address`, `user_agent`, `uuid`, `idfa`, `aaid`, `screen_dimensions`. Plain or SHA-256 |
| `metadata.value` | A decimal number in the currency's base unit |

## v2 is replaced

v3 moved the endpoint from `/api/v2.0/conversions/events/{pixel}` to `/api/v3/pixels/{pixel}/conversion_events`, wrapped the body in `data`, renamed `event_type` to `type` and `event_metadata` to `metadata`, switched event names to upper snake case, and replaced `test_mode`, `event_at_ms`, `value_decimal` and `user.opt_out`. Old integrations need all of these changes. A v4 preview exists at `/pixels/{pixel_id}/conversion_events`.

## Deduplication

Needed only if the pixel and CAPI send the same event. Reddit checks for duplicates every hour, among events of the same type (and same name for custom events) sent within [[fact:reddit-ads#dedup_send_within]].

- **Conversion ID (recommended).** Send the same `conversionId` from the pixel and `metadata.conversion_id` from CAPI. Reddit keeps the copy with more metadata and match keys; if equal, it keeps the earlier one. Reusing one ID across different conversions marks real conversions as duplicates and loses them.
- **Session-based (default).** Without conversion IDs, Reddit groups events into sessions (no gap over five minutes) using the `uuid` or `external_id`, and keeps whichever source sent more attributable events in that session. Send the pixel's `uuid` with CAPI events to make this work.

The deduplication panel in Events Manager shows the result, with a log kept for seven days.

## Test

Open **Event Testing** in Events Manager, copy the test ID into `test_id` in your request, and check that events, match keys and conversion IDs appear. Remove `test_id` before going live.

## Limits

1,000 requests and 10,000 events a second, and 1,000 events per request.
