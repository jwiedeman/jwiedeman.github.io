---
title: Common problems
summary: Taboola Pixel and conversion faults by symptom, with the cause and fix for each, from a pixel stuck on Waiting to S2S conversions that never arrive.
status: reviewed
checked: 2026-12-16
sources:
  - https://realize.com/help/en/articles/6248618-realize-tracking-set-up-overview
  - https://developers.taboola.com/pixel/docs/add-the-base-pixel-manually
  - https://developers.taboola.com/pixel/docs/add-event-pixels-manually
  - https://developers.taboola.com/pixel/docs/codeless-conversions
  - https://developers.taboola.com/pixel/docs/testing-tool
  - https://developers.taboola.com/pixel/docs/the-postback-url
  - https://developers.taboola.com/pixel/docs/heuristic-deduplication
  - https://developers.taboola.com/pixel/docs/attribution-models
  - https://developers.taboola.com/pixel/docs/shopify-cookie-banner-settings
  - https://realize.com/help/en/articles/3878162-what-happens-if-i-reach-my-credit-limit-or-prepayment-amount
---

## Pixel shows "Waiting for Pixel" or "Not Installed"

| Cause | Fix |
|---|---|
| Too soon | Allow a few hours after installing |
| Wrong account ID | The ID in `tfa.js` and in `id:` must be the account that owns the conversions. With a network, check whether rules sit at network or account level |
| Consent banner holds the pixel | Accept cookies and reload; confirm `tfa.js` then loads |
| Content Security Policy blocks it | The console shows a CSP error. Allow `cdn.taboola.com` for scripts and `trc.taboola.com` for requests. Taboola names CSP as a cause but we found no complete domain list |
| Ad blocker during testing | Test in a clean profile |

## Pixel is active but an event conversion stays at zero

- The event name in the code differs from the rule's **Event Name**. It is case-sensitive, and the display name does not count.
- The rule has **Include in total conversions** turned off, so it is missing from the Conversions column.
- The event fires before `_tfa` exists. Load the base pixel first, in the head.
- Conversions are reported on the click date, so a sale today may sit under a date last week.

Check in the network panel for a `unip?` request whose `en` parameter is your event name.

## Conversions are counted twice

Two copies of the base pixel, or the confirmation page firing again after more than five minutes. Taboola only collapses identical events within a short fixed window and the same click ID. Send `orderid` and guard the purchase code against reloads.

## Revenue is missing or wrong

- `revenue` sent with a thousands separator or currency sign. Send `1234.50`, not `1,234.50` or `$1234.50`.
- No `currency` while the order currency differs from the account currency.
- A fixed value is set on the rule as well.

## S2S conversions do not arrive

- The parameter is not named exactly `click-id`.
- The click ID was truncated, re-encoded or lost in a redirect. Compare a stored value with the `tblci` in the landing URL.
- `name` is the conversion's display name instead of its event name.
- The conversion falls outside the click window.

## Shopify sends nothing

Shopify's cookie banner is off for the visitor's region or at checkout, so Shopify withholds events from the Taboola app. See [consent](doc:taboola/setup/consent#shopify).

## All ads stopped at once

The account hit its credit limit or prepaid amount and froze. Pay or ask for a higher limit. An account inactive for six months is also deactivated and must be reactivated by support.
