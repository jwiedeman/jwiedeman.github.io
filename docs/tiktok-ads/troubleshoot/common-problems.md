---
title: Common problems
summary: The TikTok pixel and Events API faults people meet most, from a missing pixel to doubled purchases, with the cause and the fix for each.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/tiktok-pixel-helper-2.0
  - https://ads.tiktok.com/help/article/test-tiktok-pixel-events-video-walkthrough
  - https://ads.tiktok.com/help/article/event-deduplication
  - https://ads.tiktok.com/help/article/how-to-adopt-tiktoks-updated-standard-events?lang=en
  - https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
  - https://ads.tiktok.com/help/article/tiktok-click-id
order: 1
---

Start with the **TikTok Pixel Helper** extension and the **Test Events** tab in Events Manager. Most problems show up in one of them.

## The pixel does not load

| Cause | Fix |
|---|---|
| Ad blocker or browser tracking protection | Test in a clean profile. Real visitors with blockers are lost; the [Events API](doc:tiktok-ads/setup/server-side) recovers some |
| Consent tool holds or blocks it | Accept the banner, then test again. See [consent](doc:tiktok-ads/setup/consent) |
| Wrong pixel ID | Pixel Helper shows "Invalid Pixel ID". Copy the ID from Events Manager |
| Code placed low in the page | Move the base code into the `<head>` |
| Content Security Policy | Allow `analytics.tiktok.com` for scripts and connections (our reading of where the script loads from; TikTok publishes no CSP list we could find) |

## Events are rejected or flagged

Pixel Helper names the parameter. The usual ones:

- **Value format invalid.** `value` contains a symbol, comma or text, or is 0. Send a plain number.
- **Currency or value missing.** Send both or neither.
- **Currency not supported.** Use an ISO 4217 code.
- **Content type invalid.** Only `product` or `product_group`.
- **Email or phone format invalid.** Lowercase email; phone in E.164 (`+15551234567`).
- **Event name invalid.** A typo or wrong case makes it a custom event. Names are in [events](doc:tiktok-ads/reference/events).

## Purchases are counted twice

1. **Pixel and Events API both send it without a shared `event_id`.** Send the same ID from both.
2. **The pixel is installed twice**, for example by a platform app and by hand. Pixel Helper lists each instance. Remove one.
3. **The confirmation page reloads.** Fire `Purchase` only once per order.

## Old events vanished from reports

`CompletePayment` and `SubmitForm` now appear as `Purchase` and `Lead`. Nothing is lost; look under the new names.

## Conversions are low or zero in Ads Manager

- The ad group optimizes for a different event than the one firing. Check the optimization event against Events Manager.
- The landing URL redirects and drops `ttclid`. Open the ad's URL and check the address bar on arrival.
- Reporting lags. Expect a delay before conversions show; TikTok does not publish a fixed figure we could find.
- You compare with analytics that uses last click. See [attribution](doc:tiktok-ads/use/attribution#why-tiktok-reports-more-than-your-analytics).

## You need a different attribution window

Published ad groups cannot change it. Duplicate the ad group with the new setting.
