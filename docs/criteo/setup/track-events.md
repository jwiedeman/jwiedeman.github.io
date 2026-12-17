---
title: Track page events and sales
summary: Push one Criteo event per page type (viewHome, viewList, viewItem, addToCart, viewBasket, trackTransaction, lead) with product IDs that match your catalog exactly.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
  - https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
  - https://help.criteo.com/kb/guide/en/overview-of-conversion-events-CdSmb32hgX.md
  - https://help.criteo.com/kb/guide/en/validating-criteo-onetag-for-transactions-KQ5L4jN9Py.md
order: 2
---

Each page sends `setAccount`, `setSiteType`, any user identifiers you have, and one page event. The loader must already be on the page; see [install](doc:criteo/setup/install).

| Page | Event | Key data |
|---|---|---|
| Home | `viewHome` | — |
| Category, search results | `viewList` | First product IDs shown, `category`, `keywords` |
| Product | `viewItem` | `item` (one product ID), optional `price`, `availability` |
| Add to cart | `addToCart` | Each product added: `id`, `price`, `quantity` |
| Basket | `viewBasket` | Every line: `id`, `price`, `quantity` |
| Order confirmation | `trackTransaction` | Order `id` and every line |
| Lead confirmation | `lead` | `type` from a fixed list, optional `value` |
| Anything else | `viewPage` | — |

## The sales tag

This is the tag that measures results. Fire it on the thank-you page for every order, whether or not you think Criteo earned it.

```html
<script type="text/javascript">
  window.criteo_q = window.criteo_q || [];
  window.criteo_q.push(
    { event: "setAccount", account: YOUR_PARTNER_ID },
    { event: "setSiteType", type: "d" },
    { event: "setEmail", email: "SHA256_OF_LOWERCASE_EMAIL", hash_method: "sha256" },
    { event: "trackTransaction",
      id: "ORDER_ID",
      currency: "USD",
      item: [
        { id: "PRODUCT_ID", price: 20.00, quantity: 2 }
      ]
    }
  );
</script>
```

Not run. Placeholders in capitals.

- **Price is the unit price.** Criteo multiplies it by quantity to get the order value. Shipping, tax, vouchers and order-level discounts are your job to reflect; Criteo does not adjust for them.
- **Product IDs must match the `id` column of your catalog**, character for character.
- **`currency`** is only for sites that sell in several currencies: a three-letter uppercase ISO code, on basket and sale events only.
- **Order IDs must be unique.** Repeats show up in the duplicated transactions report.

Optional fields on the sale: `new_customer` and `deduplication`, which tells Criteo whether you attributed the sale to Criteo (see [attribution](doc:criteo/use/attribution)).

## Leads

```javascript
window.criteo_q.push(
  { event: "setAccount", account: YOUR_PARTNER_ID },
  { event: "setSiteType", type: "d" },
  { event: "lead", type: "SubmitForm", value: "50" }
);
```

Not run. `type` must be one of `Signup`, `Subscribe`, `SubmitForm`, `Contact`, `StartTrial`, `Schedule`, `ClickOut` or `Other`. Names are case-sensitive; an unrecognized name is ignored.

## Several sites or countries

Each country or site usually has its own partner ID; switch the `setAccount` value by country. Sites sharing one basket send each site's products under its own account, wrapped in `manualFlush` and `flushEvents` events. Full details are in [Criteo's advanced settings guide](https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md).

The complete list of events and parameters is in the [events reference](doc:criteo/reference/events).
