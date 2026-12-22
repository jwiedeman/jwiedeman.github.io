---
title: "Inventory"
group: "Browsing"
order: 4
summary: "How to record whether a product could be bought when someone looked at it, so that weak demand and an empty shelf stop looking the same."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/item-scoped-ecommerce
    quotes:
      - "to capture whether a product is in stock, you can add the following in_stock custom parameter to the event"
      - "To analyze item-scoped custom parameters, you must create an item-scoped custom dimension."
  - url: https://schema.org/ItemAvailability
    quotes:
      - "A list of possible product availability options."
      - "BackOrder Discontinued InStock InStoreOnly"
      - "InStoreOnly LimitedAvailability MadeToOrder OnlineOnly OutOfStock PreOrder"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The number of users who purchased a product(s) divided by the number of users who viewed the same product(s)."
      - "This metric counts the quantity of items in view_item events."
  - url: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
    quotes:
      - "Product structured data in the initial HTML for best results."
      - "can make Shopping crawls less frequent and less reliable, which can be an issue for fast-changing content like product availability and price"
  - url: https://woocommerce.com/document/managing-orders/order-statuses/
    quotes:
      - "The order is awaiting payment confirmation. Stock is reduced, but you need to confirm payment."
      - "If stock was previously reduced for the order, WooCommerce returns it to inventory when the order status changes to Failed."
---

Analytics does not know your stock. A product page that sells nothing because size M ran out looks exactly like a product nobody wants. Fix that by attaching the stock state to the product at the moment it is viewed. Leave the counting of units to the shop or warehouse system, which is the only place where the number is right.

## Add a stock field to each item

GA4's own documentation uses stock as its example of a custom item field: `in_stock: true` inside the item.[^1] A few named states tell you more than yes or no:

```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'view_item',
  ecommerce: {
    currency: 'USD',
    value: 24.00,
    items: [{
      item_id: 'TOTE-01',
      item_name: 'Canvas tote',
      item_variant: 'Navy',
      price: 24.00,
      quantity: 1,
      stock_status: 'OutOfStock'
    }]
  }
});
```

Borrow the names from schema.org's availability list, which includes `InStock`, `OutOfStock`, `BackOrder`, `PreOrder` and `MadeToOrder`.[^2] If the [product markup](doc:concepts/seo/product-schema-validation) on your pages states availability, you already produce one of these values.

The field shows up in GA4 reports only after you create an [item-scoped custom dimension](doc:google-analytics/setup/custom-dimensions) for it.[^1] Those are [limited in number](doc:concepts/ecommerce-tracking/product-data-layer#limits), so spend one on the state and not on several versions of it.

Send the state, not the number of units. A raw count makes hundreds of tiny groups in a report, and anyone can read it in the page source. If low stock matters to you, use one band for it, such as schema.org's `LimitedAvailability`.[^2] Never put stock in `quantity`: GA4's **Items viewed** metric adds that field up.[^3]

## Variants hide the problem

A product can be "in stock" while the only size people want is gone. Send the state of the selected variant, and send `view_item` again when the shopper picks another. If nothing is selected at first, record how much of the range can be bought, for example `some-variants-out`.

## Record what people do when they cannot buy

These are your own event names, since they describe things particular to your shop:

| Moment | Example event | What it tells you |
|---|---|---|
| Shopper picks an unavailable option | `select_unavailable` | Demand you could not serve |
| Shopper asks to be told when it returns | `back_in_stock_signup` | The strongest sign of that demand |
| Cart or checkout rejects an item | `stock_error` | Stock ran out between page and payment |

Send the product with each one. Keep the email address from the sign-up form out of analytics: see [personal data in analytics](doc:concepts/consent-and-privacy/pii-exposure).

## Read the result

Compare views, carts and purchases by stock state. GA4's **Purchase-to-view rate** divides users who bought a product by users who viewed it,[^3] so time spent out of stock pulls it down. Split by state before you blame the price or the photos. Also list products with many out-of-stock views that ads still send people to, because that traffic is paid for and cannot convert.

## Where the state goes wrong

**Cached pages.** The page may have been built hours ago. If your [cache](doc:concepts/web-performance/caching) keeps product pages, read the state from the same live request that controls the buy button.

**Stock moves before money does.** In WooCommerce an order on hold has already reduced stock while its payment is unconfirmed, and the units come back if the payment fails.[^5] A product can be sold out for a while with no sale to explain it.

**Search and tag disagree.** Your analytics field does nothing for Google's shopping crawls, which read the page's product markup. Google warns that markup generated by JavaScript can make its shopping crawls less frequent and less reliable, a problem for facts that change as fast as availability.[^4] It recommends putting the markup in the initial HTML.[^4] Use one source for both.
