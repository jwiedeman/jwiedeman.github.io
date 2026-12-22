---
title: Google Tag Manager on Ecwid
summary: "A free Ecwid app installs the container, but it sees only the store when Ecwid is embedded in an iframe, and you have to push store events yourself."
status: proven
checked: 2026-12-22
sources:
  - url: https://shop.netcash.co.za/blog/docs/netcash-shop/adding-google-tag-manager/
    quotes:
      - "simply use a free app from our App Market"
      - "Go to Settings → Google Tag Manager in your store admin and click Connect Google Tag Manager."
      - "Click Save Container ID."
      - "If an online store is added to your site using an iFrame, connecting GTM via the app allows you to track only the events inside the iFrame."
      - "To track events on your website, inject code into its backend."
  - url: https://www.ecwid.com/pricing
    quotes:
      - "All the Starter goodies, plus: Up to 100 products + e-goods"
      - "Access to App Market"
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/page-is-loaded-events
    quotes:
      - "contains a callback function with page argument containing information about a loaded page"
      - "Available for PRODUCT page type."
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/new-order-is-placed-event
    quotes:
      - "Order ID. Matches order id in REST API and customer emails."
      - "Order total cost including subtotal, discounts, coupons, taxes, fees, and shipping."
      - "Order subtotal without taxes."
      - "Product SKU."
  - url: https://taggrs.io/docs/server-side-tracking/lightspeed-data-layer
    quotes:
      - "Choose which customer interaction events you want to capture in the Ecwid data layer."
      - "enter your Google Tag Manager Web Container ID"
      - "Easy, no-code installation for Lightspeed (Ecwid) E-series webshops"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-tracker-chunk-google-n0ahfi6i.js
    quotes:
      - "window.dataLayer=window.dataLayer||[];function e(){dataLayer.push(arguments)}window.gtag=e"
  - url: https://netcash.co.za/?p=4773
    quotes:
      - "Powered by Ecwid eCommerce, Netcash Shop allows merchants to create an eCommerce shop"
---

1. Install the free **Google Tag Manager** app from the App Market.
2. In the store admin, open **Settings → Google Tag Manager** and click **Connect Google Tag Manager**.
3. Paste the container ID and click **Save Container ID**.[^1]

These steps are from the help pages of Netcash Shop, a store service that runs on Ecwid,[^7] because Ecwid's own help center refused our reader. The App Market comes with the Venture plan and above.[^2] On Starter, put the container in the host site instead.

## Iframe embeds

If the store sits in an iframe, the app's container covers the store and nothing else on the site. To cover the site too, add a container to the host page yourself.[^1] The two containers do not share a data layer.

If the host page already loads the container and the store is embedded without an iframe, do not install the app. The container would load twice.

## Send store events to the data layer

Neither the help page nor the API documentation lists any data layer events from the app. Push what you need from Ecwid's JavaScript API. This goes in a Custom HTML tag on **All Pages**:

```html
<script>
  (function wait() {
    if (!window.Ecwid || !Ecwid.OnAPILoaded) return setTimeout(wait, 200);
    window.dataLayer = window.dataLayer || [];
    Ecwid.OnAPILoaded.add(function () {
      Ecwid.OnPageLoaded.add(function (page) {
        dataLayer.push({
          event: 'ecwid_page',
          ecwid_page_type: page.type,
          ecwid_page_name: page.name,
          ecwid_product_id: page.productId
        });
      });
      Ecwid.OnOrderPlaced.add(function (order) {
        dataLayer.push({ ecommerce: null });
        dataLayer.push({
          event: 'purchase',
          ecommerce: {
            transaction_id: order.vendorNumber,
            value: order.subtotalWithoutTax,
            tax: order.tax,
            shipping: order.shipping,
            currency: 'USD',
            items: order.items.map(function (item) {
              return {
                item_id: item.product.sku,
                item_name: item.product.name,
                price: item.product.price,
                quantity: item.quantity
              };
            })
          }
        });
      });
    });
  })();
</script>
```

The field names come from Ecwid's documentation.[^3][^4] We have not run the sample on a live store. Things to know about it:

- The order has no currency field in the documentation, so write in your store's own currency.
- `order.total` includes tax and shipping,[^4] which is why the sample does not use it. The documentation does not say whether the subtotal already has discounts taken off, so test with a coupon.
- Use **Custom Event** triggers named `ecwid_page`, for tags that should run on every store view, and `purchase`. The **Page View** trigger fires only when the browser loads a page.

A third-party app from TAGGRS does this without code. You enter the container ID and choose which events it puts in the data layer.[^5] It takes a container ID of its own, so do not run it next to the first app without checking for a second container.

## Do you need it for Google Analytics?

Often not. Ecwid's own [Google Analytics](doc:ecwid/with/google-analytics) field sends the store events. Use Tag Manager for other vendors, and let only one of the two send Analytics data.

If you use both, expect entries from Ecwid's Google tag in the preview: it writes to the same `dataLayer`.[^6]
