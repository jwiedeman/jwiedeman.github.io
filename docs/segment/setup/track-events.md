---
title: "Track events"
summary: "Use track for actions, with a name and properties. Covers links, forms, orders, campaign data and events lost when the page changes."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/spec/track
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/spec/ecommerce/v2
  - https://www.twilio.com/docs/segment/guides/duplicate-data
order: 3
---

```js
analytics.track('Trial Started', {
  plan: 'team',
  trial_days: 14
});
```

Only the name is required. Send numbers as numbers, not text: `99.5`, not `"$99.50"`. Names are case-sensitive in most destinations, so `trial started` is a different event.

Three property names have a fixed meaning everywhere:

| Property | Meaning |
|---|---|
| `revenue` | Money earned, as a decimal number |
| `currency` | Three-letter code. Segment assumes US dollars if you leave it out |
| `value` | Worth of an event that brings in no money, such as a newsletter signup |

## Links and forms

A click that leaves the page can cancel the request. `trackLink` and `trackForm` hold the navigation for 300 ms so the event can leave:

```js
const link = document.getElementById('free-trial-link');
analytics.trackLink(link, 'Trial Link Clicked', { location: 'header' });

const form = document.getElementById('signup-form');
analytics.trackForm(form, 'Signup Submitted', { form: 'newsletter' });
```

Pass the element, not a CSS selector, and run the code after the page has loaded. `trackForm` fires on submit, not on success. If the form can fail, send the event from the server after it succeeds.

For redirects you do not control, turn on `keepalive` in the [load options](doc:segment/reference/load-options). It is limited to 64 KB shared by the whole page.

## Orders

```js
analytics.track('Order Completed', {
  order_id: '50314b8e',
  revenue: 25.00,
  shipping: 3.00,
  tax: 2.00,
  total: 30.00,
  currency: 'USD',
  products: [
    { product_id: 'SKU-1', name: 'Mug', price: 12.50, quantity: 2 }
  ]
});
```

`revenue` leaves out shipping and tax; `total` includes them. Destinations differ over which they read, so check the mapping before comparing figures.

Segment removes duplicates by message ID, not by `order_id`. Reloading the confirmation page sends a new message ID and therefore a second order. Send orders once from the server when payment succeeds, or remember in your own code that the order was sent.

## Campaign data

Analytics.js reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` from the address and adds them to events on **that page only**. On the next page they are gone. Segment does this on purpose, so shared links do not carry old campaigns. If a purchase must carry its first campaign, store the values yourself and pass them:

```js
analytics.track('Order Completed', { order_id: '50314b8e' }, {
  campaign: { source: 'newsletter', medium: 'email', name: 'spring' }
});
```

## Send to some tools only

The third argument can name destinations:

```js
analytics.track('Debug Note', {}, {
  integrations: { All: false, 'Google Analytics': true }
});
```

Names are case-sensitive and must match the destination's name in Segment's catalog. `All: false` does not stop the event reaching warehouses. Other ways to do this are in [Filter data](doc:segment/use/filter-data).

The samples here follow Segment's documentation and were not run against a live workspace.
