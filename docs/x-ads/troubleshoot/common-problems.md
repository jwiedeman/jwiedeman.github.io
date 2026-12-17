---
title: Common problems
summary: The X Pixel and Conversion API faults people meet most, from events that never fire to conversions counted twice, with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.x.com/en/help/troubleshooting/faqs-about-pixels
  - https://help.x.com/en/business-and-advertising/conversion-tracking-for-websites
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://help.x.com/en/business-and-advertising/common-analytics-discrepancies
order: 1
---

Start with the **X Pixel Helper** Chrome extension and the event's status in Events Manager.

## Events do not fire

| Cause | Fix |
|---|---|
| Event code runs before, or without, the base code | Base code must be on the page and run first |
| Wrong event ID | Copy `tw-xxxxx-yyyyy` from the event in Events Manager |
| Ad blocker or consent tool blocks `static.ads-twitter.com` | Test in a clean profile; for real visitors, add the [Conversion API](doc:x-ads/setup/server-side) |
| Tag manager trigger never matches | Preview the container and check the trigger |

## Conversions are counted twice

The pixel and the server both send it, but with different event IDs, or without the same `conversion_id`. Use one Events Manager event for both and the same conversion ID. The event ID names the type; the conversion ID names the occurrence.

## Conversion API events are not attributed

- **No usable identifier.** Only IP address and user agent were sent. Add the click ID, email or phone.
- **Click ID missing.** The landing URL lost `twclid` in a redirect, or it was never stored. Test with a URL containing `?twclid=test` and follow it through.
- **Email not normalized.** Trim spaces before hashing; a different string gives a different hash.
- **Token lacks access.** The token's handle must be Account administrator or Ad manager.

## Numbers differ from your analytics

X counts engagements and views as well as clicks, within its own windows. See [attribution](doc:x-ads/use/attribution#why-x-reports-differently-from-your-analytics).

## Server GTM tag sends `gtm_purchase`

The tag's Event ID field is empty, so it sent the incoming event name instead. Set the Events Manager event ID, one tag per event, or the conversion cannot be deduplicated against the pixel.
