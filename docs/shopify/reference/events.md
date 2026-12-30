---
title: Customer events
summary: Every standard event Shopify sends to pixels, when it fires, what it carries and the behavior that surprises people.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/api/web-pixels-api
    quotes:
      - "you can use these pixels to subscribe to additional customer events"
      - "all_events, all_standard_events, all_custom_events, all_dom_events"
      - "the contents of these event subscriptions are subject to change as events are added or modified"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events
    quotes:
      - "event logs an instance where a customer visited a product collection index page"
      - "event logs an instance where a customer visited a product details page"
      - "event logs an instance where a customer performed a search on the storefront"
      - "event logs an instance where a customer adds a product to their cart"
      - "event logs an instance where a customer removes a product from their cart"
      - "event logs an instance where a customer visited the cart page"
      - "event logs an instance where a customer submits a checkout form"
      - "event logs an instance of a customer submitting their mailing address"
      - "event logs an instance where the customer chooses a shipping rate"
      - "event logs an instance of a customer submitting their payment information"
      - "event logs when a visitor completes a purchase"
      - "an inline validation message on an input field or a warning banner"
      - "when an extension fails to render due to an uncaught exception in the extension code"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
    quotes:
      - "This event is available on the online store, Checkout, Order status and Customer Account pages"
      - "No additional data is provided by design. Use the event context to get the page metadata"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/collection_viewed
    quotes:
      - "PixelEventsCollectionViewedData collection"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/product_viewed
    quotes:
      - "PixelEventsProductViewedData productVariant"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/search_submitted
    quotes:
      - "the first product variant for each product is listed in the array"
      - "The search query that was executed"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/product_added_to_cart
    quotes:
      - "PixelEventsProductAddedToCartData cartLine"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/product_removed_from_cart
    quotes:
      - "PixelEventsProductRemovedFromCartData cartLine"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/cart_viewed
    quotes:
      - "PixelEventsCartViewedData cart"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_started
    quotes:
      - "this event is triggered every time a customer enters checkout"
      - "PixelEventsCheckoutStartedData checkout"
      - "For non-Checkout Extensible shops, this event is only triggered the first time a customer enters checkout"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "PixelEventsCheckoutCompletedData checkout"
      - "It's triggered once for each checkout, typically on the Thank you page"
      - "event is triggered on the first upsell offer page instead"
      - "If the page where the event is supposed to be triggered fails to load, then the checkout_completed event isn't triggered at all"
      - "ID will be null for all events except checkout_completed"
      - "A unique identifier for a particular checkout"
      - "The price at checkout before duties, shipping, and taxes"
      - "The sum of all the prices of all the items in the checkout, including duties, taxes, and discounts"
      - "The sum of all the taxes applied to the line items and shipping lines in the checkout"
      - "Once a shipping rate is selected by the customer it is transitioned to a"
      - "The total amount of the discounts applied to the price of the checkout"
      - "The combined price of all of the items in the line item after line-level discounts have been applied"
      - "This property is only available if the shop has [upgraded to Checkout Extensibility]"
      - "The decimal money amount"
      - "The email attached to this checkout. Requires the read_customer_email access scope"
      - "The ID of the customer event"
      - "The client-side ID of the customer, provided by Shopify"
      - "The timestamp of when the customer event occurred"
      - "properties of the document object in the top frame of the browser"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/alert_displayed
    quotes:
      - "This event is only available on checkout"
      - "PixelEventsAlertDisplayedData alert"
  - url: https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
    quotes:
      - "Shops must be using custom domain (ex. accounts.your-store.com) for customer accounts"
      - "page_viewed events and the Advanced DOM API are supported"
  - url: https://shopify.dev/docs/api/web-pixels-api/dom-events
    quotes:
      - "The API provides these events across the Storefront, Checkout and Thank you pages"
      - "The DOM Events API is not available on Customer Account pages, and the Order status page"
      - "event logs an instance where a customer clicks on a page element"
      - "event logs an instance where a form on a page is submitted"
  - url: https://shopify.dev/docs/api/web-pixels-api/advanced-dom-events
    quotes:
      - "These events are limited on checkout to stores on the Shopify Plus plan"
      - "This scope is only available for apps that have a heatmap and/or session recordings"
      - "cannot be used on custom apps"
  - url: https://shopify.dev/docs/api/web-pixels-api/emitting-data
    quotes:
      - "partners and merchants cannot publish standard events"
      - "Shopify.analytics.publish only exposes the method to publish custom events"
      - "custom events should be prefixed with the app name or a unique identifier"
      - "is shared with subscribers to the event using the customData field"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_contact_info_submitted
    quotes:
      - "PixelEventsCheckoutContactInfoSubmittedData checkout"
      - "This event is only available in checkouts where Checkout Extensibility for customizations is enabled"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_address_info_submitted
    quotes:
      - "PixelEventsCheckoutAddressInfoSubmittedData checkout"
      - "This event is only available in checkouts where Checkout Extensibility for customizations is enabled"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_shipping_info_submitted
    quotes:
      - "PixelEventsCheckoutShippingInfoSubmittedData checkout"
      - "This event is only available in checkouts where Checkout Extensibility for customizations is enabled"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/payment_info_submitted
    quotes:
      - "PixelEventsPaymentInfoSubmittedData checkout"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/ui_extension_errored
    quotes:
      - "PixelEventsUiExtensionErroredData error"
  - url: https://shopify.dev/docs/api/storefront-events-and-actions/events/listen
    quotes:
      - "You listen with addEventListener, the same as any other DOM event"
      - "document.addEventListener('shopify:cart:lines-update', (event) => {"
      - "Most of these events come from the storefront's own dispatch calls, so the theme decides which ones exist"
      - "Calling updateCart emits them on any storefront"
      - "Standard storefront events fire regardless if buyer has consented to tracking"
      - "For analytics, use web pixels instead, which respect the buyer's consent choices"
