---
title: Add scripts and tags
summary: commercetools has no storefront of its own, so scripts go in your front end. The specific parts are the Tag Manager setting in commercetools Frontend, and commercetools Checkout, which reports progress through callbacks.
status: proven
checked: 2026-12-22
sources:
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - 'To load a third-party script for multiple routes, import next/script and include the script directly in your layout component'
  - url: https://docs.commercetools.com/frontend-development/google-tag-manager
    quotes:
      - 'The Store Launchpad for B2C Retail comes with an out-of-the-box Google Tag Manager integration'
      - 'For the NEXT_PUBLIC_GA_TRACKING_ID variable, set your Google Tag Manager container ID as the value.'
      - 'On production, set your Google Tag Manager container ID as the value of the environment variable on Netlify or any other provider.'
      - 'PDP_PRODUCT_ADDED_TO_CART: the user added a product to the cart from the product details page.'
      - 'You can track other events in addition to those already available.'
  - url: https://docs.commercetools.com/frontend-development/client-side-routing-for-dynamic-pages
    quotes:
      - 'commercetools Frontend uses the Next.js router for client-side routing'
  - url: https://docs.commercetools.com/checkout/browser-sdk
    quotes:
      - 'the component appears full screen in an absolutely positioned <div> element that hides other content on your page'
      - 'https://unpkg.com/@commercetools/checkout-browser-sdk@latest/browser/sdk.js'
      - 'let you render payment buttons, such as Apple Pay and Google Pay, anywhere on your website'
      - 'With the Checkout Browser SDK, you can integrate Checkout either as a browser script or as an npm module.'
  - url: https://docs.commercetools.com/checkout/messages
    quotes:
      - 'Generated when the configuration properties are passed successfully with the checkoutFlow or paymentFlow method and the checkout process starts.'
      - 'Checkout for {orderId} completed.'
      - 'Express payment for {orderId} completed.'
      - 'Contains the order object with the id property.'
  - url: https://docs.commercetools.com/learning-implement-checkout/implement-commercetools-checkout/build-with-the-checkout-sdk
    quotes:
      - 'The Checkout SDK must be loaded from a domain with HTTPS enabled'
      - 'Add your public HTTPS URL to the origin URLs in your Checkout Application configuration.'
  - url: https://docs.commercetools.com/api/types
    quotes:
      - 'The number of default fraction digits for the given currency, like 2 for EUR or 0 for JPY.'
      - 'Polymorphic base read-only money type that holds money in cent precision or high precision (in sub-cents).'
      - 'Amount in 1 / (10 ^ fractionDigits) of a currency.'
  - url: https://docs.commercetools.com/api/projects/carts
    quotes:
      - 'Sum of the totalPrice field of all LineItems and CustomLineItems, and if available, the price field of ShippingInfo.'
      - 'Taxes are included if TaxRate includedInPrice is true for each price.'
      - 'If the Line Item is discounted, the total price is the discountedPricePerQuantity multiplied by quantity.'
      - 'Total tax applicable for the Cart or Order.'
      - 'Total gross price of the Cart or Order.'
      - 'Discounts that apply on the Cart totalPrice.'
      - 'Total price of this Line Item equalling price multiplied by quantity.'
  - url: https://docs.commercetools.com/api/projects/subscriptions
    quotes:
      - 'Subscriptions send notifications to a message queue of your choice when a resource is modified.'
  - url: https://docs.commercetools.com/api/projects/orders
    quotes:
      - 'If empty, the Custom Fields on the referenced Cart are added to the Order automatically.'
      - 'If specified, the Custom Fields are merged with the Custom Fields on the referenced Cart and added to the Order.'
  - url: https://docs.commercetools.com/merchant-center/getting-started/explore-merchant-center
    quotes:
      - 'The Merchant Center is a customizable web interface designed to streamline your daily operations in managing a Project.'
  - url: https://unpkg.com/@commercetools/checkout-browser-sdk@1.7.5/dist/index.js
    quotes:
      - 'https://app.checkout.${e}.commercetools.com'
      - 'e.src = `${o()}/main.js`'
order: 1
---

