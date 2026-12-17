---
title: Common problems
summary: "Snap Pixel and Conversions API faults with cause and fix: no events, double counting, rejected server events, missing values and weak matching."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
  - https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
  - https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
order: 1
---

## No pixel events

| Cause | Check |
|---|---|
| Base code missing or blocked | Look for `scevent.min.js` from `sc-static.net` in developer tools, with ad blockers off |
| Wrong pixel ID | Compare `snaptr('init')` with Ads Manager |
| Consent tool never loads it | Accept the banner and reload |
| Content Security Policy | The console shows blocked requests to Snap's domains |

## Events counted twice

1. **Pixel installed twice**, by a platform app and by pasted code or a tag manager. Remove one.
2. **No shared ID.** `client_dedup_id` on the pixel must equal `event_id` on the server. Without it the pixel makes up its own `@-` ID.
3. **Placeholder IDs**, such as an unfilled `{{order_id}}`. Check what the tag actually sends.
4. **Server copy sent more than 48 hours later.** It counts again.

## Conversions API rejected

| Symptom | Cause | Fix |
|---|---|---|
| Authentication error | Token from another Organization, or deleted | Generate one in the Organization that owns the pixel |
| Event rejected | `event_source_url` missing `https://`, or no matching identifier in `user_data` | Add them |
| Purchase rejected | No `currency` or `value` | Add both |
| Old events rejected | `event_time` too old | Send within 7 days |

Use the `/events/validate` endpoint to see per-event errors.

## Value or product IDs missing

Check whether the server sent pixel parameter names (`price`, `item_ids`, `transaction_id`) instead of API names (`value`, `content_ids`, `order_id`), or the reverse. See [Same field, different names](doc:snapchat-ads/reference/events#same-field-different-names).

## Few conversions attributed

The server sends only IP and user agent. Add `sc_click_id`, `sc_cookie1` and hashed email or phone; see [click IDs and cookies](doc:snapchat-ads/setup/click-ids). Check that `ScCid` survives your redirects.

## Snap and your shop disagree

Snap counts views and 28-day swipes by default and reports partly tracked sources with fewer breakdowns. See [attribution windows](doc:snapchat-ads/use/attribution).
