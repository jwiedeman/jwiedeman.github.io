---
title: Google Analytics on Shopware
summary: Shopware 6 has a full GA4 integration per sales channel, with its own cookies, a consent gate and a payload that changed in 6.7.17.0.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-sales-channel/snippet/en.json
    quotes:
      - '"tabAnalytics": "Analytics"'
      - 'you will receive a tracking ID in the format `G-XXXXXXXXXX`'
      - '"label": "Activate Google Analytics"'
      - '"label": "Track orders"'
      - '"label": "Anonymise IP"'
      - "When enabled, a 'view_cart' event is also fired when the offcanvas cart opens, not just on the dedicated cart page. Useful for detailed funnel analysis but may inflate cart view metrics."
      - 'the SHA256-hashed customer email address is sent with the purchase event to support Google Ads Enhanced Conversions'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/advanced/storefront-analytics.md
    quotes:
      - 'Analytics are configured per sales channel in the Administration'
      - 'With the default cookie consent, the script only starts after the shopper accepted the Google Analytics or Google Ads cookie.'
      - 'is the position price: all line items including promotion discounts, without shipping.'
      - '`shipping` and `tax` of `purchase` are reported separately from `value`.'
      - '| `view_item_list` | A product listing is shown'
      - 'Earlier versions send a different payload.'
      - 'A guest checkout and a failed registration report nothing'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/events/purchase.event.js
    quotes:
      - "return activeRoute === 'frontend.checkout.finish.page' && window.trackOrders;"
      - "const orderNumberElement = document.querySelector('.finish-ordernumber');"
      - 'Cannot get order number element - Skip order tracking'
      - "orderNumberElement.getAttribute('data-order-number')"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/component/analytics.html.twig
    quotes:
      - "'cookie_prefix': '_swag_ga',"
      - "'cookie_domain': 'none',"
      - 'Always set default consent (only denied is allowed with default)'
      - "'anonymize_ip': '{{ storefrontAnalytics.isAnonymizeIp() }}',"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/plugin/google-analytics/google-analytics.plugin.js
    quotes:
      - 'if (window.useDefaultCookieConsent && !CookieStorageHelper.getItem(this.cookieEnabledName) && !CookieStorageHelper.getItem(this.cookieAdsEnabledName)) { return; }'
      - 'this.handleTrackingLocation(); this.handleCookieChangeEvent(); if (window.useDefaultCookieConsent'
      - 'this.storage.setItem( this._getGclidStorageKey(), gclid, );'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - 'Items use `item_id`, `item_name` and `item_brand` instead of `id`, `name` and `brand`, and numeric values are numbers instead of strings.'
      - 'is the position price including promotion discounts, and the applied promotion codes are reported as `coupon`.'
      - '`login` and `sign_up` are reported again'
      - 'A new Enhanced Conversions option was added to the Google Analytics integration.'
      - 'A new configuration option `Track offcanvas cart` has been added to the Sales Channel Analytics settings.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/System/Resources/config/basicInformation.xml
    quotes:
      - '<label>Use default cookie notification</label>'
      - 'Deactivate the default cookie notification only if you are using an alternative third-party solution.'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "Set to 'none' to set the cookie without specifying a domain."
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/helper/storage/storage.helper.js
    quotes:
      - 'return this._storage = window.localStorage;'
---

You do not need an extension for standard GA4 ecommerce reporting.

1. Open the sales channel in the admin and go to its **Analytics** tab.
2. Enter the `G-` measurement ID as **Tracking ID** and turn on **Activate Google Analytics**.
3. Turn on **Track orders**.[^1] It is a separate switch, and without it there are no purchases.[^3]

Repeat for each sales channel, because there is no global setting.[^2]

| Option | What it changes |
|---|---|
| Track orders | Sends `purchase` |
| Track offcanvas cart | Also sends `view_cart` when the slide-out cart opens, so cart views rise |
| Enhanced Conversions | Sends a hashed customer email with the purchase, for Google Ads |

The labels are from 6.7.17.1.[^1] **Track offcanvas cart** arrived in 6.7.7.0 and **Enhanced Conversions** in 6.7.12.0.[^6]

## What is sent

The GA4 ecommerce events from `view_item_list` to `purchase`, plus wishlist, login, sign-up and search. In 6.7.17.0 and later, `value` in the checkout and purchase is the item total after promotions and without shipping, which is reported separately.[^2] Compare it with item totals in Shopware, not with order totals.

## Consent

**With Shopware's own cookie notice**, the script loads only after the shopper accepts the Google Analytics or the Google Ads cookie.[^2] Someone who ignores the notice sends nothing, not even the cookieless pings of [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

**With another consent tool**, you turn off **Use default cookie notification** in the basic information settings.[^7] The script then loads at once for everyone,[^5] with all four consent signals set to denied.[^4] Your tool has to send Google's consent update after a choice, or block the script itself. If it does neither, every visit stays denied.

One thing happens before consent in both cases: an ad click ID (`gclid`) in the address is saved in the browser's local storage.[^5][^9] Mention it to whoever reviews your consent setup.

## Differences to expect

- **The cookies are renamed.** Shopware sets the prefix `_swag_ga`.[^4] Server code that looks for a plain `_ga` cookie finds nothing. A second, hand-installed tag uses other cookies and counts the same person as another user.
- **Subdomains do not share visitors.** The cookie is set without a domain,[^4][^8] so it stays on the host that set it. Shops on `www.` and `b2b.` see two users.
- **6.7.17.0 changed the data.** Items now use GA4's names (`item_id`, not `id`), numbers are sent as numbers, and `value` includes promotion discounts. `login` and `sign_up` came back after not being reported.[^6] Note the update date, because comparisons across it mislead.
- **Themes can break purchases.** The event reads the order number from the `.finish-ordernumber` element. A theme that removes it stops the event, with only a console warning.[^3]
- **Some orders never arrive**, since everything is sent from the browser. Treat Shopware's orders as the true total.

Do not add a GA4 extension or a pasted tag while this is active. Each purchase would be sent twice.
