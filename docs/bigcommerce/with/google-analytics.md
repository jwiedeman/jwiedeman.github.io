---
title: Google Analytics on BigCommerce
summary: The native GA4 connection sends the full ecommerce funnel, but needs the standard checkout and conflicts with Tag Manager.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/GA4
    quotes:
      - 'Go to Settings › Data Solutions and click Connect next to Google Analytics 4.'
      - 'go to Channel Manager and click on Edit storefront settings for your storefront'
      - 'you must have the Manage Web Analytics permission enabled on your user account'
      - 'You don''t need to create or add any scripts to the control panel'
      - 'Your store must be using Optimized One-Page Checkout.'
      - 'Using a custom checkout with our GA4 integration is not supported.'
      - 'However, Catalyst storefronts support our native GA4 integration via BODL.'
      - 'The refund event is not tracked automatically and requires additional setup.'
      - 'a minimum amount of information is sent to Google using cookieless pings'
      - 'To avoid data collection interference, we recommend disabling Tag Manager.'
      - 'disable all events supported by the native integration, as well as the automatically collected events marked as (web)'
  - url: https://support.bigcommerce.com/articles/Public/Google-Analytics-4-Events
    quotes:
      - 'The search event is triggered'
      - 'The view_promotion event is triggered'
      - 'The view_item_list event is triggered'
      - 'The view_item event is triggered'
      - 'The add_to_cart event is triggered'
      - 'The remove_from_cart event is triggered'
      - 'The view_cart event is triggered'
      - 'The begin_checkout event is triggered'
      - 'The add_shipping_info event is triggered'
      - 'The add_payment_info event is triggered'
      - 'The purchase event is triggered when a shopper completes checkout.'
      - 'shipping cost including tax'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/platform-solutions/analytics-with-bodl
    quotes:
      - 'Price of the product before taxes; tax-exclusive price.'
      - 'Final value of cart after taxes, discounts, and coupons are applied.'
      - 'This event can trigger multiple times for a single order.'
      - 'A script that defines a function with the same name overrides the GA4 integration''s function and breaks Google Analytics tracking.'
      - 'defines a global function named subscribeOnBodlEvents'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Data-Solutions
    quotes:
      - 'Note that Turn on the data layer must be enabled for GA4 to work, and setting up GA4 will automatically enable it.'
---

Go to **[[fact:bigcommerce#data_solutions_path]]**, click **Connect** next to **Google Analytics 4** and enter the Measurement ID. With several storefronts, use **Data Solutions** in each storefront's settings in Channel Manager. You need the **Manage Web Analytics** permission.[^1]

No script is needed.[^1] The connection sends `search`, `view_promotion`, `view_item_list`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`.[^2]

## When it does not work

- The store does not use Optimized One-Page Checkout.[^1]
- The checkout is custom.[^1]
- The storefront is headless. Catalyst is the exception and is supported.[^1]
- Someone turned off **Turn on the data layer** in the advanced settings of Data Solutions. The connection needs it.[^4]
- Another script on the store defines a function called `subscribeOnBodlEvents`. That is the name the connection uses, so the second one replaces it and tracking stops.[^3] Search the theme and Script Manager for it.

With a custom checkout or another headless storefront, you have to send the events from your own code.

## Differences to expect

- **Refunds are off by default.** Create a Measurement Protocol API secret in GA4 and enter it in the same settings.[^1] Without it, GA4 revenue stays gross.
- **`shipping` includes tax** on purchases.[^2]
- **Product values exclude tax** on `view_item`, while the purchase value is the final cart value after tax, discounts and coupons.[^3] Do not compare the two as if they were the same measure.
- **Shipping and payment steps can repeat.** Both can fire several times for one order,[^3] so count users or sessions in a funnel, not events.
- **Declined cookies still send something.** With the cookie banner on, the connection uses Google [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2), so a shopper who declines produces cookieless pings rather than nothing.[^1]

## Duplicates

Any other GA4 tag on the store repeats these events: one in Script Manager, one in the theme, or one in a Tag Manager container. BigCommerce advises turning Tag Manager off. If you need it, remove its GA4 events that the connection already sends, including the automatic ones,[^1] and keep it for other tools.
