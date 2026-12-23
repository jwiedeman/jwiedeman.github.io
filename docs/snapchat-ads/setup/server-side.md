---
title: "Conversions API"
summary: "Send events from your server with a POST to tr.snapchat.com/v3/{pixel_id}/events, using a long-lived token from Business Details, with matching event IDs so pixel copies are not counted twice."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
    quotes:
      - "https://tr.snapchat.com/v3/{PIXEL_ID}/events?access_token={TOKEN}"
      - "https://tr.snapchat.com/v3/{SNAP_APP_ID}/events?access_token={TOKEN}"
      - "At least one of the following to match your events to Snapchatters:"
      - "client_ip_address & client_user_agent"
      - "the below parameters are strongly recommended:"
      - "If the event_name is PURCHASE, then the following parameters are also required:"
      - "App events: app_data (including extinfo)"
      - "\"status\": \"VALID\""
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "Then click the menu in the top corner and select Business Details."
      - "under the OAuth Apps section, you will now see a new section called the Conversions API Tokens"
      - "you must be a Organization Admin to view this section"
      - "do not expire and you do not need to refresh access"
      - "can also delete these tokens to invalidate them"
      - "You can only send events for the pixel and app IDs that belong to the Org where the token has been generated."
      - "You may send up to 2000 events per batch request"
      - "we recommend a 1000 QPS limit for sending us requests"
      - "the standard API Rate Limits of 10 req/sec apply"
      - "We also offer a Java Business SDK"
      - "you may be able to set up the Conversions API through a partner integration without needing developer involvement"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
    quotes:
      - "we do encourage requests to provide millisecond level granularity"
      - "The event_time cannot be more than 7 days in the past"
      - "When website events are being shared via Conversions API, the event_source_url field is required."
      - "Must include protocol (eg http, https)."
      - "remove any double 0 in front of the country code. If the number itself begins with a 0, this should be removed."
      - "Trim any additional characters (such as spaces) and convert to lowercase before hashing. Hashing required."
      - "WEB\nOFFLINE\nMOBILE_APP"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Introduction
    quotes:
      - "We recommend our web advertisers implement Conversions API alongside a Pixel integration, and our app advertisers to implement Conversions API alongside an MMP integration."
      - "maximum 37 days back to be eligible to be reported"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/OfflineEvents
    quotes:
      - "API Warning - Old Timestamp\n62 days\nWarning issued (event still processed)"
      - "Must be OFFLINE or a recognized offline source"
      - "You must include at least one of the following hashed identifiers in user_data"
      - "Conversions API V2 (deprecated)"
      - "but require a Pixel ID (not a Snap App ID)"
      - "Larger batches will be rejected"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/VerifySetUp
    quotes:
      - "Include test_event_code at the request root, alongside data."
      - "The parameter 'advertiser_tracking_enabled' is required for the event with the action source 'app'"
      - "The entire batch is treated as test traffic and is excluded from downstream ad processing and attribution."
      - "when you need a per-event response containing statuses, errors, warnings, and field-level validation results"
      - "are available in Events Manager -> Test Events for 24 hours"
      - "event_source_url and custom_data remain visible to users who have access to the event source"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/MigrationGuide
    quotes:
      - "v3 Parameters do not match identically to v2."
      - "\"event_conversion_type\": \"WEB\""
      - "\"page_url\": \"https://www.example.com\""
      - "\"timestamp\": \"1642815764\""
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
    quotes:
      - "that's the legacy v2 name. In CAPI v3 the field is order_id"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/BestPractices
    quotes:
      - "Hash raw identifiers with lowercase hex SHA256 format"
order: 3
---

Snap's Conversions API takes web, app and offline events from your server. Snap recommends it alongside the pixel for websites, and alongside a mobile measurement partner for apps.[^4]

A partner connector may need no developer work,[^2] but check that it sends an event ID for [deduplication](doc:snapchat-ads/setup/deduplication). For a direct integration, Snap offers a Java SDK;[^2] in other languages, call the endpoint yourself.

## 1. Get a token

