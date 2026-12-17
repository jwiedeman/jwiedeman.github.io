---
title: Customer events
summary: Every standard event Shopify sends to pixels, where it fires, what it carries and the behavior that surprises people.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/api/web-pixels-api/standard-events
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_started
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
  - https://shopify.dev/docs/api/web-pixels-api/dom-events
  - https://shopify.dev/docs/api/web-pixels-api/advanced-dom-events
  - https://shopify.dev/docs/api/web-pixels-api
order: 1
---

Only [pixels](doc:shopify/setup/add-scripts#custom-pixel) receive these events. They are not in `window.dataLayer`. Subscribe with `analytics.subscribe('event_name', (event) => { ... })`.

## Standard events

| Event | Fires when | Where | Main data |
|---|---|---|---|
| `page_viewed` | A page loads | Storefront, checkout, order status, customer accounts | None. Use `event.context` |
| `collection_viewed` | A collection page is opened | Storefront | `collection` |
| `product_viewed` | A product page is opened | Storefront | `productVariant` |
| `search_submitted` | A search is made | Storefront | `searchResult.query`, `searchResult.productVariants` |
| `product_added_to_cart` | An item is added | Storefront | `cartLine` |
| `product_removed_from_cart` | An item is removed | Storefront | `cartLine` |
| `cart_viewed` | The cart **page** is opened | Storefront | `cart` |
| `checkout_started` | Checkout is entered, every time | Checkout | `checkout` |
| `checkout_contact_info_submitted` | Contact details are given | Checkout | `checkout` |
| `checkout_address_info_submitted` | An address is given | Checkout | `checkout` |
| `checkout_shipping_info_submitted` | A shipping rate is chosen | Checkout | `checkout` |
| `payment_info_submitted` | Payment details are given | Checkout | `checkout` |
| `checkout_completed` | A purchase is completed | Thank you page, or the first upsell offer | `checkout` |
| `alert_displayed` | The customer sees an error or warning | Checkout | `alert` |
| `ui_extension_errored` | An app extension in checkout crashes | Checkout | `error` |

Everything in **Main data** is under `event.data`, for example `event.data.checkout.totalPrice.amount`.

## On every event

| Field | Meaning |
|---|---|
| `id` | Unique to this event. Useful for removing duplicates |
| `clientId` | Shopify's ID for the browser |
| `timestamp` | When it happened, in ISO 8601 |
| `context.document` | The real page's address, title and referrer |
| `context.window`, `context.navigator` | Screen size, language and similar |

## What surprises people

- **`checkout_completed` fires once.** Reloading the thank you page does not send it again. If that page fails to load the first time, the event is never sent.
- **Upsells added after payment are missed.** With a post-purchase offer, the event fires on the first offer page, before the customer answers. It is not sent again with the new total.
- **`checkout_started` fires more than once** for a customer who leaves checkout and comes back.
- **A cart drawer is not a cart page.** `cart_viewed` describes a visit to the cart page. If your theme only opens a drawer, publish your own event for it.
- **There is no refund event**, and nothing for orders made outside online checkout.
- **Customer account pages** send only `page_viewed`, and only if accounts use your own domain.
- **`order.id` is empty** on every checkout event except `checkout_completed`. Use `checkout.token` to join the steps.

## Amounts on the checkout object

| Field | Includes |
|---|---|
| `subtotalPrice` | Items after discounts. No duties, shipping or tax |
| `totalPrice` | The whole checkout, with duties, tax and discounts |
| `totalTax` | Tax on items and shipping |
| `shippingLine.price` | Shipping. The line is empty until a rate is chosen |
| `discountsAmount` | All discounts |
| `lineItems[].finalLinePrice` | One line, after its own discounts |

Amounts are decimal numbers (`19.99`), each with a `currencyCode`. This differs from Liquid and the cart API, which use hundredths (`1999`).

Email and phone are on the checkout object as well. Apps need special access to read them. Treat them as personal data in a custom pixel.

## Interaction events

| Group | Events | For |
|---|---|---|
| DOM events | `clicked`, `form_submitted`, `input_focused`, `input_blurred`, `input_changed` | All pixels. Storefront, checkout and thank you page |
| Advanced DOM events | `advanced_dom_clicked`, `advanced_dom_changed` and others | Heatmap and recording apps that Shopify approves. In checkout, Plus stores only |

## Several at once

`all_events`, `all_standard_events`, `all_custom_events` and `all_dom_events` subscribe to whole groups. They are good for finding out what fires and bad for production, because Shopify can add events to a group at any time.

```js
analytics.subscribe('all_standard_events', (event) => console.log(event.name, event.data));
```
