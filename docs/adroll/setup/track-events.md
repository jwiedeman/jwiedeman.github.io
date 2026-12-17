---
title: Track conversions and events
summary: Mark an audience as a conversion audience, then fill it either by URL rules or by calling adroll.track("purchase", ...) with the order value and ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/212628728-Conversions-Audiences
  - https://help.adroll.com/hc/en-us/articles/212014288-User-Events-vs-Event-JS-Match-Audiences
  - https://help.adroll.com/hc/en-us/articles/360045120371-User-Event-Audience
  - https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
  - https://help.adroll.com/hc/en-us/articles/360024510552-Set-Up-Your-Pixel-for-Dynamic-Ads
  - https://gist.github.com/dennismarlowe/090c96c6629d5ca2056a8394cc060c79
order: 3
---

AdRoll has no separate list of conversion actions. A conversion is any **audience** with the box **This is a conversion audience** ticked. Conversion audiences are shown with a `$` in front of their name. Shop integrations create one for checkouts automatically, such as `$ Shopify Checkout`.

## Pick an audience type

| Type | Fills when | Use it for |
|---|---|---|
| URL rule | The pixel loads on a page that matches a pattern, such as `/thank-you` | Purchases or sign-ups that end on their own page |
| **User Event** | Your code calls `adroll.track()` with one of the five [standard event names](doc:adroll/reference/events) | Purchases with a value, single-page apps, server events |
| **Event JS Match** | Your code calls `adroll.track('pageView', {"segment_name": "..."})` with the audience's ID | Button clicks or forms with no distinct URL |

Create each under **Audiences → Website Audiences → New Audience**, set how long a person stays in it ([[fact:adroll#audience_duration]]), and tick the conversion box where it applies.

## Send the order value

A URL rule records that a purchase happened, not what it was worth. To report revenue, call `track` with `purchase` on the confirmation page, after the pixel:

```html
<script type="text/javascript">
  adroll.track("purchase", {
    "order_id": "ORDER-12345",
    "currency": "USD",
    "conversion_value": "49.90",
    "products": [
      {"product_id": "SKU-1", "product_group": "GROUP-1", "quantity": 1, "price": "49.90", "category": "shoes"}
    ]
  });
</script>
```

Adapted from AdRoll's sample; not run. Fill the values from your shop's order data, not from text on the page where you can avoid it.

Details AdRoll documents:

- If the conversion audience has a default value, AdRoll uses it only when `conversion_value` is empty or not a number.
- Without `currency`, revenue is reported in USD. Reporting currencies are USD, EUR, GBP, AUD and JPY. Other currencies are converted to your account currency at daily rates.
- Values under $1 show as $0, so test with a product that costs more.
- `product_id` and `product_group` must match the IDs in your product feed, or dynamic ads cannot show the product.

AdRoll does not document whether it removes a repeated `order_id`. Make sure the confirmation page cannot fire twice, for example on reload.

## Shops and Tag Manager

Shop integrations send purchases with values on their own; do not add the code above as well. In Tag Manager, put the call in a Custom HTML tag fired by your purchase trigger and fill the values from data layer variables.

## Product pages

For [dynamic ads](https://help.adroll.com/hc/en-us/articles/360024510552-Set-Up-Your-Pixel-for-Dynamic-Ads), call `adroll.track("productView", {"products": [...]})` on each product page and `addToCart` when an item is added. Shop integrations do this and sync the feed for you.
