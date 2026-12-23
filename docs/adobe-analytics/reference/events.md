---
title: Events reference
summary: Every value the events variable accepts, the metric each fills, its Web SDK field, and the built-in metrics Adobe counts without being told.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
    quotes:
      - "a string that contains a comma-delimited list of events to include in the hit"
      - "This variable is case-sensitive"
      - "Assign an integer to the desired event within the string"
      - "Orders are mapped to `xdm.commerce.purchases.value`"
      - "Product Views are mapped to `xdm.commerce.productViews.value`"
      - "Carts are mapped to `xdm.commerce.productListOpens.value`"
      - "Cart Additions are mapped to `xdm.commerce.productListAdds.value`"
      - "Cart Removals are mapped to `xdm.commerce.productListRemovals.value`"
      - "Cart Views are mapped to `xdm.commerce.productListViews.value`"
      - "Checkouts are mapped to `xdm.commerce.checkouts.value`"
      - "`eventx.value` is used to specify the amount to increment"
      - "Most organizations on non-legacy contracts have 1000 custom events available"
      - "Units are mapped to the sum of all `productListItems[].quantity` fields"
      - "Revenue is mapped to the sum of all `productListItems[].priceTotal` fields"
      - "that event is automatically added to this field"
      - "any events set in the XDM object are overwritten and not sent to Adobe Analytics"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
    quotes:
      - "Assign an ID to each event using a colon in the string"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
    quotes:
      - "If the `purchaseID` variable is defined, does it match any value already collected in the report suite"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/product-views.md
    quotes:
      - "variable is set, and the `events` variable is empty"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - "determines whether the event is a counter (standard), numeric, or currency event"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/page-views.md
    quotes:
      - "This metric counts all page view tracking calls"
      - "It does not include link tracking calls"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/occurrences.md
    quotes:
      - "Occurrences include all hit types"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/visits.md
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins"
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/unique-visitors.md
    quotes:
      - "This metric counts the number of unique visitor IDs for a given dimension item"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/instances.md
    quotes:
      - "only include hits that explicitly set a dimension item in the image request"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "If a hit is not the last one in a visit, subtract the `post_cust_hit_time` value"
      - "All metrics are counted in the `post_event_list` column as comma-delimited integers"
      - "indicates that the hit contained a purchase event and custom event 1"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/entries.md
    quotes:
      - "the number of times a given dimension item is captured as the first value in a visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/exits.md
    quotes:
      - "the number of times a given dimension item is captured as the last value in a visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/bounces.md
    quotes:
      - "the number of visits that contained exactly one hit"
      - "If a visitor fires both a page view and link tracking call, the visit is not considered a bounce"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/bounce-rate.md
    quotes:
      - "divided by [Entries](entries.md)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/single-page-visits.md
    quotes:
      - "contained only a single value for the entire visit"
      - "A visit still qualifies as a single page visit if a visitor fires link tracking calls"
order: 3
---

## Values of s.events

`s.events` is a comma-separated, case-sensitive list. Add `=n` for a count or amount[^1] and `:ID` for [serialization](doc:adobe-analytics/setup/track-events#stop-double-counting).[^2]

| Value | Metric | Web SDK (XDM) field[^1] | Notes |
|---|---|---|---|
| `purchase` | Orders, Units, Revenue | `commerce.purchases.value` | Units and revenue come from the products string.[^1] Deduplicated by `purchaseID`[^3] |
| `prodView` | Product Views | `commerce.productViews.value` | A hit with `products` and no events also counts as a product view[^4] |
| `scOpen` | Carts | `commerce.productListOpens.value` | |
| `scAdd` | Cart Additions | `commerce.productListAdds.value` | |
| `scRemove` | Cart Removals | `commerce.productListRemovals.value` | |
| `scView` | Cart Views | `commerce.productListViews.value` | |
| `scCheckout` | Checkouts | `commerce.checkouts.value` | |
| `event1`–`event1000` | Custom events, named in report suite settings | `_experience.analytics.event1to100.event1.value` and so on to `event901to1000` | Counter, numeric or currency.[^5] The number depends on your contract; most current ones have 1,000[^1] |

With the Web SDK, Units is the sum of `productListItems[].quantity` and Revenue the sum of `productListItems[].priceTotal`. Events set on a product in `productListItems` join the event list automatically. If you also send `data.__adobe.analytics.events`, it replaces every event set through XDM.[^1]

## Metrics you get without setting anything

| Metric | Counted from |
|---|---|
| Page Views | Every `s.t()` call or Web SDK page view; link hits are left out[^6] |
| Occurrences | Every hit, page views and link hits alike[^7] |
| Visits | Runs of hits from one visitor. A visit ends after 30 minutes without a hit, 12 hours of activity, 2,500 hits, or more than 100 hits in its first 100 seconds[^8] |
| Unique Visitors | Distinct visitor IDs[^9] |
| Instances | Hits that set the dimension themselves, not hits where an old value persists[^10] |
| Time spent | The gap from one hit to the next in a visit; the last hit has none[^11] |
| Entries | First value of a dimension in a visit[^12] |
| Exits | Last value of a dimension in a visit[^13] |
| Bounces | Visits with exactly one hit. A single link hit is enough to prevent a bounce[^14] |
| Bounce Rate | Bounces divided by entries, not by visits[^15] |
| Single Page Visits | Visits that saw only one page, whatever links were tracked[^16] |

## In data feeds

Events appear as numbers in `post_event_list`; the `event.tsv` lookup file translates them. For example, `1` is `purchase` and `200` is `event1`.[^11]
