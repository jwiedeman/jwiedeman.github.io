---
title: "Track events"
summary: "Use track for actions, with a name and properties. Covers links, forms, orders, campaign data and events lost when the page changes."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'The only required argument in Analytics.js is an event name string.'
      - 'trackLink delays the navigation event by 300 ms before proceeding'
      - 'The trackForm method inserts a timeout of 300 ms to give the track call more time to complete.'
      - 'This must be an element, not a CSS selector.'
      - 'Segment recommends that you wait until the DOM loads before passing the form element.'
      - 'binds a track call to a form submission'
      - 'You can use the keepalive option to make sure that Segment captures API calls triggered during a hard redirect.'
      - 'keepalive requests share this size limit with all other in-flight keepalive requests'
      - 'subject to a 64 KB size limit'
      - 'Whenever the UTM parameters are no longer a part of the URL, Segment no longer includes them.'
      - 'UTM parameters are non-persistent by default as they could potentially cause data accuracy problems.'
      - '3 essential components (utm_source, utm_medium, and utm_campaign) and 2 optional (utm_content and utm_term)'
      - 'Destination flags are case sensitive and match the destination''s name in the docs'
  - url: https://www.twilio.com/docs/segment/connections/spec/track
    quotes:
      - 'This should be a decimal value, so a shirt worth $19.99 would result in a revenue of 19.99.'
      - 'If this isn''t set, Segment assumes the revenue to be in US dollars.'
      - 'typically used in situations where the event doesn''t generate real-dollar revenue'
  - url: https://www.twilio.com/docs/segment/connections/spec/ecommerce/v2
    quotes:
      - 'Revenue ($) associated with the transaction (including discounts, but excluding shipping and taxes)'
      - 'Subtotal ($) with shipping and taxes added in.'
  - url: https://www.twilio.com/docs/segment/guides/duplicate-data
    quotes:
      - 'Segment deduplicates on the event''s messageId, not on the contents of the event payload.'
      - 'Segment''s libraries all generate messageIds for each event payload'
  - url: https://www.twilio.com/docs/segment/guides/how-to-guides/cross-channel-tracking
    quotes:
      - 'manually add those fields in the context.campaign object of your event call'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
    quotes:
      - 'Due to updates in certain Safari iOS and macOS versions'
      - 'you may notice some events missing campaign information'
  - url: https://www.twilio.com/docs/segment/guides/filtering-data
    quotes:
      - 'to block data from all downstream destinations, except data warehouses'
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/google-analytics-4/purchase/index.ts
    quotes:
      - 'value: { ...value, default: { ''@path'': ''$.properties.total'' } }'
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/actions-google-analytics-4-web
    quotes:
      - 'Refer to it as Google Analytics 4 Web in the Integrations object'
order: 3
---

```js
analytics.track('Trial Started', {
  plan: 'team',
  trial_days: 14
});
```

Only the name is required.[^1] Send numbers as numbers, not text: `99.5`, not `"$99.50"`. Spell and capitalize a name the same way everywhere, or you risk two events where you meant one.

Three property names have a fixed meaning everywhere:[^2]

| Property | Meaning |
|---|---|
| `revenue` | Money earned, as a decimal number |
| `currency` | Three-letter code. Segment assumes US dollars if you leave it out |
| `value` | Worth of an event that brings in no money, such as a newsletter signup |

## Links and forms

A click that leaves the page can cancel the request. `trackLink` and `trackForm` hold the navigation for 300 ms so the event can leave:[^1]

```js
const link = document.getElementById('free-trial-link');
analytics.trackLink(link, 'Trial Link Clicked', { location: 'header' });

const form = document.getElementById('signup-form');
analytics.trackForm(form, 'Signup Submitted', { form: 'newsletter' });
```

Pass the element, not a CSS selector, and run the code after the page has loaded. `trackForm` fires on submit, not on success.[^1] If the form can fail, send the event from the server after it succeeds.

For redirects you do not control, turn on `keepalive` in the [load options](doc:segment/reference/load-options). It is limited to 64 KB, shared with every other keepalive request in flight.[^1]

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

`revenue` is after discounts and leaves out shipping and tax; `total` includes them.[^3] Destinations differ over which they read. Segment's cloud-mode Google Analytics 4 destination sends `total` as the purchase value unless you change the mapping,[^8] so GA4 will show more than a report built on `revenue`.

Segment removes duplicates by message ID, not by `order_id`, and its libraries make a new message ID for each event.[^4] Reloading a confirmation page that calls `track` therefore records a second order. Send orders once from the server when payment succeeds, or remember in your own code that the order was sent.

## Campaign data

Analytics.js reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` from the address and adds them to events while they are **in the address**. On the next page they are gone. Segment does this on purpose, so bookmarked and shared links do not carry old campaigns.[^1] If a purchase must carry its first campaign, store the values yourself and pass them in `campaign`:[^5]

```js
analytics.track('Order Completed', { order_id: '50314b8e' }, {
  campaign: { source: 'newsletter', medium: 'email', name: 'spring' }
});
```

Some Safari versions limit what scripts can read from the address, so expect some events to arrive without their campaign.[^6]

## Send to some tools only

The third argument can name destinations:

```js
analytics.track('Debug Note', {}, {
  integrations: { All: false, 'Google Analytics 4 Web': true }
});
```

Names are case-sensitive and must match the name given on the destination's page in Segment's documentation.[^1] The browser version of GA4, for example, is `Google Analytics 4 Web`,[^9] not `Google Analytics`. `All: false` does not stop the event reaching warehouses.[^7] Other ways to do this are in [Filter data](doc:segment/use/filter-data).

The samples here follow Segment's documentation and were not run against a live workspace.
