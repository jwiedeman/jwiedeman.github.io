---
title: Data layer and custom events
summary: Shopify's data layer is an event stream for pixels. How to add your own events to it, and how a theme script can get product data and react to the cart.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "they'll trigger customer events that are published to a Shopify data layer or event bus"
      - "Your pixel can subscribe to the events on this data layer"
  - url: https://help.pandectes.io/en/article/google-consent-mode-in-a-shopify-custom-pixel-gtagjs-egs4ti/
    quotes:
      - "A Shopify custom pixel runs in a sandboxed iframe with its own window, dataLayer and copy of gtag.js"
  - url: https://stape.io/blog/shopify-data-layer
    quotes:
      - "The easiest way to implement a Shopify data layer is with a dedicated app"
  - url: https://shopify.dev/docs/api/web-pixels-api/emitting-data
    quotes:
      - "Inside theme app extensions or within the <script> tag of theme.liquid files"
      - "Shopify.analytics.publish only exposes the method to publish custom events"
      - "partners and merchants cannot publish standard events"
      - "custom events should be prefixed with the app name or a unique identifier"
      - "Anything published to the custom event is passed to the customData field"
      - "then your app pixels might not be able to parse these custom fields"
      - "Custom events can be published by users, other developers and even visitors from their browser console"
      - "In Checkout and Customer Accounts, you can publish custom events from your UI extensions"
  - url: https://shopify.dev/docs/api/web-pixels-api/dom-events
    quotes:
      - "The API provides these events across the Storefront, Checkout and Thank you pages"
      - "The DOM Events API is not available on Customer Account pages, and the Order status page"
  - url: https://shopify.dev/docs/api/liquid/filters/json
    quotes:
      - "you don't need to wrap it in quotes because the json filter includes them"
      - "The json filter also escapes any quotes inside the output"
  - url: https://shopify.dev/docs/api/liquid/objects/variant
    quotes:
      - "The price of the variant in the currency's subunit"
      - "The value is output in the customer's local (presentment) currency"
      - "1000 Japanese yen is output as 100000"
  - url: https://shopify.dev/docs/api/liquid/objects/cart
    quotes:
      - "If the store uses multi-currency, then this is the same as the customer's local (presentment) currency"
  - url: https://shopify.dev/docs/api/liquid/filters/money_without_currency
    quotes:
      - "Formats a given price based on the store's HTML without currency setting"
  - url: https://shopify.dev/docs/api/liquid/objects/product
    quotes:
      - "The currently selected or first available variant of the product"
  - url: https://shopify.dev/docs/api/storefront-events-and-actions/events/listen
    quotes:
      - "the theme decides which ones exist"
      - "Calling updateCart emits them on any storefront"
      - "Standard storefront events fire regardless if buyer has consented to tracking"
      - "For analytics, use web pixels instead"
  - url: https://shopify.dev/docs/api/storefront-events-and-actions/events
    quotes:
      - "shopify:cart:lines-update Fires when cart lines are added, updated, or removed"
      - "shopify:product:select Fires when a buyer changes product options"
order: 2
---

Shopify has a data layer, but it is not `window.dataLayer`. Shopify publishes [customer events](doc:shopify/reference/events) such as `product_viewed` to an internal stream, and [pixels](doc:shopify/setup/add-scripts#custom-pixel) subscribe to it.[^1]

If a tag in your theme needs `window.dataLayer`, an app or your own code has to fill it. Stape, which sells such an app, calls an app the easiest way.[^3] A custom pixel has a `window` and `dataLayer` of its own,[^2] so what you push in one is invisible to the other.

| You want | Do this |
|---|---|
| Product, cart or purchase events in a pixel | Subscribe to the standard event. No theme change |
| Your own event in a pixel | Publish it from the theme, subscribe in the pixel |
| Data for a script that runs in the theme | Print it with Liquid |
| A theme script that reacts to the cart or a variant change | Listen for Shopify's storefront events, if the theme sends them |

## Publish your own event

In the theme or an app embed, publish a custom event when the newsletter form submits.[^4] This example records a submission attempt. To count accepted subscriptions, move the publish call into the form's success handler.

```html
<script>
  document.addEventListener('submit', function (e) {
    if (e.target.matches('#newsletter')) {
      Shopify.analytics.publish('mystore:newsletter_submit', { placement: 'footer' });
    }
  });
</script>
```

In the pixel:

```js
analytics.subscribe('mystore:newsletter_submit', (event) => {
  console.log(event.customData.placement); // "footer"
});
```

These samples follow Shopify's reference and were not run on a live store.

Your data arrives in `event.customData`. Shopify asks for a prefix in the name, so that it cannot collide with a standard event, and you cannot publish a standard event yourself.[^4] If you need extra data next to `product_viewed`, publish a second event.

App pixels may not understand your fields, so custom events are mostly for custom pixels. Anyone can also publish one from the browser console.[^4] Do not trust one for anything that matters, such as revenue.

The theme is not present in checkout. There, and in customer accounts, an app's UI extension has to publish the event.[^4]

## Clicks and forms without theme code

Pixels can also subscribe to [clicks, form submissions and input changes](doc:shopify/reference/events). These work on the storefront, in checkout and on the thank you page, but not on the order status page or customer account pages.[^5]

## React to the storefront in a theme script

Shopify also defines ordinary DOM events for the storefront, separate from the pixel stream. `shopify:cart:lines-update` fires when the cart changes, and `shopify:product:select` when the shopper changes options.[^12]

```js
document.addEventListener('shopify:cart:lines-update', (event) => {
  console.log(event.action, event.lines);
});
```

The theme decides which of these exist, so test on your own theme. Cart changes made through Shopify's `updateCart` action send them on any storefront. They fire whether or not the visitor has consented, and Shopify says to use pixels for analytics instead.[^11]

## Print data for a theme script

```liquid
{% if request.page_type == 'product' %}
  {%- assign v = product.selected_or_first_available_variant -%}
  <script>
    window.storeData = {
      productId: {{ product.id | json }},
      variantId: {{ v.id | json }},
      sku: {{ v.sku | json }},
      title: {{ product.title | json }},
      price: {{ v.price | divided_by: 100.0 | json }},
      currency: {{ cart.currency.iso_code | json }}
    };
  </script>
{% endif %}
```

This describes the variant that is selected when the page loads, or the first one available.[^10] If the shopper picks another, your script has to update the object. A theme that sends `shopify:product:select` tells you when.[^12]

Use `json`, without quotes around it. It adds the quotes and escapes the content,[^6] so a title such as `12" Pan` does not break the script.

Prices in Liquid are in the currency's subunit, and Shopify adds two zeros even for currencies without one: 1,000 yen is printed as `100000`.[^7] So divide by 100 for those currencies too. Do not use `money_without_currency` for numbers, because it follows the store's display format.[^9]

Price and currency belong together. Both follow the currency shown to the shopper, not the store's own,[^7][^8] so do not hard-code the currency.
