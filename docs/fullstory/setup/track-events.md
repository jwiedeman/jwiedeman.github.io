---
title: Track events
summary: Fullstory captures clicks and page views without code; send business events with properties using FS('trackEvent'), within 250-character names, 512 KB of properties and 60 calls a minute per page.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.fullstory.com/browser/capture-events/analytics-events/
  - https://help.fullstory.com/hc/en-us/articles/360020623274
  - https://developer.fullstory.com/browser/set-page-properties/
order: 5
---

Every click, tap and page change is already searchable, so most questions need no code. Send your own events for things the page does not show, such as a successful payment, a plan change or a server response.

```js
FS('trackEvent', {
  name: 'Order Completed',
  properties: {
    orderId: 'ORDER-1234',
    orderTotal: 259.99,
    currency: 'USD'
  }
});
```

This follows Fullstory's reference and was not run against a live account. Property types are inferred; an optional `schema` sets them explicitly. Do not add the old type suffixes such as `_str` or `_real`; version 2 requires that you leave them off.

## Limits

| Item | Limit |
|---|---|
| Event name | [[fact:fullstory#event_name_length]]. Longer or empty names are rejected |
| Properties | 512 KB per event |
| Calls | 60 per user per page per minute, bursts of 40 per second |
| Arrays of objects | Ignored, except `products` on `Order Completed` |

Fullstory suggests Segment's event names and properties if you have no naming scheme yet. `Order Completed` gets special handling for revenue; Fullstory's suggested properties include `orderId`, `orderTotal`, `currency`, `orderDate`, `customerId` and `paymentMethod`.

## Page properties

To describe the page rather than an action, such as its template or product category, use `FS('setProperties', { type: 'page', properties: {...} })`. The values last until the URL's host or path changes, so single-page apps must send them again after each route change. A `pageName` property defines a named page and overrides URL-based page definitions. Limits: 50 properties per page, 500 across the site, 7,500 distinct page names.

Events from Segment or Tealium can be passed in through those integrations without extra code. Events from systems outside the browser go through the [server API](doc:fullstory/setup/server-side).
