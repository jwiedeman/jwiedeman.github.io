---
title: Ecommerce
summary: Standard ecommerce recorded finished orders. Enhanced Ecommerce, from May 2014, added product views, carts, checkout steps, promotions and refunds.
status: proven
checked: 2026-12-23
sources:
  - url: https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/analytics.v3.json
    quotes:
      - "Indicates whether ecommerce tracking is enabled for this view (profile)."
      - "Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled."
  - url: https://analytics.googleblog.com/2014/05/better-data-better-decisions-enhanced.html
    quotes:
      - "May 30, 2014"
      - "Earlier this week, we announced the beta launch of Enhanced Ecommerce for Google Analytics"
      - "With refund support"
  - url: https://www.google-analytics.com/plugins/ua/ecommerce.js
    quotes:
      - "{id:\"ti\",affiliation:\"ta\",revenue:\"tr\",tax:\"tt\",shipping:\"ts\",currency:\"cu\"}"
      - "Transaction id is a required field."
  - url: https://github.com/google/closure-compiler/blob/master/contrib/externs/google_analytics_api.js
    quotes:
      - "_addTrans = function(orderId, affiliation, total, opt_tax, opt_shipping, opt_city, opt_state, opt_country)"
      - "_addItem = function(orderId, sku, name, category, price, quantity)"
  - url: https://www.google-analytics.com/plugins/ua/ec.js
    quotes:
      - "\"detail checkout checkout_option click add remove purchase refund\".split(\" \")"
      - "\"promo_click\"==a?b.promoAction=\"click\""
      - "a.promoView&&y(a.promoView.promotions,this.c,this)"
      - "y(b.products,this.j,this)"
      - "a.currencyCode&&(this.d=a.currencyCode)"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "If not sent, this value will be automatically calculated"
      - "can be sent when Product Action is set to 'purchase' or"
      - "using the product quantity and price fields of all products"
      - "The total value of the transaction, including tax and shipping."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Don't include shipping or tax."
      - "Set value to the sum of (price * quantity) for all items in"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Web purchase counts should match closely."
      - "they're already counted as Once per event in UA"
order: 5
---
Both kinds had to be switched on in each [view](doc:universal-analytics/setup/views-and-filters), with ecommerce first and Enhanced Ecommerce as an extra switch.[^1] A few finer rules are in [Limits](doc:universal-analytics/reference/limits#ecommerce).

On 23 December 2026 we loaded Google's live scripts into a simulated page and read the requests they tried to send. For `analytics.js` we set a test address, because the current file sends only the first hit to Google by default. The first three samples below come from that test, and each sent the order it describes.

## Standard ecommerce

One transaction and its items, sent from the confirmation page. In `analytics.js` it was a plugin with these field names,[^3] and in `ga.js` a set of functions.[^4]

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

In `ga.js`, two products in one order with the same SKU became one. In our test the second replaced the first, and only one item was sent.

## Enhanced Ecommerce

Enhanced Ecommerce was announced in May 2014.[^2] You described products, set one action, and the next hit carried both. In our test the hit after that carried neither. If no hit followed, nothing was sent.

```javascript
ga('require', 'ec');
ga('ec:addProduct', { id: 'P12345', name: 'Canvas tote', category: 'Bags', brand: 'Acme', variant: 'Navy', price: '29.20', quantity: 1 });
ga('ec:setAction', 'purchase', { id: 'T12345', affiliation: 'Web shop', revenue: '37.39', tax: '2.85', shipping: '5.34', coupon: 'SUMMER' });
ga('send', 'pageview');
```

These were the actions.[^5] The last column is what sites usually did, not a rule.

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

- Checkout steps were numbers, so an old export may show only "Step 2". Their [names](doc:universal-analytics/reference/limits#ecommerce) were not in the code.
- A refund carried the transaction ID of its order.[^6]
- If `revenue` was missing, Google added up price times quantity.[^6]

## In the tag manager data layer

Many sites still push this shape, which Google's plugin reads:[^5]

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

Order counts should be close, because both count each purchase rather than one per session.[^8] Revenue can differ more. Universal Analytics `revenue` was defined as the total including tax and shipping,[^6] while GA4's `value` leaves them out.[^7] See [GA4 ecommerce](doc:google-analytics/setup/ecommerce) and the [event mapping](doc:universal-analytics/reference/ga4-mapping#ecommerce).
