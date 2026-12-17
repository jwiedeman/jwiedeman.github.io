---
title: Google Analytics on Shopware
summary: Shopware 6 has a full GA4 integration per sales channel, with its own cookies, a consent gate and a payload that changed in 6.7.17.0.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.shopware.com/en/shopware-6/configuration/swsaleschannel/saleschannel/
  - https://developer.shopware.com/docs/guides/plugins/plugins/storefront/advanced/storefront-analytics.html
  - https://github.com/shopware/shopware/blob/trunk/RELEASE_INFO-6.7.md
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/views/storefront/component/analytics.html.twig
  - https://github.com/shopware/shopware/blob/trunk/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/google-analytics.plugin.js
---

You do not need an extension for standard GA4 ecommerce reporting.

1. Open the sales channel in the admin and go to its **Analytics** tab.
2. Enter the `G-` measurement ID and activate Google Analytics.
3. Turn on **Track orders**. It is a separate switch; without it there are no purchases.

Repeat for each sales channel. There is no global setting.

| Option | What it changes |
|---|---|
| Track orders | Sends `purchase` |
| Track offcanvas cart | Also sends `view_cart` when the slide-out cart opens, so cart views rise |
| Enhanced Conversions | Sends a hashed customer email after a purchase, for Google Ads |

## What is sent

The GA4 ecommerce set from `view_item_list` to `purchase`, plus wishlist, login, sign-up and search events. `value` is the item total after promotions and without shipping.

## Differences to expect

- **The script waits for consent.** With the default cookie notice, it loads only after the shopper accepts the Analytics or Ads cookie. Visitors who ignore the notice send nothing, not even cookieless pings.
- **The cookies are renamed.** Shopware sets the prefix `_swag_ga`. Server code that looks for a plain `_ga` cookie finds nothing. A second, hand-installed tag uses different cookies and counts the same person as another user.
- **6.7.17.0 changed the data.** Items now use GA4's names (`item_id`, not `id`), numbers are sent as numbers, and `value` includes promotion discounts. Earlier versions send less. Note the update date, because comparisons across it mislead.
- **Themes can break purchases.** The purchase event reads the order number from the `.finish-ordernumber` element. A theme that removes it stops the event, with only a console warning.
- **Blocked or closed browsers lose orders**, since everything is sent from the browser. Treat Shopware's orders as the true total.

Do not add a GA4 store extension or a pasted tag while this is active. Each purchase would be sent twice.
