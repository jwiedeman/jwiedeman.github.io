---
title: Google Analytics on Ecwid
summary: "Ecwid sends a full set of store events from one ID field, but begin_checkout fires in the cart, login fires before anyone signs in, and page views depend on your URL setting."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecwid.com/blog/how-to-add-google-analytics-to-your-online-store.html
    quotes:
      - "From your Ecwid admin, go to Settings → General → Tracking & Analytics."
  - url: https://shop.netcash.co.za/blog/docs/netcash-shop/adding-google-analytics-tracking/
    quotes:
      - "You can use your Google Analytics 4 (a “G-” ID or a universal “GT-” ID) property ID."
      - "Paste the ID you’ve copied in the Google Analytics ID field"
      - "add_payment_info (with parameters) — when someone chooses a payment method and presses the “Place Order” button"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-tracker-chunk-google-n0ahfi6i.js
    quotes:
      - "ADD_PAYMENT_INFO:`add_payment_info`,ADD_SHIPPING_INFO:`add_shipping_info`,ADD_TO_CART:`add_to_cart`,ADD_TO_WISHLIST:`add_to_wishlist`,BEGIN_CHECKOUT:`begin_checkout`"
      - "PURCHASE:`purchase`,REMOVE_FROM_CART:`remove_from_cart`,SEARCH:`search`,SHARE:`share`,VIEW_ITEM:`view_item`,VIEW_ITEM_LIST:`view_item_list`"
      - "r===l.CART&&t.checkout.cartItems.length>0&&o(y.BEGIN_CHECKOUT"
      - "r===l.SIGN_IN?o(y.LOGIN"
      - "e.page!==void 0&&m(n)&&o(y.PAGE_VIEW"
      - "a!==void 0&&!c&&o(y.PURCHASE"
      - "isRunningViaMeasurementAPI:c"
      - "if(!ee()&&a!==void 0){let e=w(a);o=d(e,!0,n,r),b(),C(_.DEFAULT,t.value)}return T(e,i()),o"
      - "n(`consent`,e,{ad_storage:t,analytics_storage:t,ad_user_data:t,ad_personalization:t})"
      - "updateTrackingConsent(){C(_.UPDATE,r.value)}"
      - "transaction_id:t.vendorOrderNumber"
      - "value:i.amounts.total"
      - "item_id:t.variationOverrides.sku??``"
      - "return`/product/${e.productId}`"
      - "return`/checkout/address`"
      - "e.analyticsId!==void 0&&n(`config`,e.analyticsId,r)"
      - "a(`event`,r,ie(t,i)),oe()"
      - "case l.CART:return`/bag`"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-tracker-g52e0i3e.js
    quotes:
      - "function _e(e){let t=E(e?.storefrontUrls);return re(t)}"
      - "Io as re,Ll as ie"
      - "function vn(e){return e.productInfo?.sku??``}"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/shared-dz4k1ao3.js
    quotes:
      - "function tc(e){return e.type===$s.HASH_BASED}"
      - "tc as Io,Rp as Ir"
      - "u=M(()=>!o.value||s.value===H.ANALYTICS_ONLY||s.value===H.ACCEPT)"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "By default, Enhanced Measurement listens for history events"
      - "you may end up with duplicate pageviews"
      - "disable the \"Page changes based on browser history events\" option"
      - "To disable the default page_view event that is sent by the config command"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Don't include shipping or tax."
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/optimize-custom-website-seo-with-better-urls.md
    quotes:
      - "Default URL generation on custom websites includes hashbang"
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/new-order-is-placed-event
    quotes:
      - "Order ID. Matches order id in REST API and customer emails."
  - url: https://developers.google.com/tag-platform/gtagjs/routing
    quotes:
      - "If a send_to parameter is not set, events are routed to the default target group."
      - "The default group includes all products and accounts from config"
---

In the Ecwid admin, go to **[[fact:ecwid#tracking_path]]**,[^1] paste a `G-` or `GT-` ID in the **Google Analytics ID** field and save.[^2] No code is needed.

The help page lists the events but not their fields or their exact triggers. Everything below marked[^3] comes from the storefront's own code, as Ecwid served it on December 22, 2026. It can change without notice, so check anything you depend on in DebugView.

## What it sends

`page_view`, `view_item_list`, `view_item`, `search`, `login`, `add_to_wishlist`, `add_to_cart`, `remove_from_cart`, `share`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`.[^3] There is no `view_cart`.

Some of them do not mean what you would expect:[^3]

| Event or field | What happens |
|---|---|
| `begin_checkout` | Sent when the cart page opens with something in it. Read it as "viewed the cart" |
| `login` | Sent when the sign-in page opens, whether or not anyone signs in |
| `add_payment_info` | Sent when the shopper presses the button that places the order,[^2] not when they choose how to pay |
| `item_id` | The product's SKU. A product without one arrives with an empty ID |
| `value` on `purchase` | The order total. Google asks for a value without shipping and tax,[^7] so revenue looks higher than in stores that follow the rule |

`transaction_id` is the order's vendor number,[^3] the one in customer emails,[^9] so you can match purchases to orders by hand.

## Page views depend on your URLs

Ecwid sends its own `page_view` only when the store uses hashbang addresses (`/#!/`),[^3][^4][^5] the default on custom sites.[^8] It then also replaces the page location with one of its own, such as `/product/123`, `/bag` or `/checkout/address`.[^3] Reports show those paths, although no such pages exist on your site. The code also leaves on the page view that a Google tag sends when it is configured,[^3][^6] so check in DebugView whether the landing page counts twice.

With clean URLs, Ecwid sends none and leaves the job to Google's enhanced measurement, which listens for changes in the browser history by default.[^6] If somebody switched off **Page changes based on browser history events**, a clean-URL store records one page view per page load, however many products the shopper opens. Switching a live store to clean URLs also changes every page path in your reports, so note the date.

## Purchases sent from the server

The storefront has a mode for sending purchases through Google's Measurement Protocol. While it is on, the browser stops sending `purchase`,[^3] so the two do not add up to double. If purchases never show in the browser's network panel but do reach your reports, this mode is the likely reason. Ecwid's help center refused our reader, so we cannot say where it is switched on.

## A Google tag already on the site

If the host page has loaded a Google tag before the store starts, Ecwid uses that one and adds its own ID to it.[^3] Three things follow:

- **Your other properties get the store events too.** Ecwid does not say which ID its events are for,[^3] and Google sends such events to every ID configured on the page.[^10]
- **The same ID in both places** can count page views twice. Keep the ID in only one place for each property, or check that one step produces one `page_view`.
- **Consent.** Ecwid does not set its consent default in this case, but it still sends an update when the shopper answers the store's banner. The update sets all four signals to the same value.[^3] A shopper who chose analytics cookies only counts as allowed,[^5] so the advertising signals are granted as well. If you need them kept apart, test this before you rely on the store's banner.

Do not also send store events through [Tag Manager](doc:ecwid/with/google-tag-manager) to the same property.
