---
title: Events not firing
summary: Find out why Shopware 6 sends no analytics events, misses purchases or stopped filling the data layer after an update.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/component/analytics.html.twig
    quotes:
      - '{% if storefrontAnalytics and storefrontAnalytics.isActive() %}'
      - 'window.gtagActive = true;'
      - "window.trackOrders = '{{ storefrontAnalytics.isTrackOrders() }}';"
      - "window.gtagTrackingId = '{{ trackingId }}';"
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/advanced/storefront-analytics.md
    quotes:
      - 'With the default cookie consent, the script only starts after the shopper accepted the Google Analytics or Google Ads cookie.'
      - 'once per method and checkout'
      - 'Reported on the page after the login, so a wrong password reports nothing'
      - 'A guest checkout and a failed registration report nothing'
      - 'Analytics treats every element with a `data-product-information` attribute as a product'
      - 'Analytics are configured per sales channel in the Administration'
      - '`begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase` report it, `view_cart` does not.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/System/SalesChannel/Cookie/AnalyticsCookieCollectListener.php
    quotes:
      - "$entryGoogleAnalytics = new CookieEntry('google-analytics-enabled');"
      - "$entryGoogleAds = new CookieEntry('google-ads-enabled');"
      - '$entryGoogleAnalytics->expiration = 30;'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/events/purchase.event.js
    quotes:
      - "return activeRoute === 'frontend.checkout.finish.page' && window.trackOrders;"
      - 'Cannot get order number element - Skip order tracking'
      - 'Cannot determine order number - Skip order tracking'
      - "orderNumberElement.getAttribute('data-order-number')"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - 'Google Tag Manager setups that read parameters from `eventModel` must use the `ecommerce` data layer variables instead.'
      - '`login` and `sign_up` are reported again'
      - 'new events for `add_to_wishlist`, `remove_from_wishlist`, `view_cart`, `add_shipping_info`, and `add_payment_info` have been implemented'
      - 'The `.hidden-line-items-information` element is only rendered for a sales channel with active analytics.'
  - url: https://github.com/shopware/shopware/blob/v6.4.0.0/src/Storefront/Resources/views/storefront/page/checkout/finish/finish-details.html.twig
    quotes:
      - '<p class="finish-ordernumber">'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/page/checkout/finish/finish-details.html.twig
    quotes:
      - '<p class="finish-ordernumber" data-order-number="{{ page.order.orderNumber }}">'
      - '{% block page_checkout_finish_ordernumber %}'
  - url: https://github.com/shopware/docs/blob/main/concepts/api/store-api.md
    quotes:
      - 'It enables headless frontends (such as SPAs or native apps) to consume Shopware functionality via JSON over HTTP.'
order: 2
---

These steps are for Shopware's built-in [Google Analytics](doc:shopware/with/google-analytics) and [Tag Manager](doc:shopware/with/google-tag-manager) connection. The checks that apply to any site are under [events not firing](doc:concepts/tracking/events-not-firing).

## Nothing is sent at all

Open the shop, then type these in the browser console:

| Type | Expected | If not |
|---|---|---|
| `window.gtagActive` | `true` | Analytics is not active in this sales channel, or the theme has removed the block that loads it[^1] |
| `window.gtagTrackingId` | Your ID | The ID is wrong, or belongs to another channel |
| `window.trackOrders` | `"1"` | **Track orders** is off[^1] |

Settings are per sales channel,[^2] so check the domain you are testing.

If the first two are right, look at the cookies. With Shopware's cookie notice, the script waits for `google-analytics-enabled` or `google-ads-enabled`.[^2][^3] Accept one of them and try again. These cookies last 30 days,[^3] after which the visitor has to choose again.

A custom front end on the Store API[^8] has none of this. It must do its own tracking.

## Only purchases are missing

The event is sent on the order confirmation page, and only if **Track orders** is on. It takes the order number from an element in that page.[^4] Place a test order and read the console:

- **"Cannot get order number element":** the theme has no element with the class `finish-ordernumber`.
- **"Cannot determine order number":** the element is there but lacks the `data-order-number` attribute.[^4] The template in 6.4.0.0 did not have it yet,[^6] so look for a theme that copied an old version.

In both cases, restore the block `page_checkout_finish_ordernumber` from the standard template:[^7]

```twig
<p class="finish-ordernumber" data-order-number="{{ page.order.orderNumber }}">
```

Then [clear all caches](doc:shopware/troubleshoot/common-problems#a-change-is-not-visible).

If test orders work but some real ones are missing, those customers probably did not come back from the payment page, refused cookies or [block trackers](doc:concepts/tracking/ad-blocker-impact).

## It broke after an update

- **Tag Manager variables are empty since 6.7.17.0.** The data moved from `eventModel` to `ecommerce`.[^5] Change the variables in the container.
- **A custom script finds no line items.** The `.hidden-line-items-information` element is now printed only where Shopware's own analytics is active.[^5]
- **`login` and `sign_up` appear again.** They had stopped and came back in 6.7.17.0.[^5] The rise is not real growth.

On versions before 6.7.7.0, there are no events for the wishlist, `view_cart`, shipping or payment steps.[^5]

## Missing events that are correct

- `add_shipping_info` and `add_payment_info` are sent once per method in a checkout, not on every page load.
- `login` is sent on the page after the login, and only if it succeeded.
- A guest order sends no `sign_up`, unless the guest creates an account on the confirmation page.
- `view_cart` never carries a `coupon`.[^2]

## Products in your own template are not tracked

Since 6.7.17.0, analytics recognizes a product by the `data-product-information` attribute.[^2] A theme or extension with its own product tiles has to print it. The [developer guide](https://developer.shopware.com/docs/guides/plugins/plugins/storefront/advanced/storefront-analytics.html#products) shows the format.
