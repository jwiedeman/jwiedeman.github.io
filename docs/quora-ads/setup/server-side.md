---
title: Conversion API
summary: Send conversions from your server to Quora with a bearer token, your ad account ID and the qclid click ID, using the same event_id as the pixel so each conversion counts once.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/23065751885069-Conversion-API-Overview
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/46220613643789-How-Quora-counts-conversions
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010511748-Why-are-my-conversions-not-being-recorded-in-the-Quora-Ads-Manager
  - https://github.com/segmentio/action-destinations/tree/main/packages/destination-actions/src/destinations/quora
  - https://doc.commandersact.com/features/destinations/destinations-catalog/quora-ads-conversion-api
order: 3
---

The Conversion API (CAPI) sends website, app and offline conversions from your server. It is not affected by ad blockers or cookie limits, and Quora recommends running it alongside the pixel.

## Before you send

1. In Ads Manager, open the **Conversion API** tab and click **Generate Token**. A token works for one ad account, any number of campaigns.
2. Note your numeric ad account ID.
3. Capture the **click ID**. Quora adds `qclid` to landing page URLs once a Conversion API token exists for the account. Store it with the lead or order. Quora's help says CAPI events cannot be attributed without it, and that you will not see it on landing URLs during testing.

## Send an event

Quora's schema page sits behind a login. This request follows Segment's open-source Quora integration; we did not run it.

```http
POST https://api.quora.com/ads/v0/conversion
Authorization: Bearer YOUR_CAPI_TOKEN
Content-Type: application/json

{
  "account_id": 1234567,
  "conversion": {
    "event_name": "Purchase",
    "timestamp": 1765843200000000,
    "click_id": "<qclid from the landing URL>",
    "value": 25.00,
    "event_id": "ORDER-10001"
  },
  "user": { "email": "person@example.com", "ip": "203.0.113.7", "country": "US" },
  "device": { "user_agent": "<visitor's browser user agent>", "referer": "https://www.example.com/" }
}
```

- `timestamp` is in **microseconds** since 1970 in Segment's code, not milliseconds.
- `referer` is spelled with one r, as in the HTTP header.
- Segment sends user fields in plain text; we could not confirm from Quora whether pre-hashed values are accepted.
- A batch endpoint, `/ads/v0/conversions`, takes `{ "account_id": ..., "data": [ ... ] }` with up to 1,000 events, according to Segment.

## Deduplication

Send the same `event_id` from the pixel's track call and from the API. Quora then reports the conversion once. Without it, a conversion sent both ways may be counted twice.

## Matching order

Quora matches a conversion to an ad engagement using, in order: the `qclid`; hashed email or phone sent through the API; cookie or device IDs from the pixel; and, as a last resort, IP address and user agent. Conversions matched the last way are modeled, and appear in the same Conversions column with no way to separate them.

## Delays

API conversions can take up to 3 hours, sometimes a full day, to appear in Ads Manager.
