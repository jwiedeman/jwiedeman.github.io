---
title: Track events
summary: Send events with pintrk('track', 'checkout', {...}) after the base code, including value, currency, order quantity, order ID, product IDs and an event_id.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - "pintrk('track', 'checkout', { value: 116, order_quantity: 2, currency: 'USD',"
      - 'The base code must run before the event code.'
      - 'you should place the base code and the checkout event code between the <head> and </head> tags on your checkout confirmation page'
      - 'On pages where you want to track conversions you should have two tags, the base code and the event code.'
      - 'you need to be sure that the event code runs only as a result of the action'
      - 'all pages of the partner''s website with the page visit event code will roll up into one page visit conversion metric'
      - 'We only offer reporting on the value and order_quantity event data at this time.'
      - 'Adding whitespace in the src attribute will break the code.'
      - 'doing so will affect your campaign''s targeting effectiveness'
      - 'In this case you do not need the base code'
      - 'which is set to be true if the event tracking call is successfully constructed, and false if an error is detected'
      - 'you can track your custom events in reports and use them for optimization'
      - 'Limit the name to 100 characters.'
  - url: https://help.pinterest.com/en/business/article/add-event-codes
    quotes:
      - 'only value and order_quantity event data are available for paid and organic conversion reporting'
      - 'String (order_id is required for conversion analysis reporting)'
      - 'One of the following: AED, AMD, ARS, AUD, AZN'
      - 'Dynamic retargeting PageVisit AddToCart Checkout None Product ID Value Currency None'
      - 'Conversion insights PageVisit AddToCart Checkout None Currency None'
  - url: https://help.pinterest.com/en/business/article/verify-the-pinterest-tag
    quotes:
      - 'check to make sure the tag will not fire again when a user reloads the checkout confirmation page'
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'You can custom-define up to 15 types of events for every advertiser ID.'
order: 2
---

```js
pintrk('track', 'checkout', {
  value: 116.00,
  order_quantity: 2,
  currency: 'USD',
  order_id: 'ORDER-1001',
  event_id: 'ORDER-1001',
  line_items: [
    {product_id: '11', product_name: 'Pillows (Set of 2)', product_price: 48.00, product_quantity: 1},
    {product_id: '15', product_name: 'Pillows, Large (Set of 2)', product_price: 68.00, product_quantity: 1}
  ]
});
```

This follows Pinterest's documented example[^1] and was not run against a live tag. The [base code](doc:pinterest-ads/setup/install) must run first.[^1] All event names are in the [events reference](doc:pinterest-ads/reference/events).

## Where to put it

Put the call where the action is certain. For a checkout, that is the head of the order confirmation page. For a click or a form, it is inside the handler for that action.[^1] Make sure that reloading the confirmation page does not send the checkout again.[^3]

The base code does not replace a `pagevisit` event. Pinterest asks for both on any page you want to track,[^1] so send `pagevisit` on product and other key pages. Pinterest cannot split one event by address, so every page that sends `pagevisit` adds to the same count.[^1]

## Which data matters

Pinterest says only `value` and `order_quantity` appear in conversion reports, and the rest is for audiences.[^1][^2] Other features need more:[^2]

| To use | Send events | With |
|---|---|---|
| Conversion insights | `pagevisit`, `addtocart`, `checkout` | `currency` |
| Dynamic retargeting | `pagevisit`, `addtocart`, `checkout` | `product_id`, `value`, `currency` |

- `value` is a number and `order_quantity` a whole number, not text.
- `currency` accepts 70 codes, listed in Pinterest's help.[^2]
- `order_id` is required for what Pinterest calls conversion analysis reporting.[^2]
- `event_id` is for [deduplication](doc:pinterest-ads/setup/deduplication) with server events.
- Pass real values from the page. Hard-coded amounts make every order look the same.

## Find errors with the callback

`pintrk` takes a function as its last argument. Pinterest calls it with `false` and a message if the event could not be built:[^1]

```js
pintrk('track', 'checkout', {value: 116.00, order_quantity: 2}, function (ok, error) {
  if (!ok) console.log(error);
});
```

## Image-only events

Each event can also be sent as an image, which is what the `<noscript>` part does:[^1]

```
https://ct.pinterest.com/v3/?tid=YOUR_TAG_ID&event=checkout&ed[value]=10.00&ed[order_quantity]=2&noscript=1
```

A space in the address breaks it. The image works without the base code, but Pinterest says ads are then targeted less well, and recommends using both.[^1]

## Custom events

Any other name is a custom event: letters, digits, `_` and `-`, ignoring case.[^1] The limit is [[fact:pinterest-ads#custom_event_limit]].[^4] Map each to a standard event. You can then report on it and use it for optimization.[^1]
