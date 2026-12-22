---
title: "Common problems"
summary: "Snap Pixel and Conversions API faults with cause and fix: no events, double counting, rejected server events, missing values and weak matching."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
    quotes:
      - "'https://sc-static.net/scevent.min.js');"
      - "This endpoint retrieves the domains that have fired the pixel in the past 7 days."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
    quotes:
      - "the Pixel SDK will auto-generate one client-side (prefixed with @-)"
      - "Placeholder values may not be honored for deduplication."
      - "it may be counted as a second conversion"
      - "Sending transaction_id at the top level of a CAPI v3 payload won't have the intended effect."
      - "Sending SIGN_UP from one integration and signup (or SIGNUP) from another will prevent matching."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/VerifySetUp
    quotes:
      - "Missing price and/or currency in Purchase events\nINVALID\n400"
      - "Unhashed PII\nINVALID\n400"
      - "Insufficient PII\nINVALID\n400"
      - "Timestamp invalid or out of range\nINVALID\n400"
      - "The parameter 'advertiser_tracking_enabled' is required for the event with the action source 'app'"
      - "The entire batch is treated as test traffic"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/OfflineEvents
    quotes:
      - "501\nMISSING_EVENT_NAME"
      - "505\nMISSING_USER_DATA\nNo valid user identifier provided"
      - "516\nINVALID_EVENT_NAME\nEvent name is not a valid conversion event"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "Any API requests using this token from Org1 for the pixel ID from Org2 will fail."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
    quotes:
      - "the below parameters are strongly recommended:\nsc_cookie1\nsc_click_id"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
    quotes:
      - "The event_time cannot be more than 7 days in the past"
      - "Must include protocol (eg http, https)."
order: 1
---

## No pixel events

| Cause | Check |
|---|---|
| Base code missing or blocked | Look for `scevent.min.js` from `sc-static.net`[^1] in developer tools, with ad blockers off |
| Wrong pixel ID | Compare `snaptr('init')` with Events Manager |
| Consent tool never loads it | Accept the banner and reload |
| Content Security Policy | The console shows blocked requests to `sc-static.net` or `tr.snapchat.com` |

## Events from sites you do not know

Someone copied your code, or a staging site still carries it. The Ads API lists the domains that fired a pixel in the past 7 days at `/v1/pixels/{pixel_id}/domains/stats`.[^1]

## Events counted twice

1. **Pixel installed twice**, by a platform app and by pasted code or a tag manager. Remove one.
2. **No shared ID.** `client_dedup_id` on the pixel must equal `event_id` on the server. Without it the pixel makes up its own `@-` ID.[^2]
3. **Different event names**, such as `SIGN_UP` on one side and `signup` on the other.[^2]
4. **Placeholder IDs**, such as an unfilled `{{order_id}}`. Snap may ignore them.[^2] Check what the tag actually sends.
5. **Server copy received more than 48 hours later.** It may count again.[^2]

The matching rules are in [deduplication](doc:snapchat-ads/setup/deduplication).

## Conversions API rejects events

Post the same body to the [validate endpoint](doc:snapchat-ads/setup/server-side#test) to see errors per event.

| Symptom | Cause | Fix |
|---|---|---|
| Every request fails | The token is from another Organization than the pixel[^5] | Generate one in the Organization that owns the pixel |
| `501` or `516` | Event name missing or not one of Snap's[^4] | Use a name from the [reference](doc:snapchat-ads/reference/events) |
| `505`, or "insufficient PII" | No usable identifier in `user_data`[^4] | Add hashed email or phone, or both IP address and user agent |
| "Unhashed PII" | Plain email or phone in `em` or `ph`[^3] | Hash with SHA-256 after normalizing |
| Purchase invalid | No `currency` or `value`[^3] | Add both |
| `517` on app events | `advertiser_tracking_enabled` missing[^3] | Send `0` or `1` |
| Time invalid or out of range[^3] | `event_time` malformed, or over 7 days old[^7] | Send Unix time, and send sooner |
| Web event invalid | `event_source_url` without `https://`[^7] | Send the full address |

## Server events are valid but never reach reports

Look for a leftover `test_event_code`. With it, the whole batch is treated as a test.[^3]

## Value or product IDs missing

Check whether the server sent pixel parameter names (`price`, `item_ids`, `transaction_id`) instead of API names (`value`, `content_ids`, `order_id`), or the reverse. Snap warns that `transaction_id` at the top level of a version 3 event does nothing useful.[^2] See [Same field, different names](doc:snapchat-ads/reference/events#same-field-different-names).

## Few conversions attributed

Check whether the server sends only IP address and user agent. If so, add `sc_click_id` and `sc_cookie1`, which Snap strongly recommends,[^6] and hashed email or phone. Check that `ScCid` [survives your redirects](doc:snapchat-ads/setup/click-ids).

## Snap and your shop disagree

Snap counts views as well as clicks, and uses its own windows. See [attribution windows](doc:snapchat-ads/use/attribution).
