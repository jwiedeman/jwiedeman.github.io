---
title: Google Tag Manager on Shopware
summary: Since 6.7 the sales channel's Analytics field accepts a GTM- ID and pushes events to the data layer, behind Shopware's cookie consent.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.shopware.com/docs/guides/plugins/plugins/storefront/advanced/storefront-analytics.html
  - https://github.com/shopware/shopware/blob/trunk/RELEASE_INFO-6.7.md
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/views/storefront/component/analytics.html.twig
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/google-analytics.plugin.js
---

Put the `GTM-` container ID in the tracking ID field on the sales channel's **Analytics** tab, and turn on **Track orders**. Shopware loads the container and fills the data layer. Version 6.6 treats any ID as a Google tag, so it needs an extension or a [template change](doc:shopware/setup/add-scripts).

## Data layer format

From 6.7.17.0, ecommerce events arrive in the standard GA4 shape:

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

In the GA4 event tag, turn on **Send Ecommerce data** with the data layer as the source. Events such as `login` and `search` put their values at the top level instead.

**Updating from an earlier 6.7 release can break an existing container.** Containers that read values from `eventModel` must be changed to read `ecommerce`.

## Consent gets in the way

With Shopware's cookie notice on, the container itself waits for consent to the Analytics or Ads cookie. Two results follow:

- Tags that need no consent do not run either until the shopper accepts.
- A consent banner delivered through the container can never appear, because the container has not loaded.

If you use another consent tool, load the container from a template, leave the Analytics tab inactive, and supply the data layer yourself or with an extension.

## Duplicates

With a `GTM-` ID in the field, Shopware does not also send events straight to GA4, so the container needs its own GA4 tags. Remove any extension that pushes a data layer first, or each event appears twice.
