---
title: Attribution and deduplication
summary: Realize credits every conversion within 30 days of a click or 24 hours of a view to that ad, reports it on the click date, and removes duplicates that share a click ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/attribution-models
  - https://developers.taboola.com/pixel/docs/conversion-dedup
  - https://developers.taboola.com/pixel/docs/heuristic-deduplication
  - https://realize.com/help/en/articles/3878110-defining-and-creating-conversions
---

Realize does not share credit with other channels. Any conversion inside the window counts for the Taboola ad, whatever else the person clicked.

## Windows

| Type | Range | Default |
|---|---|---|
| Click-through | 1 to 30 days | 30 days |
| View-through | 1 to 24 hours | 24 hours |

Set them per conversion rule. Taboola advises keeping 30 days unless your sales cycle is clearly shorter.

## Reporting date

A conversion is reported on the **date of the click**, not the date of the sale. A click on January 1 that converts on January 15 adds to January 1. Recent days therefore keep growing for up to a month, and a daily comparison with GA4 or your shop will not line up.

## Duplicate conversions

Taboola removes duplicates only among events from the same click ID.

- **Pixel and S2S both send the same event:** the S2S copy is kept and the pixel copy dropped.
- **The same method sends it twice:** Taboola drops repeats inside a fixed time bucket.

| Category | Pixel, URL-based | Pixel, event-based | S2S |
|---|---|---|---|
| View content, search | 1 second | 5 minutes | 1 minute |
| Everything else | 5 minutes | 5 minutes | 1 minute |

Page views use 1 second and engagement events 1 day. Buckets are fixed, not rolling, so two events at 12:59:59 and 13:00:00 are both kept.

Two events are never treated as duplicates if they differ in `orderid`, `revenue`, `currency` or `quantity`. Bulk S2S uploads and "last value" rules are exceptions. The practical rule: always send `orderid` with purchases, and make sure a reload of the confirmation page more than five minutes later cannot fire the event again, because Taboola will count it.

## Why Realize shows more than GA4

- Credit for every conversion in the window, including view-throughs within 24 hours.
- Conversions dated by click, not by sale.
- Other platforms claim the same sales.

Compare like with like: Realize click-through conversions against GA4 sessions tagged `utm_source=taboola`, over a period long enough for late conversions to arrive.
