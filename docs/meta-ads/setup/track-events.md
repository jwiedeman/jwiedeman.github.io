---
title: Track events
summary: Send standard events with fbq('track'), your own with fbq('trackCustom'), and build custom conversions from URLs or events when you cannot change the code.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
  - https://developers.facebook.com/docs/meta-pixel/reference/
  - https://developers.facebook.com/docs/meta-pixel/advanced/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
order: 3
---

The [base code](doc:meta-ads/setup/install) must already be on the page. Every call below goes after it.

## Standard events

```js
fbq('track', 'Purchase', {value: 30.00, currency: 'USD'}, {eventID: 'ORDER-1234'});
```

The arguments are the event name, a parameter object, and an options object. The name must be one of the 17 in the [events reference](doc:meta-ads/reference/events), spelled as Meta spells it. For anything else, use `trackCustom`. Add `eventID` whenever the same event is also sent from your server, so Meta can [remove the duplicate](doc:meta-ads/setup/deduplication). These calls follow Meta's documented syntax; we have not run them against a live dataset.

Call it when the action happens:

- **On a confirmation page:** in a script on the thank-you page. Guard against reloads, which send it again.
- **On a click:** inside the click handler, before any navigation.

```js
document.getElementById('add-to-cart').addEventListener('click', function () {
  fbq('track', 'AddToCart', {
    content_ids: ['SKU-123'],
    content_type: 'product',
    value: 4.99,
    currency: 'USD'
  });
});
```

## Parameters that matter

| Parameter | Use |
|---|---|
| `value`, `currency` | Needed for return on ad spend and value optimization. `Purchase` requires both. `currency` is an ISO code such as `USD` |
| `content_ids` or `contents` | Product IDs that match your catalog. Required for catalog ads on `ViewContent`, `AddToCart`, `Search` and `Purchase` |
| `content_type` | `product` or `product_group`, depending on which kind of ID you send |
| `num_items` | Item count on `InitiateCheckout` |

The full list is in the [events reference](doc:meta-ads/reference/events#parameters). You may add your own keys too; they can be used in custom conversion rules.

## Custom events

```js
fbq('trackCustom', 'ShareDiscount', {promotion: 'share_discount_10'});
```

Names are strings of at most [[fact:meta-ads#custom_event_name_length]]. Custom events build audiences, but a campaign cannot optimize for one until you make a custom conversion from it. Use a standard event whenever one fits.

## Custom conversions

A custom conversion is a rule in Events Manager: "any `PageView` whose URL contains `/thank-you`", or "any `Lead` where `value` is over 100". It needs no code change, which makes it the quickest route on sites you cannot edit.

- Each ad account can have [[fact:meta-ads#custom_conversions_limit]].
- They only work if the URL alone identifies the action.
- Since September 2025, Meta flags custom conversions whose names or rules suggest a health condition or financial status, and flagged ones cannot be used in new campaigns. The API reports this with `is_unavailable: true`.

## Single-page apps

The pixel loads once on a single-page app, so each route change needs its own event. Fire `PageView` on route change only if your app does not already trigger one, and check in Test events that each screen produces exactly one. We could not read Meta's guide to single-page apps, so check its current advice before relying on automatic page views.
