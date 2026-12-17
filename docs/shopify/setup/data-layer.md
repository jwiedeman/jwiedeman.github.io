---
title: Data layer and custom events
summary: Shopify does not fill window.dataLayer. It sends customer events to pixels, and you publish your own events with Shopify.analytics.publish.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/api/web-pixels-api
  - https://shopify.dev/docs/api/web-pixels-api/emitting-data
  - https://shopify.dev/docs/api/web-pixels-api/dom-events
  - https://shopify.dev/docs/apps/build/marketing/pixels
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/gtm-tutorial
  - https://shopify.dev/docs/api/liquid/filters/json
  - https://shopify.dev/docs/api/liquid/objects/product
order: 2
---

Shopify has a data layer, but it is not `window.dataLayer`. Shopify sends [customer events](doc:shopify/reference/events) such as `product_viewed` to an internal stream that only pixels can subscribe to. Nothing is pushed to `window.dataLayer` unless your theme, an app or you put it there. Shopify's own Dawn theme does not.

Many guides describe a built-in `dataLayer` holding `product_viewed`, customer email and cart contents. It does not exist.

| You want | Do this |
|---|---|
| Product, cart or purchase events in a pixel | Subscribe to the standard event. No theme change |
| Your own event in a pixel | Publish it from the theme, subscribe in the pixel |
| Data for a script that runs in the theme | Print it with Liquid |

## Publish your own event

In the theme or an app embed:

```html
<script>
  document.addEventListener('submit', function (e) {
    if (e.target.matches('#newsletter')) {
      Shopify.analytics.publish('mystore:newsletter_signup', { placement: 'footer' });
    }
  });
</script>
```

In the pixel:

```js
analytics.subscribe('mystore:newsletter_signup', (event) => {
  console.log(event.customData.placement); // "footer"
});
```

- Your data arrives in `event.customData`, not `event.data`.
- Prefix the name. You cannot publish an event with a standard name, and you cannot add fields to a standard event. To get extra data, publish a second event.
- App pixels may ignore names they do not know. Custom events are mostly for custom pixels.
- Anyone can publish an event from the browser console. Do not trust one for anything that matters, such as revenue.

Inside checkout there is no theme code. An app extension has to publish the event, using `analytics.publish`.

## Clicks and forms without theme code

Pixels can also subscribe to `clicked`, `form_submitted`, `input_focused`, `input_blurred` and `input_changed`. These work on the storefront, in checkout and on the thank you page, but not on the order status page or customer account pages.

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

Use `json`, without quotes around it. It adds the quotes and escapes the content, so a title such as `12" Pan` does not break the script. Do not use `money_without_currency` for numbers: it follows the store's display format, so `1.234,50` is a possible result. Prices in Liquid are whole numbers of hundredths, even for currencies without cents, so dividing by 100 is always right.
