---
title: Track events
summary: Add data-umami-event="Name" to an element, or call umami.track('Name', {data}). Names are cut at 50 characters, attribute values are stored as text, and revenue needs both a revenue and a currency property.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/track-events
    quotes:
      - "Event names are limited to 50 characters."
      - "Event data cannot be sent without an event name."
      - "All event data will be saved as a string using this method."
      - "Other event listeners inside the element will not be triggered."
      - "Once your events are recorded, they will be available on your website Events page."
      - "Your custom data can be accessed under the Properties tab on the Events page."
  - url: https://umami.is/docs/tracker-functions
    quotes:
      - "Numbers Max precision of 4."
      - "Strings Max length of 500."
      - "Arrays Converted to a string, max length of 500."
      - "Objects Max of 50 properties. Arrays are considered 1 property."
      - "When tracking events, the default properties are included in the payload."
      - "The above will only send the properties website, url and title. If you want to include existing properties, pass in a function"
  - url: https://umami.is/docs/revenue
    quotes:
      - "The tracked event must be passed along with the two dynamic data properties revenue and currency."
      - "If a currency code (ISO 4217) is not recognized, the insight will default to USD."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/send/request-schema.ts
    quotes:
      - "Value must not start with =, +, -, @, tab, or carriage return"
      - "// Mirrors the condition saveEvent uses to decide whether revenue is written."
      - "typeof currencyValue === 'string' && !!currencyValue.trim() &&"
      - "name: safeStringParam().optional(), tag: safeStringParam().optional(),"
      - "Numbers fit Postgres Decimal(19,4)"
  - url: https://umami.is/docs/cloud/changelog
    quotes:
      - "Connect a payment provider (Stripe, Paddle, Lemon Squeezy, Dodo Payments, Polar, or WooCommerce) to import payments and refunds as revenue"
      - "Added Integrations under Settings for Pro and Business plans."
  - url: https://umami.is/docs/cloud/faq
    quotes:
      - "each event data property stored counts as one event"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/tracker/index.ts
    quotes:
      - "NOTE: event names will be truncated past 50 characters"
      - "document.addEventListener('click', onClick, true);"
order: 3
---

To track an event in Umami, add `data-umami-event="Name"` to the element people click, or call `umami.track('Name')` in JavaScript. There is nothing to register first. An event appears on the website's **Events** page once it arrives, and its data under the **Properties** tab.[^1]

## Without code

```html
<button data-umami-event="Signup button" data-umami-event-plan="pro">Sign up</button>
```

Each `data-umami-event-*` attribute becomes a property, here `plan`. The value is always stored as text,[^1] so send numbers, dates and true/false values from JavaScript instead.

Umami's documentation warns that other event listeners inside the element will not fire.[^1] We found nothing in the v3.5.1 tracker that stops them: it listens for clicks on the whole document.[^7] If the button already does something, click it once and check.

## From JavaScript

```js
umami.track('Signup button');
umami.track('Signup button', { plan: 'pro', seats: 3 });
```

Page address, title, referrer and the other defaults are added for you.[^2] The tracker must have loaded first. With a `defer` script, a call that runs while the page is still loading throws an error, so guard it with `window.umami?.track(...)` or call it from a click.

To send a page view yourself, pass a function that changes the defaults:

```js
umami.track(props => ({ ...props, url: '/checkout/step-2', title: 'Checkout step 2' }));
```

Pass a plain object instead and only the fields in it are sent.[^2] You then have to supply `website` yourself, and you lose the referrer, hostname and screen size unless you add them.

## Revenue

```js
umami.track('Purchase', { revenue: 19.99, currency: 'USD' });
```

Both properties are required.[^3] If `currency` is missing, the event is saved but no revenue is.[^4] A code Umami does not know is reported as US dollars.[^3]

Nothing in this format identifies the order, so a reloaded thank-you page counts the sale twice. Keep a flag in your own code. On Cloud Pro and Business you can import payments and refunds from Stripe, WooCommerce and others instead.[^5] Do one or the other, or you will count every sale twice.

## Limits

| Item | Limit |
|---|---|
| Event name | 50 characters;[^1] the rest is cut off[^7] |
| First character of a name or tag | Not `=`, `+`, `-`, `@`, a tab or a carriage return; the event is rejected[^4] |
| Text values | 500 characters[^2] |
| Numbers | 4 decimal places[^2][^4] |
| Properties | 50 per event; an array counts as one and is stored as text[^2] |

On Cloud, each stored property also [counts as an event](doc:umami/admin/plans#event-properties-count-as-events) on your bill.[^6]

These samples follow Umami's documentation. We did not run them against a live server.
