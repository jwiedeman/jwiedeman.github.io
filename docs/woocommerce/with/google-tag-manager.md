---
title: Google Tag Manager on WooCommerce
summary: WooCommerce has no data layer; a plugin must supply one, and the two main choices differ in which events they push.
status: reviewed
checked: 2026-12-16
sources:
  - https://wordpress.org/plugins/duracelltomi-google-tag-manager/
  - https://github.com/woocommerce/google-listings-and-ads/blob/trunk/readme.txt
  - https://github.com/woocommerce/google-listings-and-ads/blob/trunk/src/Google/GlobalSiteTag.php
---

Loading the container is easy. The work is getting product and order data into the data layer, because WooCommerce does not publish one. Choose one plugin to do both jobs.

| | GTM4WP | Google for WooCommerce |
|---|---|---|
| Made by | Independent developer | WooCommerce |
| Tag Manager support | Its main purpose | Added in version 3.12.0, December 2026 |
| Events | GA4 ecommerce events from product view to purchase, plus optional server-side refunds | `view_item`, `add_to_cart` and `purchase` only |
| Cart and Checkout blocks | Supported | Not stated |
| Good for | Full funnel reporting | Google Ads stores that only need the basics |

If both are active, the same add to cart and purchase are pushed twice in the same format, and the container cannot tell them apart.

## Purchases that go missing

Both push `purchase` on the order confirmation page. Two things break that:

- **Gateways that do not return the customer.** Turn on auto-return in the gateway. PayPal and some others leave it off.
- **Custom thank-you pages** from funnel plugins, which may not run WooCommerce's own hooks. GTM4WP 2.0 and later has a setting for a custom confirmation page. Its "Reliable purchase tracking" setting sends a missed purchase on the customer's next page in the same browser session.

Neither helps if the customer never comes back.

## Google Ads conversions

Google for WooCommerce turns off its own Ads conversion tag when the container it is connected to already tracks the same conversion. It cannot see a container loaded by GTM4WP or pasted into the theme, so in that case check for two conversions per order.
