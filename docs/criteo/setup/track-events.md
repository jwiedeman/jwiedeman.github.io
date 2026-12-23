---
title: Track page events and sales
summary: Push one Criteo event per page type (viewHome, viewList, viewItem, addToCart, viewBasket, trackTransaction, lead) with product IDs and prices that match your catalog exactly.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
    quotes:
      - "This tag should fire for ALL conversion events regardless of attribution."
      - "Unit price of the product"
      - "this **does NOT mean** you should fire this tag on a product page with a \"recommended products\" section"
      - "Please fire this event on all pages where no other event is being triggered."
      - "Please use the following pre-defined Lead Types when setting up campaigns"
      - "Do not create variants like Custom2"
      - "It records a completed lead action, such as a form submission or account registration, by firing on the Lead Confirmation or Thank You page."
      - "Please fire this event after a user adds an item to the cart."
      - "new_customer: ##New Customer##"
  - url: https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
    quotes:
      - "The product price passed on the Criteo OneTag must exactly match the product price"
      - "The Product ID passed through these events should exactly match the Product ID used in your product data feed."
      - "In order to ensure accurate sales reporting, we need a unique Transaction ID with every sale."
  - url: https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
    quotes:
      - "If more than three product IDs are passed, Criteo will only take the first three supplied IDs into account."
      - "If less than three IDs are passed, Criteo cannot analyze the user's intent correctly"
      - "If you are only selling products in one currency, this feature should not be used."
      - "\"JPY\" is a valid input, while \"jpy\" is not."
      - "this feature should only be used for these two events in the Criteo OneTag"
      - "you need to dynamically switch the Criteo **account ID** for each country"
      - "You will need to add the **manualFlush** event to the event, and **flushEvents** to each additional website purchased from."
  - url: https://help.criteo.com/kb/guide/en/overview-of-conversion-events-CdSmb32hgX.md
    quotes:
      - "Naming must follow supported formats (case-sensitive), or events will not be recognized"
      - "use the **Activate as objective** toggle button to activate an Event as an objective"
      - "Only custom campaigns are eligible (GO! campaigns are not supported)"
  - url: https://help.criteo.com/kb/guide/en/switching-to-the-dynamic-loader-for-criteo-onetag-2khAnEokH0.md
    quotes:
      - "so that you can insert it dynamically into the Dynamic Loader script, depending on the Country selected by users of your website"
order: 2
---

Each page sends `setAccount`, `setSiteType`, any user identifiers you have, and one page event. The [loader](doc:criteo/setup/install) must already be on the page.

| Page | Event | Key data |
|---|---|---|
| Home | `viewHome` | — |
| Category, search results | `viewList` | Product IDs, `category`, `keywords` |
| Product | `viewItem` | One product ID, optional `price`, `availability` |
| After an add to cart | `addToCart` | Each product added: `id`, `price`, `quantity` |
| Basket | `viewBasket` | Every line: `id`, `price`, `quantity` |
| Order confirmation | `trackTransaction` | Order `id` and every line |
| Lead confirmation | `lead` | `type` from a fixed list, `value` |
| Anything else | `viewPage` | — |

These are Criteo's own names and pages.[^1] In `viewList`, send three IDs. Criteo ignores any after the third and says that fewer hurt performance, unless the search itself found fewer.[^3] Do not send `viewList` from a product page because it has a "recommended products" block.[^1]

## The sales tag

This is the tag that measures results. Fire it on the confirmation page for every order, whether or not you think Criteo earned it.[^1]

```html
<script type="text/javascript">
  window.criteo_q = window.criteo_q || [];
  window.criteo_q.push(
    { event: "setAccount", account: YOUR_PARTNER_ID },
    { event: "setSiteType", type: "d" }, // "m" on mobile, "t" on tablet
    { event: "setEmail", email: "SHA256_OF_LOWERCASE_EMAIL", hash_method: "sha256" },
    { event: "trackTransaction",
      id: "ORDER_ID",
      item: [
        { id: "PRODUCT_ID", price: 20.00, quantity: 2 }
      ]
    }
  );
</script>
```

Not run. Placeholders in capitals.

- **`price` is the price of one unit**,[^1] and Criteo warns you when it differs from the price in your product feed.[^2] A line total in this field overstates revenue.
- **Product IDs must match your feed exactly.**[^2] A variant ID in one and a parent ID in the other is a mismatch.
- **Order IDs must be unique.**[^2]
- **Add `currency` only if you sell in several currencies.** It takes a three-letter code in capitals, such as `currency: "USD"`, and only on `viewBasket` and `trackTransaction`.[^3]

Criteo's sample also has `new_customer` and `deduplication`.[^1] The second tells Criteo whether you credit it with the sale; see [attribution](doc:criteo/use/attribution#report-your-own-attribution).

## Leads

```javascript
window.criteo_q.push(
  { event: "setAccount", account: YOUR_PARTNER_ID },
  { event: "setSiteType", type: "d" },
  { event: "lead", type: "SubmitForm", value: "50" }
);
```

Not run. `type` must be one of Criteo's [eight lead types](doc:criteo/reference/events#lead-types). Names are case-sensitive, and Criteo does not recognize others.[^4]

Sending the event is not enough. To aim a campaign at it, open the Event Status table in Events Tracking and switch on **Activate as objective**. It then appears as an objective in custom campaigns; GO campaigns do not support it.[^4]

## Several sites or countries

If you sell in several countries, switch the `setAccount` value to that country's ID on every tag,[^3] and the `a` parameter of the loader with it.[^5] If two sites share one basket page, start with `{ event: "manualFlush" }`, push the first site's account and products, then `{ event: "flushEvents" }`, then the same for the second site.[^3]
