---
title: Track events
summary: Add data-umami-event="Name" to an element, or call umami.track('Name', {data}); event names are limited to 50 characters, attribute data is stored as strings, and revenue is an event with revenue and currency properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/track-events
  - https://umami.is/docs/tracker-functions
  - https://umami.is/docs/revenue
  - https://umami.is/docs/goals
order: 3
---

Events appear on the website's **Events** page as soon as they arrive; there is nothing to register first. Their data shows under the **Properties** tab.

## Without code

Add a data attribute to the element:

```html
<button data-umami-event="Signup button" data-umami-event-plan="pro">Sign up</button>
```

Each `data-umami-event-*` attribute becomes a property (`plan: "pro"`). Two things to know: values sent this way are always stored as strings, and other click listeners on the element do not fire when Umami handles the click.

## From JavaScript

```js
umami.track('Signup button');
umami.track('Signup button', { plan: 'pro', seats: 3 });
```

Data passed this way keeps its type (numbers, booleans, dates). The default page properties (URL, title, referrer, screen, language) are added automatically. Send events only after the tracker script has loaded.

## Page views by hand

With `data-auto-pageview="false"` on the script tag, send page views yourself. `umami.track()` sends the current page; an object replaces the payload; a function lets you change the defaults:

```js
umami.track(props => ({ ...props, url: '/checkout/step-2', title: 'Checkout step 2' }));
```

## Revenue

Revenue is an ordinary event with two properties, `revenue` and `currency` (ISO 4217; unrecognized codes fall back to USD):

```js
umami.track('checkout-cart', { revenue: 19.99, currency: 'USD' });
```

The **Revenue** report sums them over a period. There is no order ID handling, so guard against counting the same order twice in your own code.

## Limits

| Item | Limit |
|---|---|
| Event name | 50 characters |
| Event data | Not accepted without an event name |
| Distinct ID | 50 characters |

## Goals and funnels

Goals, funnels, journeys and retention are reports built on page views and events you already send, set up in the dashboard. No extra code is needed.

These samples follow Umami's documentation and were not run against a live instance.
