---
title: Purchase event and products string
summary: Track orders in Adobe Analytics with the purchase event, a purchaseID and s.products written as category;product;quantity;price;events;eVars. Includes merchandising eVars.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
    quotes:
      - 'string that contains multiple delimited fields per product'
      - 'The maximum length for this field is 100 bytes.'
      - 'If quantity is more than one, set price to the total and not the individual product price.'
      - 'Do not include the currency symbol in this field. This field only applies to hits with the purchase event.'
      - 'Delimit multiple merchandising eVars with a pipe'
      - 'The maximum length for the entire `products` string is 64k bytes.'
      - 'If a product name includes a comma, AppMeasurement parses it as the start of a new product.'
      - 'If this variable is set in a hit without the [`events`]'
      - 'If both XDM fields are present, `xdm.productListItems[].SKU` is used.'
      - 'Price is mapped to `xdm.productListItems[].priceTotal`.'
      - 'Adobe recommends `categoryID` since it is standard XDM'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
    quotes:
      - 'Revenue is not multiplied by the quantity field.'
      - 'it passes $4.50'
      - 'Orders are mapped to `xdm.commerce.purchases.value`.'
      - 'This temporary purchase ID only applies to the visitor of the hit. The previous 5 temporary purchase ID''s are stored'
      - 'All conversion variables, including the purchase event, do not appear in reporting.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
    quotes:
      - 'Purchase ID''s apply to all visitors and expire after 37 months.'
      - 'This variable can store a maximum of 20 bytes; values longer than 20 bytes are truncated.'
      - 'Only use alpha-numeric characters to populate this variable.'
      - 'Do not use a randomization function to generate a purchase ID.'
      - 'In data feeds, the `duplicate_purchase` column is set to `1`.'
      - 'all conversion data (such as eVars and events) do not show in reporting'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
    quotes:
      - 'Increments the [''Product Views'']'
      - 'Increments the [''Carts'']'
      - 'Increments the [''Cart Additions'']'
      - 'Increments the [''Cart Removals'']'
      - 'Increments the [''Cart Views'']'
      - 'Increments the [''Checkouts'']'
      - 'takes values set in the `products` variable to calculate [''Units'']'
      - 'You can set currency events in the `products` variable if you want to attribute the event to only that product.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/evar-merchandising.md
    quotes:
      - 'A standard eVar holds one persisted value per visitor that receives credit for every success event. A merchandising eVar holds one persisted value per product'
      - 'On hits that contain both products and a configured binding event'
      - 'Every product in the binding hit receives the same value'
      - 'Each product''s binding has its own expiration, counted from when that product was bound.'
      - 'A staged value receives no credit until it is bound to a product.'
      - 'is used if no binding event is explicitly selected'
      - 'To bind persisted values to a dimension other than products, consider using'
      - 'because it''s the eVar''s most recent value'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar-merchandising.md
    quotes:
      - 'The empty placeholders for quantity, revenue, and events are required even if you don''t use them. Without them, the eVar value is ignored.'
      - 'when products in the same hit need different values'
      - 'when the value is known before the product, such as the search term or internal campaign'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
    quotes:
      - 'A merchandising eVar no longer credits success events that aren''t tied to a product.'
      - 'This option is not available for merchandising eVars.'
      - 'Changing this setting without updating your implementation accordingly causes lost data.'
order: 6
---

To record an order in Adobe Analytics, send the `purchase` event with the items in `s.products` and the order number in `s.purchaseID`. The event adds one order; the products string supplies units and revenue.[^2] Products go through that one string variable at every step, from product view to checkout. A misplaced semicolon or comma in that string shifts values into the wrong field, and nothing warns you.

## The products string

Each product is six fields separated by semicolons. Products are separated by commas.[^1]

```
category;product;quantity;price;events;eVars
```

