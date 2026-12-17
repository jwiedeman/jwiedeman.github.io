---
title: Google Analytics on PrestaShop
summary: What the official ps_googleanalytics module sends, and the events whose names promise more than they measure.
applies_to: ps_googleanalytics 6.1
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/PrestaShop/ps_googleanalytics
---

PrestaShop's own free module, **Google Analytics** (`ps_googleanalytics`), adds the tag and ecommerce events. Version 6.1 needs PrestaShop 8.2 or later. Enter the `G-` ID in the module's settings.

Do not add another Google tag for the same property through the theme, another module or Tag Manager. Every page view would be counted twice.

## Events

| Event | When it is sent |
|---|---|
| `view_item_list`, `view_item`, `view_cart`, `search` | The page is shown |
| `select_item` | The **quick view** link is clicked. An ordinary click on a product is not tracked. |
| `add_to_cart`, `remove_from_cart` | Stored on the server when the cart changes, then sent to the browser |
| `begin_checkout` | The checkout page is opened |
| `add_payment_info`, `purchase` | Both on the order confirmation page |
| `login` | The **login page is opened**, whether or not anyone logs in |
| `sign_up` | The **registration page is opened**, whether or not an account is made |
| `refund` | An order reaches a status you listed as canceled, or products are canceled |

Do not use `login` or `sign_up` as conversions. `add_payment_info` always equals `purchase`, so it says nothing about where people abandon checkout.

## Order numbers

`transaction_id` is the **numeric order ID**, not the reference (such as `XKBKNABJK`) that customers and emails show. Use the ID when you compare GA4 with the back office.

`value` is the total paid, including tax and shipping.

## Refunds and late orders depend on the back office

Refunds, and orders created by staff, are sent by the browser of the **employee** who is logged in. Nothing is sent from the server. An ad blocker on that computer stops them.

Two settings to decide on:

- **Re-send failed orders** sends orders that never reached the confirmation page, the next time someone opens the back office. It looks back 30 days by default. These sales arrive late and belong to the employee's browser, so their traffic source is wrong. It improves the revenue total and makes attribution slightly worse.
- **Canceled order states** must list every status that means a refund. If it is empty, changing an order's status never sends a refund.

When one product variant is canceled, the module cuts the item ID at the dash: `12-34` becomes `12`. The refunded item then does not match the item that was sold. Order totals are not affected.

## Missing from the module

- Consent. The module loads the tag for everyone. Use a consent module that blocks it or sets consent mode first.
- Shipping step events (`add_shipping_info`) depend on the carrier step being submitted in the normal checkout. One-page checkout modules may skip it.
