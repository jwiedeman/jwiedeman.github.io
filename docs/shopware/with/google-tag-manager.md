---
title: Google Tag Manager on Shopware
summary: Since 6.7 the sales channel's Analytics field accepts a GTM- ID and pushes events to the data layer, behind Shopware's cookie consent.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-sales-channel/snippet/en.json
    quotes:
      - 'If you want to use the Google Tag Manager, then use an ID which starts with `GTM-`.'
      - '"tabAnalytics": "Analytics"'
      - '"label": "Track orders"'
  - url: https://github.com/shopware/shopware/blob/v6.7.0.0/src/Storefront/Resources/views/storefront/component/analytics.html.twig
    quotes:
      - "(trackingId starts with 'GTM-' ? 'gtm.js?id=' : 'gtag/js?id=')"
  - url: https://github.com/shopware/shopware/blob/v6.6.10.34/src/Storefront/Resources/views/storefront/component/analytics.html.twig
    quotes:
      - "window.gtagURL = 'https://www.googletagmanager.com/gtag/js?id={{ trackingId }}';"
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/advanced/storefront-analytics.md
    quotes:
      - 'pushes ecommerce events to `window.dataLayer` in the format Google documents for GA4. The previous ecommerce object is cleared first.'
      - 'use the GA4 event tag with "Send Ecommerce data" enabled'
      - 'are pushed with their parameters at the top level'
      - 'With the default cookie consent, the script only starts after the shopper accepted the Google Analytics or Google Ads cookie.'
      - 'The list IDs are a contract that Google Tag Manager triggers can rely on'
      - '| Search results | `search` |'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - 'Google Tag Manager setups that read parameters from `eventModel` must use the `ecommerce` data layer variables instead.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/analytics-event.js
    quotes:
      - "if (!window.gtagIsTagManager) { gtag('event', name, eventParameters); return; }"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/google-analytics.plugin.js
    quotes:
      - 'if (window.useDefaultCookieConsent && !CookieStorageHelper.getItem(this.cookieEnabledName) && !CookieStorageHelper.getItem(this.cookieAdsEnabledName)) { return; }'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/component/analytics.html.twig
    quotes:
      - 'Always set default consent (only denied is allowed with default)'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/events/purchase.event.js
    quotes:
      - "return activeRoute === 'frontend.checkout.finish.page' && window.trackOrders;"
      - "this.pushEvent('purchase', { 'transaction_id': orderNumber,"
---

Put the `GTM-` container ID in the tracking ID field on the sales channel's **Analytics** tab, and turn on **Track orders**.[^1] Shopware loads the container and fills the data layer. This works from 6.7.0.0.[^2] Version 6.6 loads any ID as a Google tag,[^3] so it needs an extension or a [template change](doc:shopware/setup/add-scripts).

## Data layer format

From 6.7.17.0, ecommerce events arrive in the standard GA4 shape:[^4]

```js
window.dataLayer.push({ ecommerce: null });
window.dataLayer.push({
  event: 'add_to_cart',
  ecommerce: {
    currency: 'EUR',
    value: 39.98,
    items: [{ item_id: 'SW10001', item_name: 'Shirt', price: 19.99, quantity: 2 }]
  }
});
```

In the GA4 event tag, turn on **Send Ecommerce data**. Events such as `login` and `search` put their values at the top level instead.[^4]

**Updating from an earlier 6.7 release can break an existing container.** Containers that read values from `eventModel` must be changed to read `ecommerce`.[^5]

`item_list_id` is safe to use in triggers. Shopware treats values such as `search`, `wishlist` and `category:<id>` as a fixed contract.[^4]

## Consent gets in the way

With Shopware's own cookie notice, the container itself waits until the shopper accepts the Google Analytics or Google Ads cookie.[^4] Two results follow:

- Tags that need no consent do not run either until then.
- A consent banner delivered through the container can never appear, because the container has not loaded.

If you use another consent tool, turn off Shopware's notice. The container then loads at once,[^7] with Google's consent signals set to denied,[^8] and your tool has to update them. The [consent section for Google Analytics](doc:shopware/with/google-analytics#consent) covers the setting.

Accepting only the analytics cookie also starts the container. Tags for other vendors do not know what was accepted unless you give them consent checks of their own.

## Duplicates

- With a `GTM-` ID, Shopware does not also send events straight to GA4,[^6] so the container needs its own GA4 tags.
- Remove any extension that pushes a data layer first, or each event appears twice.
- `purchase` is pushed each time the order confirmation page loads, with no check for a reload.[^9] Pass `transaction_id` as the order ID to every conversion tag, so the vendor can drop repeats.
