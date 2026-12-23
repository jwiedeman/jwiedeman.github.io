---
title: Events not firing
summary: Usually the script ran before the store existed, the shopper has not accepted cookies, or, on WordPress, the store has not started because nobody has moved the mouse.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ecwid.com/storefronts/get-started/quickstart-customize-storefront-with-ecwid-js-api.md
    quotes:
      - "you'll need to initialize Ecwid JS API in it"
      - "Ecwid.OnAPILoaded.add(function() {"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/js/static-page.js
    quotes:
      - "var staticDivEventsForLazyLoading = ['mousedown', 'mouseup', 'mousemove', 'contextmenu', 'keydown', 'keyup'];"
      - "var staticDivTouchEventsForLazyLoading = ['touchstart', 'touchend', 'touchcancel', 'touchmove'];"
      - "loadScriptJs(lazyInitDynamic);"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/includes/class-ec-store-defer-init.php
    quotes:
      - "return apply_filters( 'ecwid_is_defer_store_init_enabled', true );"
      - "if ( ! Ecwid_Store_Page::is_store_page() && ! $has_widgets_on_page ) { return false; }"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/includes/shortcodes/class-ecwid-shortcode-productbrowser.php
    quotes:
      - "if ( Ec_Store_Defer_Init::is_enabled() ) { ?> ec.storefront.staticPages.lazyLoading = {"
      - "if ( Ecwid_Static_Page::is_enabled_static_home_page() ) {"
  - url: https://docs.ecwid.com/storefronts/manage-customers-on-the-storefront/manage-customers-cookie-consent.md
    quotes:
      - "Customer hasn't given their consent yet."
      - "Collect only essential cookies."
      - "allows you to catch any changes to the consent value"
      - "The JavaScript method is useful when you add Ecwid to a website that asks for users' cookie consent before Ecwid."
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/apps-tracker-chunk-google-n0ahfi6i.js
    quotes:
      - "n(`consent`,e,{ad_storage:t,analytics_storage:t,ad_user_data:t,ad_personalization:t})"
      - "C(_.DEFAULT,t.value)"
  - url: https://docs.ecwid.com/storefronts/store-configuration-settings/behavioral-configs.md
    quotes:
      - "Use this config to redirect customers to a custom URL instead of the default"
      - "This method only works for online payment methods."
  - url: https://docs.ecwid.com/webhook-automations/learn-ecwid-webhooks/list-of-webhook-events.md
    quotes:
      - "Triggers when a new order is placed in the store. Supports both orders made at the checkout and orders created with REST API."
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/new-order-is-placed-event
    quotes:
      - "This event allows tracking placed orders on the storefront"
      - "Internal order ID. Use ID from vendorNumber instead."
      - "Order ID. Matches order id in REST API and customer emails."
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/cart-details-are-changed-event
    quotes:
      - "Cart is initialized, synced, or cleared."
      - "Shipping address is added or updated."
      - "Total quantity of products added to the shopping cart."
  - url: https://docs.ecwid.com/webhook-automations/setup-webhooks/how-to-process-webhooks.md
    quotes:
      - "Ecwid API will retry to deliver this webhook for the next 24h"
  - url: https://d34ikvsdm2rlij.cloudfront.net/storefront/static/2026/all/shared-dz4k1ao3.js
    quotes:
      - "u=M(()=>!o.value||s.value===H.ANALYTICS_ONLY||s.value===H.ACCEPT)"
order: 2
---

Open the store page, then the browser console, and type `Ecwid`. The answer tells you which section to read.

| What you see | Read |
|---|---|
| `Ecwid is not defined` | [The store has not started](#the-script-runs-before-the-store) |
| The same, but it works after you move the mouse, on WordPress | [Delayed start](#wordpress-nothing-fires-until-the-visitor-moves) |
| An object, but nothing reaches your analytics | [Consent](#the-shopper-has-not-accepted-cookies) |
| Only purchases are missing | [Purchases](#purchases-are-missing) |
| One event at landing and none after | [Views change without a page load](doc:ecwid/setup/add-scripts#views-change-without-a-page-load) |

If the store is inside an iframe, the console shows the host page. Choose the store's frame in the console's context menu first.

## The script runs before the store

Every call to the JavaScript API belongs inside `Ecwid.OnAPILoaded.add()`.[^1] That still fails if your script runs before Ecwid's own, because `Ecwid` does not exist yet. The sample in [add scripts and tags](doc:ecwid/setup/add-scripts#views-change-without-a-page-load) waits for it.

## WordPress: nothing fires until the visitor moves

On the store's home page, Ecwid's WordPress plugin can show a static copy of the store and hold back the real one. It loads Ecwid's script only when the visitor moves or clicks the mouse, touches the screen or presses a key.[^2] The same delay applies to pages that have only an Ecwid widget, such as the cart icon.[^3]

Ecwid's built-in tracking is part of that script. A visitor who opens the store page and leaves is never counted by it, and automated tests that do not move the pointer see no events. Counts from a tag in the WordPress theme will be higher.

The delay is good for [loading speed](doc:ecwid/troubleshoot/slow-loading#wordpress-shows-it-on-one-page-only), so remove it only if the missing visits matter more. The plugin has a filter for this,[^3] and the static page then loads the store at once.[^4] In a small plugin or the child theme:

```php
add_filter( 'ecwid_is_defer_store_init_enabled', '__return_false', 20 );
```

We read this in the code of version 7.0.11 and have not run it.

## The shopper has not accepted cookies

`Ecwid.getTrackingConsent()` returns the current answer. `UNDEFINED` means that the shopper has not chosen, and `DECLINED` allows only essential cookies.[^5] If the store is set to ask for consent, Ecwid's own Google tag starts with every consent signal denied until the shopper accepts.[^6][^12]

If your website has its own cookie banner, the store does not know about it. Pass the answer on with `Ecwid.setTrackingConsent()`,[^5] or shoppers who accepted on your site are still unknown to the store.

## Purchases are missing

`OnOrderPlaced` runs in the shopper's browser on the storefront.[^9] It cannot run if the shopper pays on another site and closes the tab. Check two more things:

- **A custom thank-you page.** The `custom_redirect_after_purchase` setting sends shoppers to your own address instead of Ecwid's thank-you page, for online payments only.[^7] If card orders are missing and bank transfers are not, look for it. Put your purchase tag on that page.
- **The order number.** Use `vendorNumber`. It matches the number in customer emails, while `orderNumber` is internal.[^9] With the wrong one, your analytics and your orders cannot be compared.

For a count that does not depend on the browser, use the `order.created` webhook. It also fires for orders created through the REST API,[^8] so filter those out if they are not sales from the site. Ecwid retries a failed delivery for 24 hours,[^11] so ignore an order you have already recorded.

## Cart events fire too often

`OnCartChanged` is not "added to cart". It also runs when the cart first loads, and when a shipping address is entered.[^10] Keep the last `productsQuantity` and act only when it goes up.
