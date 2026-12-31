---
title: Success events and s.events
summary: Adobe Analytics success events are actions you count, sent in s.events. This lists every value, from purchase to event1000, with its metric, type and Web SDK field.
status: proven
checked: 2026-12-30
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
      - "The `events` variable is responsible for data collection of many metrics on your site"
      - "make sure that you create and configure them under [Success events]"
      - "Counter events do not support currency or decimal values"
      - "Increments the ['Orders'](/help/components/metrics/orders.md) metric by 1"
      - "The variable allows up to 64k bytes"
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
      - "Success events (also known as conversion events or custom events) are actions that can be tracked"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "All metrics are counted in the `post_event_list` column as comma-delimited integers"
      - "indicates that the hit contained a purchase event and custom event 1"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/custom-events.md
    quotes:
      - "Counts the number of hits where the matching custom event"
      - "Sums the numeric value assigned to the event in the `events` variable"
      - "Applies currency conversion against that day's exchange rate, then sums the numeric value assigned to each hit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/page-events.md
    quotes:
      - "shows the number of times any link tracking call was made"
order: 3
---

A **success event** in Adobe Analytics is an action you choose to count, such as a purchase or a sign-up. It is also called a conversion event or custom event.[^5] You send it in the `s.events` variable, and it appears in reports as a metric.[^1] An event travels on a page view or a link hit; it is not a hit of its own.

To create one, see [track success events](doc:adobe-analytics/setup/track-events).

## Values of s.events

`s.events` is a comma-separated, case-sensitive list of up to 64 KB. Add `=n` for a count or amount[^1] and `:ID` for [serialization](doc:adobe-analytics/setup/event-serialization).[^2]

```js
s.events = "event1";                       // one custom event
s.events = "event1=2,event13,purchase";    // several, with event1 counted twice
```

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

## Counter, numeric and currency events

The type is a setting on each custom event, not something you send. It decides what the report does with the number:[^7]

| Type | You send | The metric is |
|---|---|---|
| Counter, the default | `event1` | Hits that contain the event. `event1=2` counts as two[^1] |
| Numeric | `event2=3.5` | The sum of the values |
| Currency | `event3=9.99` | The sum of the values, converted at that day's exchange rate |

A counter event does not accept decimals.[^1] If a decimal metric looks like a plain count, check the [type in the report suite](doc:adobe-analytics/setup/track-events#1-configure-the-event) first.

## The purchase event

`purchase` adds one to Orders and reads Units and Revenue from the products string,[^1] so it needs `s.products` on the same hit, and `s.purchaseID` so that Adobe can recognize the same order if it arrives again.[^3]

```js
s.events = "purchase";
s.products = ";SKU-1001;2;59.98";
s.purchaseID = "ORDER12345";
```

The price is the total for the line, not the unit price. See [the products string](doc:adobe-analytics/setup/ecommerce#the-products-string) for every field, and [duplicate orders](doc:adobe-analytics/setup/ecommerce#stop-duplicate-orders). This sample was not run against a report suite.

## Not the same as Page Events

**Page Events** is a built-in metric that counts link tracking calls,[^8] whether or not they carry a success event. Page Views, Visits, Occurrences and Instances are also counted without anything in `s.events`. [Metrics](doc:adobe-analytics/reference/metrics) defines them all and compares occurrences with instances.

## When an event does not show up

- **It works on pages but not on clicks.** Link hits can filter events out. See [link tracking](doc:adobe-analytics/setup/link-tracking).
- **Nothing at all.** Look at the `events` parameter [in the request](doc:adobe-analytics/troubleshoot/debugging), check the capitals (`event1`, not `Event1`), then check that the event is [enabled in the report suite](doc:adobe-analytics/setup/track-events).
- **XDM events are missing.** Something also sends `data.__adobe.analytics.events`, which replaces them.[^1]

## In data feeds

Events appear as numbers in `post_event_list`; the `event.tsv` lookup file translates them. For example, `1` is `purchase` and `200` is `event1`.[^6]
