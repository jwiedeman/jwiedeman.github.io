---
title: Attribution and deduplication
summary: By default Realize credits every conversion within 30 days of a click or 24 hours of a view, dates it to the click, and drops duplicates only when they share a click ID.
status: proven
checked: 2026-12-30
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/attribution-models
    quotes:
      - "Reports all conversions that occur within the attribution window, regardless of other touchpoints"
      - "Conversions are reported based on the click date, not the conversion date"
      - "if a user clicked your ad on January 1st and the conversion from this click occurred on January 15th, you will see this conversion reported in Realize on January 1st"
      - "Use the default 30-day window unless you have a reason to shorten it"
      - "since it occurred within 24 hours of the impression"
      - "Conversions are attributed to ad impressions (views) that occurred within the past 24 hours"
  - url: https://developers.taboola.com/content.json#pixel/docs/defining-conversions
    quotes:
      - "This can range from 1-30 days; the default is 30 days"
      - "This can range from 1-24 hours; the default is 24 hours"
  - url: https://developers.taboola.com/content.json#pixel/docs/conversion-dedup
    quotes:
      - "(i.e. from the same click) are deduplicated"
      - "is received via S2S <em>and</em> Pixel, the S2S event is kept"
  - url: https://developers.taboola.com/content.json#pixel/docs/heuristic-deduplication
    quotes:
      - '<td>1 second</td>\n<td>5 minutes</td>\n<td>1 minute</td>'
      - '<td>5 minutes</td>\n<td>5 minutes</td>\n<td>1 minute</td>'
      - ": 1-day deduplication window"
      - ": 1-second deduplication window"
      - "would be in different 5-minute buckets and would <strong>not</strong> be deduplicated"
      - "Events are <strong>NOT</strong> deduplicated if they have different"
      - "Revenue/order variations are not applicable for"
  - url: https://developers.taboola.com/content.json#pixel/docs/network-pixel
    quotes:
      - "Conversions are attributed to whichever account had the most recent click"
---

Realize reports every conversion inside its window, whatever else the person clicked on the way.[^1] It does not share credit with other channels, so a sale that Google Ads also claims is counted in both.

## Windows

| Type | Range | Default |
|---|---|---|
| Click-through | 1 to 30 days | 30 days |
| View-through | 1 to 24 hours | 24 hours |

You set them on each conversion rule.[^2] Taboola advises keeping 30 days unless you have a reason to shorten it.[^1]

Taboola's own worked example gets view-through wrong: it credits a purchase on day 10 to an ad seen on day 1. By the stated 24-hour rule, that purchase would not count.[^1]

## Reporting date

A conversion is reported on the date of the click. A click on January 1 that leads to a sale on January 15 adds to January 1.[^1] Recent days therefore look worse than they are and keep improving for up to a month. Compare campaigns over a period that ended at least one buying cycle ago.

## Duplicate conversions

Only events from the same click are ever compared. If the pixel and your server both report the same event, the server's copy is kept.[^3] If one method reports it twice, repeats inside a time slot are dropped:[^4]

| Rule category | Pixel, URL-based | Pixel, event-based | Server |
|---|---|---|---|
| View content, search | 1 second | 5 minutes | 1 minute |
| Everything else | 5 minutes | 5 minutes | 1 minute |

Page views use 1 second and engagement events 1 day. The slots are fixed on the clock, not counted from the first event, so events at 12:59:59 and 13:00:00 both count.[^4]

Within one method, two events with a different `orderid`, `revenue`, `currency` or `quantity` are never duplicates. The exceptions are bulk server uploads and rules set to keep the last value.[^4] Two consequences:

- Send `orderid` with every purchase, or two equal orders placed minutes apart by the same visitor can become one.
- An `orderid` does not protect you from reloads. The same order sent again after the slot has passed counts again, so make your confirmation page fire once.

## Several accounts in one network

With a [network pixel](doc:taboola/admin/roles#what-a-network-shares), the conversion goes to the account that had the most recent click.[^5]

## Comparing with analytics

Expect Realize to be higher. It counts every conversion in the window,[^1] includes people who only saw the ad, and uses the click date. For the closest match, take click-through conversions only and compare them with sessions tagged `utm_source=taboola` over the same finished period.
