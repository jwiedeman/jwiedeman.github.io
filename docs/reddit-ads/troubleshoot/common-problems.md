---
title: Common problems
summary: The Reddit Pixel and Conversions API faults people meet most, from a pixel that does not load to purchases counted twice, with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/event-deduplication
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/click-id-persistence
  - https://ads-api.reddit.com/docs/v4/guides/programs/capi/verify-events
  - https://ads-api.reddit.com/docs/blog/pixel-creation-changes
order: 1
---

Start with **Reddit Pixel Helper** and **Events Manager**. Diagnostics in Events Manager lists recent event issues; fixed issues can take 24 hours to clear.

## The pixel does not load or events do not show

| Cause | Fix |
|---|---|
| Content Security Policy blocks Reddit hosts | Allow the hosts on [install](doc:reddit-ads/setup/install#content-security-policy). The browser console names the blocked URL |
| Ad blocker, or third-party cookies off in the test browser | Event testing needs third-party cookies allowed. Test in a clean profile |
| Wrong pixel ID, or a pixel not assigned to the ad account | Check Events Manager. A business admin grants pixels under Business Manager → Assets → Pixels |
| Consent tool blocks the pixel | Accept cookies and test again |

## Events are counted twice

1. **Pixel installed twice**, for example by Shopify and by hand. Remove one.
2. **The same conversion fired twice** from the pixel. Send one event with all its metadata.
3. **Pixel and CAPI both send it without a matching conversion ID.** Send the same ID from both; see [deduplication](doc:reddit-ads/setup/server-side#deduplication).

## Real conversions are marked as duplicates

One conversion ID was reused for different conversions, for example a constant or a session ID. Make it unique per occurrence, such as the order number.

## CAPI events are accepted but not attributed

- **No click ID.** CAPI does not get `rdt_cid` automatically. Store it on landing and send it as `click_id`.
- **Events too old.** Anything sent more than 7 days after it happened is outside the limit, and deduplication needs events within 2 days.
- **Badly formatted email or phone.** Reddit accepts them but shows a warning in Events Manager. Use `person@example.com` and `+15554441234`, or normalize before hashing.
- **Still on v2.** The v2 endpoint and field names differ; see [Conversions API](doc:reddit-ads/setup/server-side#v2-is-replaced).

## An integration cannot find a pixel

From February 8, 2027 new ad accounts get no pixel automatically, and pixel IDs may start with `p2_`. Create or share a pixel in Business Manager and enter its real ID; never use the ad account ID in its place.

## A custom event is missing from reports

Only the [[fact:reddit-ads#custom_events_visible]] custom events are shown. Names are case-sensitive, so "Sign Up" and "SignUp" are separate events.