| Field | Notes[^1] |
|---|---|
| Category | Optional, up to 100 bytes. You can leave it empty and classify products instead |
| Product | Required, up to 100 bytes. Use a stable ID such as the SKU, and add names with [classifications](doc:adobe-analytics/setup/classifications) |
| Quantity | Used only on hits with `purchase` |
| Price | The **total** for the line, not the unit price. Used only with `purchase`. No currency symbol |
| Events | Events tied to this product, with their values. Separate several with a pipe character |
| eVars | [Merchandising eVars](#merchandising-evars) such as `eVar3=Search`. Separate several with a pipe character |

The whole string can be 64 KB. Remove semicolons, commas and pipes from names and values before you build it; a comma inside a product name starts a new product and shifts every later field.[^1]

```js
// Product page
s.events   = "prodView";
s.products = ";SKU-1001";

// Order: two lines, totals per line, shipping as currency event10
s.events     = "purchase,event10";
s.products   = ";SKU-1001;2;59.98,;SKU-2002;1;15.00;event10=4.95";
s.purchaseID = "ORDER12345";
s.currencyCode = "USD";
```

These samples follow Adobe's syntax and were not run against a report suite. A currency event inside the string belongs to that product only,[^4] so here SKU-2002 carries all the shipping.

Revenue is not multiplied by quantity: `";Socks;5;4.50"` records $4.50, not $22.50.[^2] A hit with `s.products` and no events counts a Product View.[^1]

With the Web SDK, products go in `xdm.productListItems[]`: `SKU` (or `name`), `quantity`, `priceTotal`, and `productCategories[0].categoryID`.[^1] Orders are `xdm.commerce.purchases.value`.[^2] See [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk) for a full example.

## The commerce events

Each event in `s.events` raises one or more built-in metrics:[^4]

| Event | Metric |
|---|---|
| `prodView` | Product Views |
| `scOpen` | Carts |
| `scAdd` | Cart Additions |
| `scRemove` | Cart Removals |
| `scView` | Cart Views |
| `scCheckout` | Checkouts |
| `purchase` | Orders, plus Units and Revenue from the products string |

## Stop duplicate orders

Send a `purchaseID` with every order, up to 20 alphanumeric bytes. Adobe treats any later hit with the same ID, from any visitor, as a duplicate for [[fact:adobe-analytics#purchaseid_expiry]]. All eVars and events on the duplicate are left out of reports, not only the order.[^3] Longer IDs are cut to 20 bytes, so two that share their first 20 count as one order. Use the real order number; Adobe warns against random IDs,[^3] which defeat the check.

Without a `purchaseID`, Adobe builds a temporary one from the hit and keeps the last five per visitor,[^2] which protects only against that visitor's recent orders. In data feeds, deduplicated hits have `duplicate_purchase = 1`.[^3]

## Merchandising eVars

A normal eVar holds one value per visitor, so in a basket of several products the most recent search term takes credit for all of them. A **merchandising eVar** keeps one value per product.[^5] Turn it on with **Enable Merchandising** in the eVar's settings, and only for eVars that describe how products are found or bought: a merchandising eVar no longer credits events that have no product.[^7] Then choose the syntax:[^5][^6]

| | Product syntax | Conversion variable syntax |
|---|---|---|
| Where the value goes | Inside the products string, sixth field | In the eVar itself, like any eVar |
| When it binds | On that hit, to that product | When a hit has products and a **binding event** you choose, such as `prodView` or `scAdd` |
| Different values per product in one hit | Yes | No, all products on the hit get the same value |
| Typical use | Values you know when you build the products string | Values known before the product, such as the internal search term |

```js
// Product syntax; the empty fields are required
s.products = ";SKU-1001;;;;eVar3=Search";

// Conversion variable syntax, binding event prodView
s.eVar4 = "winter coat";          // on the search results page
s.events = "prodView";            // on the product page: binds "winter coat" to SKU-1001
s.products = ";SKU-1001";
```

Each product's binding expires on its own schedule.[^5] Leaving out the empty placeholder fields in product syntax makes Adobe ignore the eVar.[^6] A value set in conversion variable syntax gets no credit until a binding event ties it to a product; if you select no binding event, any other event or eVar on a hit with products does it.[^5] Linear allocation is not available for merchandising eVars, and switching syntax without changing the code loses data.[^7]

Customer Journey Analytics has binding dimensions, which can bind values to dimensions other than products.[^5]
