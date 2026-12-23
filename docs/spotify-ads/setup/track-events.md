---
title: Track conversion events
summary: 'Call spdt() with lead, signup, product, addtocart, checkout, purchase or a custom event where the action happens, with value and currency for revenue and event_id when the server sends the same event.'
status: proven
checked: 2026-12-22
sources:
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 't.on("purchase",r)'
      - 'this.fields={event_id:_()}'
      - 'querySelectorAll(''script[type="application/ld+json"]'')'
      - 'void 0!==e&&null==n&&(i[t]=e)'
      - '!0===t.autoCaptureOptIn'
      - 't.dataLayer;if(!Array.isArray(e))return null'
      - 'trigger_source:"manual"},e),"purchase"'
  - url: https://help.adanalytics.spotify.com/spotify-pixel-placement-best-practices
    quotes:
      - 'Purchase confirmation page, subscription page'
      - 'Sign up completion page, sign up button click'
      - 'Action of adding item to cart'
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'Data sources must be passing revenue tracking events, like purchases or leads, with value and currency parameters'
      - 'Revenue tracking events must include currency and value parameters'
      - 'Custom events are defined by the user when setting up and connecting the data source to Spotify and can''t be renamed'
      - 'Include event_id when you send the same event from browser pixel + server so Spotify can dedupe.'
      - 'The total amount of revenue attributed from purchase or lead events'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'auto_capture_fields list of up to six commerce fields to auto-collect from a page''s structured data (VALUE, CURRENCY, PRODUCT_NAME, PRODUCT_ID, PRODUCT_VENDOR, PRODUCT_TYPE)'
order: 2
---

Each event is one `spdt()` call after the [base code's](doc:spotify-ads/setup/install) `conf` line.

```javascript
spdt('purchase', {
  value: 133.55,
  currency: 'USD',
  quantity: 2,
  order_id: 'ORDER-12345',
  event_id: 'ORDER-12345'
});
```

Not run. The names come from Spotify's pixel script.[^1]

| Action | Call | Where |
|---|---|---|
| Product view | `product` | Product pages |
| Lead | `lead` | After a form is sent |
| Sign-up | `signup` | After registration |
| Add to cart | `addtocart` | When an item is added |
| Start checkout | `checkout` | When checkout begins |
| Purchase | `purchase` | Order confirmation page[^2] |
| Custom | `custom_event_1` to `custom_event_5` | Anything else, up to [[fact:spotify-ads#custom_events]][^3] |

Spotify's placement guide accepts either the button click or the completion page for leads.[^2] Prefer the completion page: a click on "Submit" also counts the forms that failed. A purchase call on every page turns every visit into a sale.

## Revenue

Send `value` and `currency` together on purchases, or on leads that have a value. Attributed revenue, average order value and return on ad spend are calculated from them.[^3] The value must be a plain number; [a currency sign or a thousands comma breaks it](doc:spotify-ads/reference/events#pixel-parameters).

## Avoid counting twice

If your server also sends the event through the [Conversions API](doc:spotify-ads/setup/server-side#deduplication-with-the-pixel), give both the same `event_id`.[^3] Reloading a confirmation page sends the purchase again, so mark the order as tracked and skip the second call.

## Let the pixel fill in product details

A pixel setting called auto-capture can collect up to six fields from the page: value, currency, and the product's name, ID, vendor and type.[^4] It works on `product`, `addtocart`, `checkout` and `purchase`, reads JSON-LD, microdata, Open Graph tags and then the `dataLayer`, and fills only the fields your call left out.[^1] It does not send the event for you, so the `spdt()` call is still needed.

Be careful with it on purchases. The price it finds is the price of one product (in the `dataLayer`, the first item), not the order total, so always pass `value` yourself.

## Custom events

Custom events cannot be renamed. Reports show "Custom Event 1" and so on,[^3] so keep a written list of what each number means.

Every parameter is in the [events reference](doc:spotify-ads/reference/events).
