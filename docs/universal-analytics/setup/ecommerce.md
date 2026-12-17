---
title: Ecommerce
summary: Standard ecommerce recorded finished orders. Enhanced Ecommerce, from May 2014, added product views, carts, checkout steps, promotions and refunds.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20221229130159/https://developers.google.com/analytics/devguides/collection/analyticsjs/ecommerce
  - https://web.archive.org/web/20221226171321/https://developers.google.com/analytics/devguides/collection/analyticsjs/enhanced-ecommerce
  - https://web.archive.org/web/20221209211217/https://developers.google.com/analytics/devguides/collection/gajs/gaTrackingEcommerce
  - https://web.archive.org/web/20230101032257/https://developers.google.com/analytics/devguides/collection/ua/gtm/enhanced-ecommerce
  - https://web.archive.org/web/20230117123640/https://developers.google.com/analytics/devguides/migration/ua/analyticsjs-to-gtagjs
  - https://analytics.googleblog.com/2014/05/better-data-better-decisions-enhanced.html
  - https://support.google.com/analytics/answer/6014841
  - https://support.google.com/analytics/answer/11986666
order: 5
---

Both kinds had to be switched on in each [view](doc:universal-analytics/setup/views-and-filters). Until then the reports stayed empty. The two could not be used together on one property.

## Standard ecommerce

One transaction and its items, sent from the confirmation page.

```javascript
// analytics.js
ga('require', 'ecommerce');
ga('ecommerce:addTransaction', { id: '1234', affiliation: 'Acme', revenue: '11.99', shipping: '5', tax: '1.29' });
ga('ecommerce:addItem', { id: '1234', name: 'Canvas tote', sku: 'DD23444', category: 'Bags', price: '11.99', quantity: '1' });
ga('ecommerce:send');
```

```javascript
// ga.js: the order of the values is fixed
_gaq.push(['_addTrans', '1234', 'Acme', '11.99', '1.29', '5', 'San Jose', 'California', 'USA']);
_gaq.push(['_addItem', '1234', 'DD23444', 'Canvas tote', 'Bags', '11.99', '1']);
_gaq.push(['_trackTrans']);
```

In `ga.js`, two products in one order with the same SKU were recorded as one, and `1,996.00` was read as 1.996.

## Enhanced Ecommerce

You described products, set one action, and the next hit carried both. If no hit followed, nothing was sent.

```javascript
ga('require', 'ec');
ga('ec:addProduct', { id: 'P12345', name: 'Canvas tote', category: 'Bags', brand: 'Acme', variant: 'Navy', price: '29.20', quantity: 1 });
ga('ec:setAction', 'purchase', { id: 'T12345', affiliation: 'Web shop', revenue: '37.39', tax: '2.85', shipping: '5.34', coupon: 'SUMMER' });
ga('send', 'pageview');
```

| Action | Meant | Usual hit |
|---|---|---|
| (impression, no action) | Product shown in a list | Page view |
| `click` | Clicked a product in a list | Event |
| `detail` | Opened a product page | Page view |
| `add`, `remove` | Changed the cart | Event |
| `checkout` with `step` | Reached a checkout step | Page view |
| `checkout_option` | Chose delivery or payment | Event |
| `purchase` | Completed an order | Page view |
| `refund` | Refunded all or part | Non-interaction event |
| `promo_click` | Clicked an internal banner | Event |

- Checkout steps were numbers. Their names were typed into **Ecommerce Settings** in each view, so an old export may show only "Step 2".
- Refunds were accepted for six months after the order and needed the same transaction ID.
- If `revenue` was missing, Google added up price times quantity.

## In the tag manager data layer

Many sites still push this shape:

```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    currencyCode: 'EUR',
    purchase: {
      actionField: { id: 'T12345', revenue: '37.39', tax: '2.85', shipping: '5.34' },
      products: [{ name: 'Canvas tote', id: 'P12345', price: '29.20', quantity: 1 }]
    }
  }
});
```

`actionField`, `products`, `impressions` and `currencyCode` mark it as the Universal Analytics format. GA4 expects `items`, with `item_id` and `item_name`. Before you change it, check which other tags read the old format: advertising tags often do.

## Comparing old orders with GA4

Order counts should be close, because both count each purchase rather than one per session. Revenue can differ more. Universal Analytics `revenue` was defined as the grand total and could include tax and shipping, while GA4's `value` leaves them out. See [GA4 ecommerce](doc:google-analytics/setup/ecommerce) and the [event mapping](doc:universal-analytics/reference/ga4-mapping#ecommerce).