order: 1
---

[Pixels](doc:shopify/setup/add-scripts#custom-pixel) receive these events by subscribing: `analytics.subscribe('event_name', (event) => { ... })`.[^1] Theme code cannot subscribe the same way: there `Shopify.analytics` offers only a method to publish.[^16] The events do not appear in [`window.dataLayer`](doc:shopify/setup/data-layer) either.

Theme and app code can listen to a separate set, the **storefront events**, on the page itself, for example `document.addEventListener('shopify:cart:lines-update', ...)`.[^22] Do not use them for tracking. They fire whether or not the visitor has consented, and Shopify says to use pixels for analytics. Most of them also exist only if the theme sends them; the cart events are the exception, because calling `updateCart` sends them on any storefront.[^22]

## Standard events

Shopify's list has 15 events.[^2] Everything in **Main data** is under `event.data`, for example `event.data.checkout.totalPrice.amount`.

| Event | Fires when | Main data |
|---|---|---|
| `page_viewed` | A page is visited in the store, checkout, order status or customer accounts | None. Use `event.context`[^3] |
| `collection_viewed` | A collection page is opened | `collection`[^4] |
| `product_viewed` | A product page is opened | `productVariant`[^5] |
| `search_submitted` | A search is made | `searchResult`: the query, and the first variant of each product found[^6] |
| `product_added_to_cart` | An item is added | `cartLine`[^7] |
| `product_removed_from_cart` | An item is removed | `cartLine`[^8] |
| `cart_viewed` | The cart **page** is opened | `cart`[^9] |
| `checkout_started` | Each entry with Checkout Extensibility. Only the first entry without it.[^10] | `checkout`[^10] |
| `checkout_contact_info_submitted` | Contact details are given | `checkout`[^17] |
| `checkout_address_info_submitted` | An address is given | `checkout`[^18] |
| `checkout_shipping_info_submitted` | A shipping rate is chosen | `checkout`[^19] |
| `payment_info_submitted` | Payment details are given | `checkout`[^20] |
| `checkout_completed` | A purchase is completed | `checkout`[^11] |
| `alert_displayed` | A shopper sees an error or warning in checkout[^12] | `alert` |
| `ui_extension_errored` | An app extension crashes and is not shown | `error`[^21] |

## On every event

Each event carries the same outer fields.[^11]

| Field | Meaning |
|---|---|
| `id` | The ID of this event. Useful for removing duplicates |
| `clientId` | Shopify's ID for the browser |
| `timestamp` | When it happened, in ISO 8601 |
| `context.document` | The real page's address, title and referrer |
| `context.window`, `context.navigator` | Properties of the visitor's window and browser |

## What surprises people

- **`checkout_completed` fires once.** Reloading the thank you page does not send it again. If the page that should send it fails to load, the event is never sent.[^11]
- **Items accepted after payment are missed.** With a post-purchase offer, the event fires on the first offer page and not again on the thank you page.[^11] An item the customer accepts afterwards is therefore not in it.
- **`checkout_started` can fire several times** with Checkout Extensibility. A shopper who enters checkout, returns to the cart and re-enters before paying can produce two starts and one completion.[^10][^11] Do not interpret the difference as one lost customer.
- **A cart drawer is not a cart page.** `cart_viewed` describes a visit to the cart page.[^2] If your theme only opens a drawer, publish your own event for it.
- **Some things need Checkout Extensibility**, Shopify's current checkout. Without it, the contact,[^17] address[^18] and shipping[^19] events are not sent, `discountsAmount` and `finalLinePrice` are missing,[^11] and `checkout_started` fires only the first time.[^10]
- **There is no refund event** in the list.[^2]
- **Customer account pages** send `page_viewed` but none of the shopping events, and only if accounts use your own domain.[^13]
- **`order.id` is empty** on every event except `checkout_completed`. `checkout.token` identifies the checkout, so use that to join the steps.[^11]

## Amounts on the checkout object

These definitions are Shopify's.[^11]

| Field | Includes |
|---|---|
| `subtotalPrice` | The price before duties, shipping and tax |
| `totalPrice` | The whole checkout, with duties, tax and discounts |
| `totalTax` | Tax on items and shipping |
| `shippingLine.price` | Shipping. The line is empty until a rate is chosen |
| `discountsAmount` | All discounts |
| `lineItems[].finalLinePrice` | One line, after its own discounts |

Amounts are decimal numbers (`19.99`).[^11] This differs from [Liquid](doc:shopify/use/liquid#common-mistakes), which uses the currency's subunit (`1999`).

Email and phone are on the checkout object as well. Apps need special access to read them.[^11] Treat them as personal data in a custom pixel.

## Interaction events

`clicked`, `form_submitted`, `input_focused`, `input_blurred` and `input_changed` report what visitors do on storefront, checkout and thank you pages. They do not work on the order status page or in customer accounts.[^14]

A second group, whose names start with `advanced_dom_`, exists for heatmap and session recording apps. An app has to ask Shopify for access, custom apps cannot have it, and in checkout it works only on Plus stores.[^15]

## Your own events

You cannot send a standard event yourself. From theme code, publish a custom one with `Shopify.analytics.publish('my_store:drawer_opened', { ... })`. Shopify recommends a prefix so the name never collides with one of its own, and passes your data to the pixel as `event.customData`.[^16]

`all_events`, `all_standard_events`, `all_custom_events` and `all_dom_events` subscribe to whole groups. They are good for finding out what fires and bad for production, because the contents of a group can change.[^1]

```js
analytics.subscribe('all_standard_events', (event) => console.log(event.name, event.data));
```
