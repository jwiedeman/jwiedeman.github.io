---
title: Google Analytics on BigCommerce
summary: The native GA4 connection sends the full ecommerce funnel, but needs the standard checkout and conflicts with Tag Manager.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.bigcommerce.com/articles/en_US/Knowledge/GA4
  - https://support.bigcommerce.com/articles/Public/Google-Analytics-4-Events
---

Go to **[[fact:bigcommerce#data_solutions_path]]**, click **Connect** next to **Google Analytics 4** and enter the Measurement ID. With several storefronts, use **Data Solutions** in each storefront's settings in Channel Manager. You need the **Manage Web Analytics** permission.

No script is needed. The connection sends `search`, `view_promotion`, `view_item_list`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`.

## When it does not work

- The store does not use Optimized One-Page Checkout.
- The checkout is custom.
- The storefront is headless. Catalyst is the exception and is supported.

In those cases you have to send the events from your own code.

## Differences to expect

- **Refunds are off by default.** Create a Measurement Protocol API secret in GA4 and enter it in the same settings. Without it, GA4 revenue stays gross.
- **`shipping` includes tax** on purchases.
- **Product values exclude tax** on `view_item`, while the purchase value is the final cart value. Do not compare the two as if they were the same measure.
- **Declined cookies still send something.** With the cookie banner on, the connection uses Google consent mode, so a shopper who declines produces cookieless pings rather than nothing.

## Duplicates

Any other GA4 tag on the store repeats these events: one in Script Manager, one in the theme, or one in a Tag Manager container. BigCommerce advises turning Tag Manager off. If you need it, remove its GA4 events that the connection already sends, including the automatic ones such as `page_view`, and keep it for other tools.