Open [[fact:snapchat-ads#token_path]]. Only Organization admins see this section. Tokens do not expire; delete one to revoke it. A token works only for pixels and apps in the Organization that generated it.[^2]

## 2. Send an event

```bash
curl -X POST "https://tr.snapchat.com/v3/PIXEL_ID/events?access_token=ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "PURCHASE",
      "event_time": 1797897600000,
      "event_id": "ORDER-1001",
      "action_source": "WEB",
      "event_source_url": "https://www.example.com/checkout/thanks?ScCid=CLICK_ID",
      "user_data": {
        "em": ["SHA256_OF_LOWERCASED_EMAIL"],
        "client_ip_address": "203.0.113.10",
        "client_user_agent": "Mozilla/5.0 ...",
        "sc_cookie1": "VALUE_OF_THE_SCID_COOKIE",
        "sc_click_id": "CLICK_ID"
      },
      "custom_data": {"currency": "USD", "value": 89.99, "order_id": "ORDER-1001"}
    }]
  }'
```

Replace `event_time` with the current time. This follows Snap's documented request shape and was not run against a live pixel. For app events, put the Snap App ID in the address instead of the pixel ID. A valid request returns `"status": "VALID"`.[^1]

## Required fields

| Field | Notes |
|---|---|
| `event_name` | One of Snap's [event names](doc:snapchat-ads/reference/events) |
| `event_time` | Unix time in seconds or milliseconds. Snap prefers milliseconds[^3] |
| `action_source` | `WEB`, `MOBILE_APP` or `OFFLINE`[^3] |
| `event_source_url` | Full page address with `https://`. Required for web events[^3] |
| `user_data` | At least one of: `em`, `ph`, both `client_ip_address` and `client_user_agent`, or `madid` for apps[^1] |
| `app_data` | Required for app events, including the `extinfo` device list,[^1] and with `advertiser_tracking_enabled` set to `0` or `1`[^6] |
| `currency`, `value` | Required on `PURCHASE`[^1] |

Snap strongly recommends `sc_cookie1` and `sc_click_id` too;[^1] see [click IDs and cookies](doc:snapchat-ads/setup/click-ids).

Normalize, then hash with SHA-256 as lowercase hex.[^9] Trim and lowercase emails. For phones, keep digits only, include the country code, and drop leading zeros from both the country code and the number.[^3] The [reference](doc:snapchat-ads/reference/events) lists which fields to hash and which to send as they are.

Offline events (store, phone, chat) use the same endpoint with a pixel ID and `action_source` `OFFLINE`. They need a hashed email, phone or mobile ad ID, because there is no browser to match on.[^5]

## Event age

Snap's documentation gives three different limits. The parameter page says `event_time` cannot be more than 7 days in the past.[^3] The introduction says 37 days.[^4] The offline guide says events older than 62 days get a warning and are still processed.[^5] Send events promptly and treat 7 days as the safe limit.

## Volume

One request can carry [[fact:snapchat-ads#capi_batch_limit]].[^2] Larger batches are rejected.[^5] Snap's getting-started page recommends at most 1,000 requests a second with a long-lived token, then says the standard limit of 10 a second applies.[^2] Batch your events and stay under 10 unless Snap tells you otherwise.

## Test

| Method | Use it for |
|---|---|
| Add `"test_event_code": "any-text"` beside `data` | Testing the real endpoint. The whole batch is treated as a test, so never leave it in production code |
| Post the same body to `https://tr.snapchat.com/v3/PIXEL_ID/events/validate?access_token=ACCESS_TOKEN` | Errors and warnings for each event |

Neither one counts toward ads. Both show up in **Events Manager → Test Events** for 24 hours, where colleagues can read the page address and `custom_data` but not `user_data`.[^6]

## Moving from version 2

Snap now marks version 2 (`/v2/conversion`) as deprecated.[^5] It sent one flat object with fields such as `timestamp`, `event_type`, `event_conversion_type`, `page_url` and `price`. Version 3 puts the pixel ID in the address and splits each event into top-level fields, `user_data` and `custom_data`, with many new names.[^7] The one most often missed is `transaction_id`, which became `order_id` inside `custom_data`.[^8]
