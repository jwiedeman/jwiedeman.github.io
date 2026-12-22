---
title: Common problems
summary: Taboola Pixel, conversion and account faults by symptom, with the cause and the fix, from a pixel stuck on Waiting to server conversions that return 204 and never appear.
status: proven
checked: 2026-12-22
sources:
  - url: https://realize.com/help/en/articles/6248618-realize-tracking-set-up-overview
    quotes:
      - "it may take a few hours post install before this status is updated"
      - "Your pixel hasn’t sent events for more than 48 hours but less than 7 days"
  - url: https://developers.taboola.com/content.json#pixel/docs/network-pixel
    quotes:
      - "conversions don't conflict because they match different pixel IDs"
  - url: https://developers.taboola.com/content.json#pixel/docs/codeless-conversions
    quotes:
      - "Cookie banners can prevent the base pixel from loading, which causes the tool to fail"
      - "in your site's Content Security Policy headers"
      - "ads.realizeperformance.com"
      - "Make sure that you have not used both the codeless tool and manual code snippets for the same conversion event"
      - "you may need to recreate the affected rules in Codeless"
      - "Do not use Google Translate when setting up codeless conversions"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-event-pixels-manually
    quotes:
      - "will not be able to receive events passed by your web page"
  - url: https://developers.taboola.com/content.json#pixel/docs/track-dynamic-conversion-values
    quotes:
      - "may result in non-standard quotation marks that break your code"
  - url: https://developers.taboola.com/content.json#pixel/docs/testing-tool
    quotes:
      - "The event received does not have a matching conversion in"
      - "Incorrect format for"
      - "If your funnel involves multiple domains, ensure the Click ID parameter is correctly passed between them"
  - url: https://developers.taboola.com/content.json#pixel/docs/heuristic-deduplication
    quotes:
      - "Deduplication windows use <strong>fixed</strong> time buckets, <strong>not</strong> rolling windows"
  - url: https://realize.com/help/en/articles/10441626-tracking-dynamic-conversion-values
    quotes:
      - "Revenue should populate with an integer or decimal value, without commas"
      - "If the currency used for the conversion is different to the default for your Realize account, then you must pass it via the currency param"
  - url: https://developers.taboola.com/content.json#pixel/docs/event-activity
    quotes:
      - "will show data for all channels, not just conversions driven by"
  - url: https://developers.taboola.com/content.json#pixel/docs/postback-url-error-codes
    quotes:
      - "value is not parsable"
      - "A successful submission returns"
  - url: https://developers.taboola.com/content.json#pixel/docs/the-postback-url
    quotes:
      - "as shown. Otherwise, no conversions will be recorded"
      - "field under the Conversion settings - <strong>not</strong> the <code>Conversion Name</code>"
  - url: https://realize.com/help/en/articles/8965801-what-to-do-if-your-account-is-frozen
    quotes:
      - "past due balances or because you’ve reached your spending limit"
      - "We were not able to collect payment from your card"
      - "Your campaigns will not be live, and their status will be Frozen"
  - url: https://realize.com/help/en/articles/3878207-account-deactivation
    quotes:
      - "Your account name will also have “Under Review” in the name"
      - "Your account has violated our Advertising Policies"
  - url: https://developers.taboola.com/content.json#pixel/docs/attribution-models
    quotes:
      - "Conversions are reported based on the click date, not the conversion date"
  - url: https://developers.taboola.com/content.json#pixel/docs/defining-conversions
    quotes:
      - "not include a particular conversion as part of your total conversions reporting column"
      - "The conversion was active in the past, but there has been no activity in the last 7 days"
---

Two tools answer most questions: **Tracking → Conversions → Test Events** in Realize, and the network panel filtered for `unip?`. [Install the pixel](doc:taboola/setup/install#check-it) explains both.

## The pixel shows "Waiting for Pixel" or "Not Installed"

| Cause | Fix |
|---|---|
| Too early | Allow a few hours[^1] |
| Wrong account ID | The ID must be the account that holds the rules. A network ID matches only network rules, an account ID only that account's[^2] |
| The consent banner holds it back | Accept cookies, reload, and look for `tfa.js`[^3] |
| A Content Security Policy blocks it | Look for a violation in the console. The script loads from `cdn.taboola.com`. We found no full list of hosts in Taboola's documentation, so allow what the console names |

"No Recent Activity" means two things: 48 hours of silence for the pixel,[^1] 7 days for a single conversion.[^15]

## The pixel is active but a conversion stays at zero

- The event name in the code differs from the rule's **Event Name**.[^4] Test Events flags this as an event without a matching conversion.[^6]
- The snippet went through Word or Google Docs, which can turn its quotation marks into ones that break the code.[^5]
- The event code runs before the base pixel has created `_tfa`. Move the base pixel to the head.
- The rule is not included in total conversions, so the main column leaves it out.[^15]
- The sale is there, but on an earlier day. Realize dates it to the click.[^14]
- The visitor crossed to a second domain and the click ID was not passed on.[^6]

## Conversions are counted twice

- A codeless rule and hand-written code track the same action. Keep one.[^3]
- The confirmation page was loaded again later. Repeats are dropped only inside [a short, fixed time slot](doc:taboola/use/attribution#duplicate-conversions),[^7] so make the page fire once per order.

## Realize lists far more events than you had ad conversions

**Event Activity** normally counts events from all your traffic, not only Taboola's.[^9] Judge campaigns by the conversions column in **Campaigns**.

## Revenue is missing or wrong

Send `1234.50`, not `1,234.50`, and send `currency` whenever the order is not in the account's currency.[^8] The testing tool marks bad amounts and currencies.[^6]

## Server conversions do not arrive

| Response | Meaning |
|---|---|
| 400 | `click-id` or `name` is missing or misspelled, or the click ID cannot be parsed[^10] |
| 204 | The call was well formed.[^10] If nothing shows, `name` is probably the conversion's display name instead of its event name,[^11] or the click is older than the rule's window |

The bulk address answers 204 to everything. See [server-to-server conversions](doc:taboola/setup/server-side#many-at-once).

## The codeless tool does not load or a rule stops working

If the console reports a blocked script, add `ads.realizeperformance.com` to `script-src`; the tool needs it in addition to the pixel. After a redesign, recreate the affected rules. Never set rules up with Google Translate on.[^3]

## Shopify sends nothing

Shopify is probably withholding events because its cookie banner is off. See [consent](doc:taboola/setup/consent#shopify).

## All ads stopped at once

Campaigns with the status **Frozen** mean a billing problem: an overdue balance, a failed card or a spent limit.[^12] [Pay or replace the card](doc:taboola/admin/plans#when-the-account-freezes). An account with "Under Review" in its name has been deactivated, for long inactivity or for breaking Taboola's advertising policies, and support has to restore it.[^13]
