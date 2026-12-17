---
title: Google Tag Manager on Shopify
summary: GTM cannot cover a whole Shopify store. The theme misses checkout, and a custom pixel runs the container in a sandbox where many features fail.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/gtm-tutorial
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/overview
  - https://support.google.com/analytics/answer/16000892
  - https://support.google.com/google-ads/answer/15642481
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
  - https://shopify.dev/docs/api/web-pixels-api/pixel-privacy
  - https://shopify.dev/docs/api/web-pixels-api/standard-api/browser
---

There is no place on Shopify where one GTM container sees everything and works fully.

| | In the theme | In a custom pixel |
|---|---|---|
| Storefront pages | Yes | Yes |
| Checkout and purchase | **No**, on any plan | Yes |
| Click, scroll and form triggers | Yes | No |
| Preview mode | Yes | Not reliable |
| Tags that show something (chat, banners, tests) | Yes | No |
| Supported by Google | Yes | **No** |
| Held back by Shopify's cookie banner | No | Yes |

## What to do

- **Google Analytics, Google Ads, Floodlight:** take them out of GTM and use the [Google & YouTube app](doc:shopify/with/google-analytics). This is also Google's advice.
- **Other marketing tags:** use the vendor's Shopify app if there is one.
- **Tags that need the page** (chat, testing, heatmaps): keep them in a container [installed](doc:google-tag-manager/setup/install) in the theme.
- **Tags that need the purchase and have no app:** run a container in a custom pixel.

If that leaves one or two tags, skip GTM and [add them directly](doc:shopify/setup/add-scripts).

## The theme container starts empty

Shopify does not push anything to `window.dataLayer`, so there are no ready-made product or cart events to trigger on. You have to [print the data from the theme](doc:shopify/setup/data-layer#print-data-for-a-theme-script). Put that code above the container so the data is there when GTM starts.

## Run a container in a custom pixel

Create a [custom pixel](doc:shopify/setup/add-scripts#custom-pixel). Use JavaScript only, and leave out GTM's `<noscript>` block. This version sends the purchase in GA4's shape:

```js
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

// Real consent, not assumed consent
function consentState(p) {
  const ads = p.marketingAllowed ? 'granted' : 'denied';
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
        price: line.variant?.price?.amount,
        quantity: line.quantity,
      })),
    },
  });
});
```

In GTM, add a **Custom Event** trigger named `purchase`.

## Mistakes in copied code

Shopify's help page has a long example that many guides repeat. Check these before you use it:

- **Consent is always "granted".** The example sends all four Google signals as granted without looking. That is only true if the pixel's **Permission** requires both Marketing and Analytics. With **Not required**, it tells Google that everyone agreed.
- **Value includes tax.** It uses `totalPrice`. The Google & YouTube app leaves out tax and shipping.
- **Line items are not GA4 items.** Its table pairs `lineItems` with `items`, but the fields have different names. Map them as above.
- **`productVariant.title` is the variant's name**, such as "Small", not the product's. The product name is `productVariant.product.title`.
- **It pushes names, emails and addresses** into the data layer, where every tag in the container can read them. Delete the fields you do not need.

## Events counted twice

A container in the theme and another in a pixel both run on storefront pages. If both hold the same tag, every page view and add to cart counts twice. Use two containers, and have the pixel subscribe to checkout events only. The example above does that.

The theme container does not see pixel events, and the pixel's container does not see theme events. They do not share a data layer. To pass something from the theme to the pixel, use `Shopify.analytics.publish`.

## Linking the purchase to the visit

Tags in the pixel cannot read the store's cookies themselves, so a purchase can look like a new visitor with no campaign. Read the cookie with `await browser.cookie.get('cookie_name')`, push its value to the data layer and give it to the tag. Not every tag accepts one.

## Testing

Tag Assistant does not see a container inside a pixel. Use the pixel's **Test** button for the events, then confirm in the tool that receives them. To see the container's own requests, filter the browser's Network tab by the tool's domain.
