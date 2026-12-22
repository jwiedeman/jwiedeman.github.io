---
title: Track events
summary: Send standard events with fbq('track'), your own with fbq('trackCustom'), and build custom conversions from URLs or events when you cannot change the code.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "must already be installed on every page where you want to track conversions"
      - "You can do this beyond the 17 standard events."
      - "function, with your custom event name and (optionally) a JSON object as its parameters"
      - "Required for purchase events or any events that utilize value optimization."
      - "Number of items when checkout was initiated."
      - "Custom properties can be used with both standard and custom events"
      - "key values must not contain any spaces"
      - "Custom event names must be strings, and cannot exceed 50 characters in length."
      - "which also can be used to define [custom audiences]"
      - "Once tracked, custom conversions can be used to optimize your ad campaigns"
      - "The maximum number of custom conversions per ad account is 100."
      - "make sure that you can define visitor actions exclusively based on unique strings in your website URLs"
      - "Beginning September 2, 2025, the field `is_unavailable` will return `true`"
      - "be able to use flagged custom conversions when creating new campaigns"
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "we recommend you include the `eventID` parameter as a fourth parameter"
      - "Required for Advantage+ catalog ads:&lt;br&gt;&lt;br&gt;`contents` or `content_ids`"
      - "Required for Advantage+ catalog ads:&lt;br&gt;&lt;br&gt;`contents`&lt;br&gt;"
      - "`currency` and `value`"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "just make sure to always call `fbq` function after the click"
  - url: https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/
    quotes:
      - "Defines a high-value PURCHASE when someone triggers the Purchase standard event and purchase value is greater than 100"
      - "Define a custom event then build a custom conversion for it."
      - "Contains substring (case insensitive)"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/tag_spa
    quotes:
      - "You can set `disablePushState` to `true` to stop sending `PageView` events on history state changes but it is not recommended."
  - url: https://developers.facebook.com/ads/blog/post/2017/05/29/tagging-a-single-page-application-facebook-pixel/
    quotes:
      - "By default Facebook Pixel activates the HTML 5 History State API listener. This means that each time a new state appears in the history, such as history.pushState, Facebook Pixel fires a PageView event."
      - "fbq.disablePushState = true;"
      - "you cannot fire more than one PageView event explicitly without this listener"
order: 3
---

The [base code](doc:meta-ads/setup/install) must already be on the page.[^1] Every call below goes after it.

## Standard events

```js
fbq('track', 'Purchase', {value: 30.00, currency: 'USD'}, {eventID: 'ORDER-1234'});
```

The arguments are the event name, a parameter object, and an options object. The name must be one of the 17[^1] in the [events reference](doc:meta-ads/reference/events), spelled as Meta spells it. Add `eventID` whenever the same event is also sent from your server,[^2] so Meta can [remove the duplicate](doc:meta-ads/setup/deduplication). These calls follow Meta's documented syntax; we have not run them against a live dataset.

Call it when the action happens:

- **On a confirmation page:** in a script on the thank-you page. Guard against reloads, which [send it again](doc:concepts/tracking/duplicate-events#send-each-order-once).
- **On a click:** inside the click handler,[^3] before any navigation.

```js
document.getElementById('add-to-cart').addEventListener('click', function () {
  fbq('track', 'AddToCart', {
    content_ids: ['SKU-123'],
    contents: [{id: 'SKU-123', quantity: 1}],
    content_type: 'product',
    value: 4.99,
    currency: 'USD'
  });
});
```

## Parameters that matter

| Parameter | Use |
|---|---|
| `value`, `currency` | `Purchase` requires both.[^2] `value` is also needed on any event you use for value optimization[^1] |
| `content_ids` or `contents` | Product IDs that match your catalog. Catalog ads need one of them on `ViewContent`, `Search` and `Purchase`, and `contents` on `AddToCart`[^2] |
| `content_type` | `product` or `product_group`, depending on which kind of ID you send |
| `num_items` | Item count on `InitiateCheckout`[^1] |

The full list is in the [events reference](doc:meta-ads/reference/events#parameters). You may add your own keys too. If you want to build audiences from them, Meta says the "key values" must not contain spaces.[^1]

## Custom events

```js
fbq('trackCustom', 'ShareDiscount', {promotion: 'share_discount_10'});
```

Names are strings of at most [[fact:meta-ads#custom_event_name_length]]. Custom events can build audiences.[^1] To count one as a purchase or lead, make a custom conversion from it.[^4] Use a standard event whenever one fits.

## Custom conversions

A custom conversion is a rule on a page address, an event or its parameters: "URL contains `/thank-you`", or "`Purchase` where `value` is over 100".[^4] You create it in Events Manager and can then optimize campaigns for it.[^1] It needs no code change, which makes it the quickest route on sites you cannot edit.

- Each ad account can have [[fact:meta-ads#custom_conversions_limit]].[^1]
- A URL rule only works if the address belongs to that action alone.[^1]
- Since September 2025, Meta flags custom conversions that suggest [a health condition or financial status](doc:meta-ads/setup/consent#restricted-categories). Flagged ones cannot be used in new campaigns, and the API reports `is_unavailable: true`.[^1]

## Single-page apps

You do not need to send page views yourself. The pixel listens to the browser's history and sends a `PageView` each time the app calls `history.pushState`.[^6] If your router code or tag manager also sends one, a screen can be counted twice, so remove yours.

To switch the listener off, set `fbq.disablePushState = true` before `init`,[^6] though Meta does not recommend it.[^5] Without the listener, Meta says, you cannot send more than one `PageView` yourself,[^6] so later screens go uncounted. The listener sends page views only. Call the other events from your own code when the action happens. Check in Test events that each screen produces exactly one `PageView`: Meta described this behavior in 2017, and its current guide confirms it only briefly.
