---
title: Google Tag Manager on Shopify
summary: GTM cannot cover a whole Shopify store. The theme misses checkout, and a custom pixel runs the container in a sandbox that cannot see the page.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "these include any features that rely on scraping the DOM for information or attempting to write to the DOM"
      - "The lax sandbox is an iframe element that has the sandbox attribute defined with the allow-scripts and allow-forms values"
      - "Traditional Javascript pixels that are placed in the lax sandbox cannot access the top frame"
      - "window.href returns the sandbox URL instead of the top frame URL"
      - "In regions where customers must consent to tracking, app extension callbacks are executed only after consent is given"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
    quotes:
      - "This event is available on the online store, Checkout, Order status and Customer Account pages"
  - url: https://shopify.dev/docs/api/web-pixels-api/pixel-privacy
    quotes:
      - "To query the initial customer privacy permissions, use the init.customerPrivacy API"
      - "This API allows you to subscribe to the visitorConsentCollected event"
      - "When creating custom pixels, you can define the customer privacy settings that your pixel requires directly within the user interface"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "The sum of all the prices of all the items in the checkout, including duties, taxes, and discounts"
      - "The price at checkout before duties, shipping, and taxes"
      - "The combined price of all of the items in the line item after line-level discounts have been applied."
      - 'This property is only available if the shop has \[upgraded to Checkout Extensibility]'
      - "The product variant's title"
      - "The title of the line item. Defaults to the product's title"
      - "The email attached to this checkout"
      - "It's triggered once for each checkout, typically on the Thank you page"
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "This parameter takes into account both item and order level discounts but does not include shipping charges and taxes"
      - "The Google & YouTube app helps automatically send important events and parameters for Google tags"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-api/browser
    quotes:
      - "This object replaces the native document.cookie API and provides a setter/getter to set cookies on the top frame"
      - "Takes a cookie name of type string and returns the cookie value as a string"
  - url: https://shopify.dev/docs/api/web-pixels-api/emitting-data
    quotes:
      - "In the online store you can access the analytics.publish method on the Shopify object"
      - "custom events should be prefixed with the app name or a unique identifier"
---

There is no place on Shopify where one GTM container sees everything and works fully.

| | In the theme | In a custom pixel |
|---|---|---|
| Storefront pages | Yes | Yes[^3] |
| Checkout and purchase | **No**, on any plan. Checkout does not use the theme[^1] | Yes[^3] |
| Click, scroll and form triggers | Yes | No. The container cannot see the store's page[^2] |
| Tags that show something (chat, banners, tests) | Yes | No, for the same reason[^2] |
| Held back by Shopify's cookie banner | No. See [consent](doc:shopify/setup/consent) | Yes, if the pixel's permission settings say so[^4] |

## What to do

- **Google Analytics and Google Ads:** use the [Google & YouTube app](doc:shopify/with/google-analytics), which sends checkout and purchase events by itself.[^6] Take those tags out of GTM.
- **Other marketing tags:** use the vendor's Shopify app if there is one.
- **Tags that need the page** (chat, testing, heatmaps): keep them in a container [installed](doc:google-tag-manager/setup/install) in the theme.
- **Tags that need the purchase and have no app:** run a container in a custom pixel.

If that leaves one or two tags, skip GTM and [add them directly](doc:shopify/setup/add-scripts).

## The theme container starts empty

