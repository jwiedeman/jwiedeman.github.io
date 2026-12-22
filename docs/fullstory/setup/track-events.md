---
title: Track events
summary: Fullstory captures clicks and page views without code; send business events with properties using FS('trackEvent'), with names up to 250 characters and at most 60 calls a minute.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020623274
    quotes:
      - "You can always search for users who clicked or tapped any CSS selector or text on your site or mobile app to get insights right away."
      - "Custom events with names longer than 250 characters will be rejected."
      - "event properties that are arrays of objects"
      - "we recommend adopting the Segment event schema"
      - "you will see 1 Order Completed event and 3 Product Purchased events"
      - "calculate the revenue from price and quantity property, if they're both available"
      - "we have integrations to pull in your events automatically"
      - "Wait up to 30 minutes, or refresh the page."
  - url: https://developer.fullstory.com/browser/capture-events/analytics-events/
    quotes:
      - "The maximum size is 512Kb."
      - "Sustained calls are limited to 60 calls per user per page per minute with a burst limit of 40 calls per second."
      - "Arrays of objects will not be indexed (arrays of strings and numbers will be indexed)"
  - url: https://developer.fullstory.com/browser/custom-properties/
    quotes:
      - "it is actually required that you omit these annotations for all custom properties"
      - "Fullstory will infer all Number types contained in the properties field as a real type."
      - "Types can be explicitly declared for any field in the properties collection via an optional schema field."
  - url: https://developer.fullstory.com/browser/set-page-properties/
    quotes:
      - "The end of the page is defined as any change to the URL host or path."
      - "This value will take precedence over any URL-based page definitions you may have previously created."
      - "the later API call will be ignored and will trigger a client API error"
  - url: https://help.fullstory.com/hc/en-us/articles/1500004101581
    quotes:
      - "use a single static pageName for the entire application, and add a dynamic page property that updates with each navigation"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624394
    quotes:
      - "navigate to Settings > Integrations > API Errors"
      - "that have occurred on your site in the past 24 hours"
  - url: https://help.fullstory.com/hc/en-us/articles/360020623234
    quotes:
      - "Properties names must start with an alphabetic character (A-Z or a-z)."
      - "alphanumeric characters (A-Z, a-z, or 0-9), underscores (_), or hyphens (-)"
order: 5
---

Clicks and page views can be searched without any setup.[^1] Send your own events for things the page does not show, such as a successful payment or a plan change.

```js
FS('trackEvent', {
  name: 'Order Completed',
  properties: {
    orderId: 'ORDER-1234',
    orderTotal: 259.98,
    currency: 'USD',
    products: [
      { productId: 'SKU-1', price: 129.99, quantity: 2 }
    ]
  }
});
```

This follows Fullstory's reference and was not run against a live account.

## Names and properties

- An event name can have up to [[fact:fullstory#event_name_length]]. Longer or empty names are rejected.[^1]
- Property names start with a letter and use only letters, digits, `_` and `-`.[^7]
- Types are inferred, and every number becomes a decimal. Add a `schema` to force another type. Do not add old suffixes such as `_str`; version 2 forbids them.[^3]
- An array of objects is ignored, except `products` on `Order Completed`. Arrays of strings or numbers are fine.[^2]

You can call `trackEvent` 60 times a minute per page, with bursts of 40 a second and 512 KB of properties per event.[^2] The caps on how many different names an account can use are under [Limits](doc:fullstory/reference/limits#browser-api-limits).

If you have no naming scheme yet, Fullstory suggests Segment's.[^1]

## Order Completed is special

Fullstory splits the `products` array into separate **Product Purchased** events, one per product, and works out `revenue` from `price` and `quantity`. An order with three products gives four events.[^1] Use the exact name `Order Completed`, and do not send `Product Purchased` yourself as well.

## Describe the page

For facts about the page rather than an action, such as its template, use:

```js
FS('setProperties', {
  type: 'page',
  properties: { pageName: 'Checkout', cart_size: 3 }
});
```

The values last until the host or path in the address changes, so a single-page app must send them again after each route change. `pageName` overrides page definitions based on the URL.[^4]

If the view changes but the path does not, for example with `#` routes, a second `pageName` is ignored and logged as an error.[^4] Keep one `pageName` for the app and put the view in another property, which can change.[^5]

## Check that events arrive

Look in **Settings → Integrations → API Errors**, which lists rejected events and properties from the past 24 hours.[^6] A new event can take up to 30 minutes to become searchable.[^1]

Segment and Tealium events can come in through those integrations with no extra code.[^1] Events from outside the browser go through the [server API](doc:fullstory/setup/server-side).
