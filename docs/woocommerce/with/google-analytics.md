---
title: Google Analytics on WooCommerce
summary: The official free plugin covers the main store events, but reports a purchase only if the customer reaches the confirmation page.
status: reviewed
checked: 2026-12-16
sources:
  - https://woocommerce.com/document/google-analytics-integration/
  - https://wordpress.org/plugins/woocommerce-google-analytics-integration/
  - https://github.com/woocommerce/woocommerce-google-analytics-integration
  - https://github.com/woocommerce/google-listings-and-ads
---

Two official plugins have similar names and do different jobs:

| Plugin | Purpose |
|---|---|
| **Google Analytics for WooCommerce** | Sends store events to GA4 |
| **Google for WooCommerce** (formerly Google Listings & Ads) | Product feed and Google Ads conversions. It does not set up GA4 reporting |

They can run together. The Ads plugin detects the Analytics plugin and reuses its Google tag.

## Set up

Enter the measurement ID at **[[fact:woocommerce#ga_settings_path]]** and choose which events to send. The choices are purchases, add to cart, remove from cart, cart views, product lists, product clicks, product views and checkout start.

Set **Product Identification** before you collect data you care about. It sends either the product ID or the SKU, and changing it later splits each product's history in two. If the Google Ads feed uses one of them, match it.

## Known gaps

- **Purchases need the confirmation page.** The event is attached to `woocommerce_thankyou`. If a payment gateway does not return the customer, the sale is missing from GA4. WooCommerce's order list is the true total.
- **Each order is sent once.** The plugin marks the order with `_ga_tracked`, so a reload does not repeat it. If the tag was blocked or consent was refused on that first view, the order is already marked and is not retried.
- **Failed and canceled orders are skipped.**
- **Consent starts as denied in the EEA, the UK and Switzerland.** The plugin has no banner. It needs a consent plugin that supports the WP Consent API, or those visitors are never fully measured.
- **Administrators are not tracked.** Test while logged out.
- **Keep it updated.** Releases in November and December 2026 fixed double `add_to_cart` events, wrong item prices and double-counted bundles in block-based stores. Expect a step in the figures when you update.

## Double counting

A theme's analytics field, Site Kit, a [Tag Manager container](doc:woocommerce/with/google-tag-manager) and this plugin can each send page views and purchases. Keep one. Purchases that share a transaction ID may be removed by GA4; page views and cart events are not.
