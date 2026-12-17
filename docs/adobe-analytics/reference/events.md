---
title: Events reference
summary: Every value the events variable accepts, the metric each fills, its Web SDK field, and the built-in metrics Adobe counts without being told.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/visits.md
order: 3
---

## Values of s.events

Comma-separated, case-sensitive. Add `=n` for a count or amount and `:ID` for [serialization](doc:adobe-analytics/setup/track-events#stop-double-counting).

| Value | Metric | Web SDK (XDM) field | Notes |
|---|---|---|---|
| `purchase` | Orders, Units, Revenue | `commerce.purchases.value` | Units and revenue come from the products string. Deduplicated with `purchaseID` |
| `prodView` | Product Views | `commerce.productViews.value` | A hit with `products` and no events also counts a product view |
| `scOpen` | Carts | `commerce.productListOpens.value` | |
| `scAdd` | Cart Additions | `commerce.productListAdds.value` | |
| `scRemove` | Cart Removals | `commerce.productListRemovals.value` | |
| `scView` | Cart Views | `commerce.productListViews.value` | |
| `scCheckout` | Checkouts | `commerce.checkouts.value` | |
| `event1`–`event1000` | Custom events, named in report suite settings | `_experience.analytics.event1to100.event1.value` and so on to `event901to1000` | Counter, numeric or currency. How many you have depends on contract; most current contracts have 1,000 |

With the Web SDK, Units are the sum of `productListItems[].quantity` and Revenue the sum of `productListItems[].priceTotal`. Events set on a product in `productListItems` are added to the event list automatically.

## Metrics you get without setting anything

| Metric | Counted from |
|---|---|
| Page Views | Every `s.t()` hit (or Web SDK page view) |
| Occurrences | Every hit, page views and link calls alike |
| Visits | Sequences of hits from one visitor. A visit ends after 30 minutes without a hit, 12 hours of activity, 2,500 hits, or more than 100 hits in its first 100 seconds |
| Unique Visitors | Distinct visitor IDs in the period |
| Instances | Hits where a given eVar was set |
| Time Spent | Gaps between hits in a visit; the last hit of a visit has no time |
| Entries, Exits, Bounces, Bounce Rate | First and last hits of visits |
| Single Page Visits | Visits with one page |

## In data feeds

Events appear as numeric IDs in `post_event_list`, decoded with the `event.tsv` lookup file in each delivery. For example `1` is `purchase` and `200` is `event1`.
