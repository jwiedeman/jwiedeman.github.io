---
title: "Google Analytics on WooCommerce"
summary: "The official free plugin covers the main store events, but reports a purchase only if the customer reaches the confirmation page."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/google-listings-and-ads/blob/3.14.0/readme.txt
    quotes:
      - 'Sync your WooCommerce product feed to Google Merchant Center'
      - 'the plugin''s own conversion tag'
  - url: https://github.com/woocommerce/google-listings-and-ads/blob/3.14.0/src/Google/GlobalSiteTag.php
    quotes:
      - 'Include the Google Ads conversion ID in WooCommerce Google Analytics for WooCommerce output, if available, or'
  - url: https://woocommerce.com/document/google-analytics-integration/
    quotes:
      - 'navigating to WooCommerce > Settings > Integration > Google Analytics'
      - 'the extension uses the variation''s SKU when it sends an SKU and the parent product''s ID when it sends an ID'
      - 'The extension does not provide any UI, like a cookie banner'
      - 'integrated with WP Consent API'
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/includes/class-wc-google-analytics.php
    quotes:
      - 'Product Identification'
      - 'Changing this setting may cause issues with historical data'
      - 'Orders paid with gateways which do not do this will not be tracked.'
      - 'return is_admin() || current_user_can( ''manage_options'' ) || empty( $this->settings[''ga_id''] )'
      - 'Checkout Process Initiated'
      - 'Product Impressions from Listing Pages'
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/includes/class-wc-google-gtag-js.php
    quotes:
      - '''purchase'' => ''woocommerce_thankyou'','
      - '''analytics_storage'' => ''denied'', ''ad_storage'' => ''denied'','
      - '''SE'', ''GB'', ''CH'','
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/includes/class-wc-abstract-google-analytics-js.php
    quotes:
      - '! $order->has_status( array( ''failed'', ''cancelled'' ) ) &&'
      - '$order->update_meta_data( ''_ga_tracked'', 1 );'
      - '$order->get_meta( ''_ga_tracked'' ) !== ''1'''
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/readme.txt
    quotes:
      - 'Send `add_to_cart` once, not twice, for a click on the "Add to cart" button of a block product grid.'
      - 'Block checkout events no longer count Product Bundles, Composite Products or Mix and Match items twice in the event value.'
      - 'Send the unit price, not the line total, as the item price in cart and checkout events'
      - 'Duplicate Google Analytics code causes a conflict in tracking.'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Ecommerce/Helpers.php
    quotes:
      - 'public const ORDER_TRACKED_META = ''_ga_tracked'';'
---

Two official plugins have similar names and do different jobs:

| Plugin | Purpose |
|---|---|
| **Google Analytics for WooCommerce** | Sends store events to GA4 |
| **Google for WooCommerce** | Product feed and Google Ads conversions [^1] |

They can run together. The Ads plugin detects the Analytics plugin and reuses its Google tag.[^2] The behavior below was read from Google Analytics for WooCommerce 2.5.1.

## Set up

Enter the measurement ID at **[[fact:woocommerce#ga_settings_path]]**[^3] and choose which events to send. The choices include purchases, add to cart, remove from cart, cart views, product lists, product clicks, product views and checkout start.[^4]

Set **Product Identification** before you collect data you care about. It sends the product ID or the SKU, and the plugin warns that a later change may cause issues with historical data.[^4] Variations differ too: with SKUs you see each variation that has one, with IDs only the parent product.[^3] If your Google Ads feed uses one of them, match it.

## Known gaps

- **Purchases need the confirmation page.** The event is attached to `woocommerce_thankyou`.[^5] If a payment gateway does not return the customer, the sale is missing from GA4.[^4] WooCommerce's order list is the true total.
- **Each order is sent once.** The plugin marks the order with `_ga_tracked`, so a reload does not repeat it.[^6] The mark is made on the server when the page is built. If the tag was blocked in the browser, the order is still marked and is not retried.
- **Failed and canceled orders are skipped.**[^6]
- **Consent starts as denied in the EEA, the UK and Switzerland.**[^5] The plugin has no banner. It works with consent plugins that support the WP Consent API.[^3]
- **Administrators are not tracked, but shop managers are.** The test is the `manage_options` permission,[^4] which [shop managers lack](doc:woocommerce/admin/roles). Test while logged out, and expect staff visits in the data.
- **Keep it updated.** Releases in November and December 2026 fixed double `add_to_cart` events from block product grids, bundles counted twice in the block checkout, and line totals sent as item prices.[^7] Expect a step in the figures when you update.

## Double counting

A theme's analytics field, Site Kit, a [Tag Manager container](doc:woocommerce/with/google-tag-manager) and this plugin can each send page views and purchases. The plugin's own documentation warns against duplicate code.[^7] Keep one.

GTM4WP marks orders with the same `_ga_tracked` field.[^8] With both plugins active, whichever handles an order first can stop the other from reporting it. Purchases then look right in one tool and low in the other.