Shopify does not push anything to `window.dataLayer`, so there are no ready-made product or cart events to trigger on. You have to [print the data from the theme](doc:shopify/setup/data-layer#print-data-for-a-theme-script). Put that code above the container so the data is there when GTM starts.

## Run a container in a custom pixel

Create a [custom pixel](doc:shopify/setup/add-scripts#custom-pixel). It takes JavaScript only, so leave out GTM's `<script>` tags and its `<noscript>` block. This version reads the visitor's real consent[^4] and sends the purchase in GA4's shape. We wrote it from Shopify's reference and have not run it on a live store, so place a test order first.

```js
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

// Real consent, not assumed consent
function consentState(p) {
  const ads = p.marketingAllowed && p.saleOfDataAllowed ? 'granted' : 'denied';
  return {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: p.analyticsProcessingAllowed ? 'granted' : 'denied',
  };
}
gtag('consent', 'default', consentState(init.customerPrivacy));
api.customerPrivacy.subscribe('visitorConsentCollected', (e) => {
  gtag('consent', 'update', consentState(e.customerPrivacy));
});

window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
const s = document.createElement('script');
s.async = true;
s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX';
document.head.appendChild(s);

analytics.subscribe('checkout_completed', (event) => {
  const c = event.data.checkout;
  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: 'purchase',
    page_location: event.context.document.location.href,
    ecommerce: {
      transaction_id: c.order?.id,
      value: c.subtotalPrice?.amount,
      tax: c.totalTax?.amount,
      shipping: c.shippingLine?.price?.amount,
      currency: c.currencyCode,
      items: c.lineItems.map((line) => ({
        item_id: line.variant?.sku || line.variant?.id,
        item_name: line.title,
        item_variant: line.variant?.title,
        price: line.finalLinePrice?.amount != null && line.quantity > 0
          ? line.finalLinePrice.amount / line.quantity
          : line.variant?.price?.amount,
        quantity: line.quantity,
      })),
    },
  });
});
```

In GTM, add a **Custom Event** trigger named `purchase`.

### Check a discounted line

Shopify's `finalLinePrice` covers the whole line after line-level discounts. It requires Checkout Extensibility.[^5] The example divides that amount by quantity to get the [GA4 unit price](doc:google-analytics/setup/ecommerce#purchase). A fully discounted line has a valid price of zero.

| Order line | Quantity | Final line price | Unit price to send |
|---|---:|---:|---:|
| Two $25 shirts with $10 off the pair | 2 | $40 | $20 |
| A free sample | 1 | $0 | $0 |

When the final line amount is absent, the fallback uses the variant price and can miss a discount. This calculation also leaves order-level discounts unallocated. Compare the sum of item prices times quantities with the checkout subtotal on an order with a coupon before relying on item revenue. The [Google & YouTube app](doc:shopify/with/google-analytics) accounts for both levels of discount in the purchase value.[^6]

We checked the calculation with simulated checkout events for a discounted pair, a free item, a missing final amount and a zero quantity. Verify the actual fields in your own store before publishing.

### Check the pixel context

`saleOfDataAllowed` is in the consent check because a visitor in an opt-out region can refuse data sales [separately from marketing](doc:shopify/setup/consent#turn-on-the-banner).

GTM's built-in page address is the sandbox's, not the store's.[^2] Give tags the `page_location` value from the code instead.

## Mistakes in copied code

Many guides share a longer version of this pixel. Check these before you use one:

- **Consent is always "granted".** Some examples send all four Google signals as granted without looking. If the pixel's permission is set to run for everyone, that tells Google that everyone agreed.
- **Value includes tax.** `totalPrice` includes duties and taxes; `subtotalPrice` does not.[^5] Google's own app leaves out tax and shipping,[^6] so a switch between the two moves your revenue figure.
- **Line items are not GA4 items.** Passing `lineItems` straight to `items` gives GA4 field names it does not know. Map them as above.
- **`variant.title` is the variant's name**, such as "Small". The product's name is the line's own `title`.[^5]
- **Names, emails and addresses in the data layer.** They are on the checkout object,[^5] and once pushed, every tag in the container can read them. Leave them out.

## Events counted twice

Pixels receive page views on storefront pages too,[^3] so a container in the theme and another in a pixel overlap there. If both hold the same tag, every page view counts twice. Use two containers, and have the pixel subscribe to checkout events only, as the example above does. The pixel still loads its container on storefront pages, so do not use an **All Pages** trigger there.

The two do not share a data layer, because the pixel's frame cannot reach the page.[^2] To pass something from the theme to the pixel, use `Shopify.analytics.publish` with a prefixed event name.[^8]

## Linking the purchase to the visit

Tags in the pixel cannot read the store's cookies themselves, so a purchase can look like a new visitor with no campaign. Read the cookie with `await browser.cookie.get('cookie_name')`,[^7] push its value to the data layer and give it to the tag. Not every tag accepts one.

## Testing

Place a test order for every check: the purchase event fires once per checkout, and a reload does not repeat it.[^5] Confirm first that the [pixel receives the event](doc:shopify/setup/add-scripts#check-that-it-is-live). Then filter the browser's Network tab by the receiving tool's domain, and look for the order in the tool itself.
