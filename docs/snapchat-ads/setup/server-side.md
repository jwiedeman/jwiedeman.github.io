---
title: Conversions API
summary: Send events from your server with a POST to tr.snapchat.com/v3/{pixel_id}/events, using a long-lived token from Business Details, with matching event IDs so pixel copies are not counted twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/Introduction
  - https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
  - https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
  - https://developers.snap.com/api/marketing-api/Conversions-API/MigrationGuide
  - https://developers.snap.com/api/marketing-api/Conversions-API/BestPractices
order: 3
---

Snap's Conversions API takes web, app and offline events from your server. Snap recommends it alongside the pixel for websites, and alongside a mobile measurement partner for apps. This page covers version 3; Snap said version 2 (`tr.snapchat.com/v2/conversion`) would be deprecated in early 2025, and its field names differ.

## Choose how to connect

A **partner integration** (shop platforms, customer data platforms, tag managers) needs no code; check whether yours sends events with an event ID for deduplication. A **direct integration** gives full control. Snap offers a Java Business SDK; for other languages, call the endpoint yourself.

## 1. Get a token

Open [[fact:snapchat-ads#token_path]]. Only Organization admins see this section. The tokens do not expire; delete one to revoke it. A token works only for pixels in the Organization that created it.

## 2. Send an event

```bash
curl -X POST "https://tr.snapchat.com/v3/PIXEL_ID/events?access_token=ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "PURCHASE",
      "event_time": 1765900000,
      "event_id": "ORDER-1001",
      "action_source": "WEB",
      "event_source_url": "https://www.example.com/checkout/thanks?ScCid=CLICK_ID",
      "user_data": {
        "em": ["<sha256 of lowercased email>"],
        "client_ip_address": "203.0.113.10",
        "client_user_agent": "Mozilla/5.0 ...",
        "sc_cookie1": "<value of the _scid cookie>",
        "sc_click_id": "CLICK_ID"
      },
      "custom_data": {"currency": "USD", "value": 89.99, "order_id": "ORDER-1001"}
    }]
  }'
```

This follows Snap's documented request shape and was not run against a live pixel. A valid request returns `"status": "VALID"`.

## Required fields

| Field | Notes |
|---|---|
| `event_name` | One of Snap's [event names](doc:snapchat-ads/reference/events), such as `PURCHASE` |
| `event_time` | Unix time; seconds or milliseconds, and Snap prefers milliseconds |
| `action_source` | `WEB`, `MOBILE_APP` or `OFFLINE` |
| `event_source_url` | The page address, with `https://`. Required for web events |
| `user_data` | At least one of: hashed `em`, hashed `ph`, both `client_ip_address` and `client_user_agent`, or `madid` for apps |
| `currency`, `value` | Required on `PURCHASE` |

Snap strongly recommends `sc_cookie1` and `sc_click_id` too; see [click IDs and cookies](doc:snapchat-ads/setup/click-ids). Hash email, phone, names and address fields with SHA-256, as lowercase hex, after normalizing: trim and lowercase emails; phones as digits with country code and no leading zeros. Do not hash IP, user agent, `sc_cookie1`, `sc_click_id` or `madid`.

Snap's documentation disagrees with itself on event age. The parameters page says `event_time` cannot be more than 7 days in the past; the introduction says events up to 37 days old can be reported. Send events promptly and treat 7 days as the safe limit.

## Volume

One request can carry [[fact:snapchat-ads#capi_batch_limit]]. Snap's getting-started page gives the standard API rate limit as 10 requests a second, and also suggests up to 1,000 a second for long-lived tokens; the two figures conflict, so stay at the lower one unless Snap confirms otherwise.

## Test

Add `"test_event_code": "any-string"` at the top level, beside `data`, to validate without processing. For per-event errors and warnings, post the same body to `https://tr.snapchat.com/v3/PIXEL_ID/events/validate`.

## Moving from version 2

Version 2 sent one flat object with `pixel_id`, `timestamp`, `event_type`, `event_conversion_type`, `page_url`, `price` and `hashed_email`. Version 3 puts the pixel ID in the URL and splits each event into top-level fields, `user_data` and `custom_data`. `transaction_id` became `order_id`, inside `custom_data`. Snap's migration guide maps every field.