commercetools is a set of APIs. The Merchant Center, its admin, manages the Project's data.[^11] It does not render the shop, so scripts do not go there. Add scripts in the project that renders the storefront, using that framework's own method. In a Next.js storefront that is the layout file:[^1]

```tsx
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="https://example.com/tag.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
```

Adding a script therefore needs a developer and a deployment. Many teams add a tag manager once for this reason.

## commercetools Frontend

The vendor's own front-end product is a code project too, but its B2C retail template already contains Google Tag Manager. Set `NEXT_PUBLIC_GA_TRACKING_ID` to the **container ID** (`GTM-XXXXXXX`), in `.env.local` for local work and in the environment variables of your host for production.[^2] The name suggests a Google Analytics ID, which is the wrong value.

The template sends product views, product clicks and add-to-cart events under its own names, such as `PDP_PRODUCT_ADDED_TO_CART`. The documented list has no checkout or purchase event, so you add those yourself.[^2]

Pages change without a reload.[^3] A script loads once, so check how each tool records [later page views](doc:concepts/tracking/spa-tracking).

## Checkout

**If you built your own checkout**, it is part of your front end and nothing special applies.

**If you use commercetools Checkout**, its SDK draws the checkout over or inside your page.[^4] Your page's scripts keep running, but the steps are not yours to add events to. The SDK reports them instead:

```typescript
import { checkoutFlow } from '@commercetools/checkout-browser-sdk'

checkoutFlow({
  projectKey: 'PROJECT-KEY',
  region: 'REGION',
  sessionId: 'SESSION-ID',
  locale: 'en',
  onInfo: (message) => {
    if (message.code === 'checkout_completed') {
      // message.payload.order.id is the order's ID.
      // Send the purchase here, then go to the confirmation page.
    }
  },
})
```

This sample was not run against a live Project. The messages to handle are:[^5]

| Message | Use |
|---|---|
| `checkout_started` | Start of checkout |
| `checkout_completed` | Order placed |
| `express_payment_completed` | Order placed with an express button |

Express buttons such as Apple Pay are set up separately and can sit on any page.[^4] If you ignore their message, those orders go missing.

The completed messages carry the order's ID, not its products or total.[^5] Fetch the order from your server to get the amounts. If you send the purchase both here and on the confirmation page, it [counts twice](doc:concepts/tracking/duplicate-events).

The browser version of the SDK loads from `unpkg.com`.[^4] You can bundle the npm package instead, but either way the SDK then adds a second script from `app.checkout.{region}.commercetools.com`, as the code of version 1.7.5 shows.[^12] Allow the hosts you use in your [Content Security Policy](doc:concepts/security/csp-violations). The checkout page must use HTTPS, and its address must be listed in the Checkout application's origin URLs.[^6]

## Amounts

Prices arrive as whole numbers with the position of the decimal point beside them. How to read them depends on `type`:[^7]

| `type` | Amount |
|---|---|
| `centPrecision` | `centAmount` ÷ 10^`fractionDigits` |
| `highPrecision` | `preciseAmount` ÷ 10^`fractionDigits` |

So `{"centAmount": 4200, "fractionDigits": 2}` is 42.00. Dividing by 100 every time makes yen prices 100 times too small, because yen has no fraction digits.

For a purchase event, these fields on the order are easy to misread:[^8]

- `totalPrice` already contains shipping. It contains tax only where the tax rate is marked as included in the price. In a market where tax is added on top, use `taxedPrice.totalGross` for what the customer paid.
- `taxedPrice.totalTax` is the tax.
- A line item's `price` leaves out cart discounts. Use its `totalPrice` divided by `quantity` instead. A discount on the cart total is not in that figure; it is in `discountOnTotalPrice`.

## Server events

Subscriptions send order messages to a queue you own.[^9] Use them for tools that accept [server events](doc:concepts/tracking/server-side-tracking). They know nothing about the visitor's browser, so save any click or client ID on the cart as a custom field while the customer shops. Custom fields on the cart are copied to the order.[^10] Get the visitor's consent first where the law requires it.

[Events not firing](doc:commercetools/troubleshoot/events-not-firing) lists the orders that a simple subscription misses.

## Check that it works

Open the live storefront in a private window and find the request in the Network panel. Then place a test order and confirm that one purchase is sent, with the right total.
