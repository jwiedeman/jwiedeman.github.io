---
title: Ecommerce and the products string
summary: Send products in s.products as category;product;quantity;price;events;eVars, mark orders with the purchase event and a purchaseID, and bind values to products with merchandising eVars.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar-merchandising.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/evar-merchandising.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
order: 6
---

Adobe Analytics records products through one string variable, `s.products`, and a handful of built-in events. Most ecommerce bugs in Adobe implementations are a misplaced semicolon in that string.

## The products string

Each product is six fields separated by semicolons. Products are separated by commas.

```
category;product;quantity;price;events;eVars
```

| Field | Notes |
|---|---|
| Category | Optional, up to 100 bytes. Most sites leave it empty and classify products instead |
| Product | Required, up to 100 bytes. Use a stable ID such as the SKU, and add names with [classifications](doc:adobe-analytics/setup/classifications) |
| Quantity | Used only on hits with `purchase` |
| Price | The **total** for the line, not the unit price. Used only with `purchase`. No currency symbol |
| Events | Per-product currency or numeric events. Separate several with a pipe character |
| eVars | [Merchandising eVars](#merchandising-evars) such as `eVar3=Search`. Separate several with a pipe character |

The whole string can be 64 KB. Remove semicolons, commas and pipes from names and values before you build it; a comma inside a product name starts a new product and shifts every later field.

```js
// Product page
s.events   = "prodView";
s.products = ";SKU-1001";

// Order: two lines, totals per line, shipping as a per-order currency event
s.events     = "purchase,event10";
s.products   = ";SKU-1001;2;59.98,;SKU-2002;1;15.00;event10=4.95";
s.purchaseID = "ORDER12345";
s.currencyCode = "USD";
```

Revenue is not multiplied by quantity: `";Socks;5;4.50"` records $4.50, not $22.50. A hit with `s.products` and no events counts a Product View.

With the Web SDK, products go in `xdm.productListItems[]`: `SKU` (or `name`), `quantity`, `priceTotal`, and `productCategories[0].categoryID`. Orders are `xdm.commerce.purchases.value`. See [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk) for a full example.

## The commerce events

| Event | Metric | Notes |
|---|---|---|
| `prodView` | Product Views | Set with the product on product pages |
| `scOpen` | Carts | First item added, cart created |
| `scAdd` | Cart Additions | |
| `scRemove` | Cart Removals | |
| `scView` | Cart Views | |
| `scCheckout` | Checkouts | |
| `purchase` | Orders, Units, Revenue | Units and Revenue come from the products string |

## Stop duplicate orders

Send a `purchaseID` with every order, up to 20 alphanumeric bytes. Adobe ignores any later hit with the same ID in the same report suite, from any visitor, for [[fact:adobe-analytics#purchaseid_expiry]]. The whole duplicate hit loses its conversion data, not only the order. Use the real order number; Adobe warns against random IDs, which defeat the check.

Without a `purchaseID`, Adobe builds a temporary one from the hit and keeps the last five per visitor, which catches a quick refresh but not a revisit a week later. In data feeds, deduplicated hits have `duplicate_purchase = 1`.

## Merchandising eVars

A normal eVar holds one value per visitor, so in a basket of three products the most recent search term takes credit for all of them. A **merchandising eVar** keeps one value per product. Turn it on with **Enable Merchandising** in the eVar's settings, then choose the syntax:

| | Product syntax | Conversion variable syntax |
|---|---|---|
| Where the value goes | Inside the products string, sixth field | In the eVar itself, like any eVar |
| When it binds | On that hit, to that product | When a hit has products and a **binding event** you choose, such as `prodView` or `scAdd` |
| Different values per product in one hit | Yes | No, all products on the hit get the same value |
| Typical use | Values you know per product, such as list position | Product finding method, internal search term |

```js
// Product syntax; the empty fields are required
s.products = ";SKU-1001;;;;eVar3=Search";

// Conversion variable syntax, binding event prodView
s.eVar4 = "winter coat";          // on the search results page
s.events = "prodView";            // on the product page: binds "winter coat" to SKU-1001
s.products = ";SKU-1001";
```

Each product's binding has its own allocation and expiration. Leaving out the empty placeholder fields in product syntax makes Adobe ignore the eVar. A value set in conversion variable syntax without a binding event gets no credit at all. Linear allocation is not allowed for merchandising eVars.

Customer Journey Analytics replaces merchandising eVars with binding dimensions, which work on any dimension, not only products.
