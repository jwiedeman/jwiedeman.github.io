---
title: "Common problems"
summary: "Fixes for a hidden store, stuck orders, missing payment methods, a cart that empties and pages that break after an update."
status: proven
checked: 2026-12-22
sources:
  - url: https://woocommerce.com/document/configuring-woocommerce-settings/coming-soon-mode/
    quotes:
      - 'Go to WooCommerce > Settings > Site visibility to switch between Coming soon and Live.'
      - 'Stores that install WooCommerce and complete the onboarding process will default to Coming soon mode.'
      - 'A server cache may still contain the old page.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Internal/ComingSoon/ComingSoonRequestHandler.php
    quotes:
      - 'Early exit if the user is logged in as administrator / shop manager.'
  - url: https://woocommerce.com/document/managing-orders/troubleshooting-orders/
    quotes:
      - 'Orders do not automatically change from Processing to Completed.'
      - 'Verify that your payment gateway is set to both Authorize and Capture the charge'
      - 'Stripe for WooCommerce requires manual webhook configuration'
      - 'Missing notes often suggest that the payment gateway failed to communicate with WooCommerce'
  - url: https://woocommerce.com/document/managing-orders/order-statuses/
    quotes:
      - 'WooCommerce automatically cancels eligible Pending payment orders created through checkout after the configured time limit'
      - 'like direct bank transfer (BACS). Offline payment methods require you to manually verify the payment was processed.'
      - 'those in which all products are both virtual and downloadable'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/settings/class-wc-settings-products.php
    quotes:
      - '''id'' => ''woocommerce_hold_stock_minutes'''
      - '''default'' => ''60'','
  - url: https://woocommerce.com/document/cart-checkout-blocks-status/
    quotes:
      - 'if your payment gateway isn''t compatible with the block version of the checkout, it may not appear as a payment option'
      - 'Choose “Classic Shortcode”.'
  - url: https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/
    quotes:
      - 'make sure you exclude the following pages from the cache'
      - 'These pages need to stay dynamic since they display information specific to the current customer and their cart.'
  - url: https://woocommerce.com/document/template-structure/
    quotes:
      - 'WooCommerce core templates will update, but your custom overrides will not'
  - url: https://woocommerce.com/document/fix-outdated-templates-woocommerce/
    quotes:
      - 'Most theme authors fix themes in a timely manner, so you only need to update your theme'
      - 'Go to WooCommerce > Status > System Status.'
  - url: https://woocommerce.com/document/finding-php-error-logs/
    quotes:
      - 'open WooCommerce > Status > Logs and look for the fatal-errors source'
  - url: https://woocommerce.com/document/how-to-test-for-conflicts/
    quotes:
      - 'Temporarily deactivate all plugins except for WooCommerce'
order: 1
---

## Visitors see "Coming soon"

A store that has just finished onboarding is hidden until you make it live. Go to **WooCommerce → Settings → Site visibility** and choose **Live**.[^1]

This is easy to miss, because administrators and shop managers always see the real store.[^2] Check in a private window. If the old page is still there, clear the server cache.[^1]

## Orders stay in one status

Open the order and read its notes first. If there are no notes about the payment, the gateway probably never reached WooCommerce.[^3]

| Status | Usual meaning | What to do |
|---|---|---|
| Pending payment | No payment confirmed | Check the gateway's webhook. Stripe needs it set up by hand [^3] |
| On hold | Waiting for you to confirm the money, as with a bank transfer [^4] | Check your bank, then change the status |
| On hold, card payment | The gateway may only be authorizing | Set it to authorize and capture [^3] |
| Processing | Paid and ready to ship. This is normal | Mark it Completed after you ship it [^3] |
| Cancelled, never paid | The hold stock time ran out [^4] | Normal for abandoned payments. The default is 60 minutes [^5] |

A paid order skips Processing only when every product is both virtual and downloadable.[^4]

## No payment methods at checkout

A gateway that does not support the Checkout block may not appear in it.[^6] Update the gateway first. If it still does not appear, edit the Checkout page, select the block, and use the **Transform** button to choose **Classic Shortcode**. Do the same on the Cart page.[^6]

## The cart empties, or shows someone else's details

The usual cause is that Cart, Checkout or My Account is served from a cache. Exclude all three in the caching plugin, at the host and at the CDN, because they show details that belong to one customer.[^7] Treat another customer's details on screen as a data leak: turn the page cache off first, then find the rule.

## The layout breaks after an update

The theme may hold old copies of WooCommerce's templates. WooCommerce updates its own files but not a theme's copies.[^8]

1. Go to **WooCommerce → Status → System Status**[^9] and find the templates section.
2. If templates are listed as out of date, update the theme.[^9]
3. If you made the copies yourself, start again from the new version and redo your change.

## A white page or a critical error

Open **WooCommerce → Status → Logs** and look for the `fatal-errors` source.[^10] The entry usually names a file, and the folder tells you which plugin or theme it belongs to.

If the log does not settle it, test for a conflict: deactivate every plugin except WooCommerce,[^11] then turn them back on one at a time. Do this on a staging copy, because it also turns off payments and shipping.

For missing purchases in analytics, see [events not firing](doc:woocommerce/troubleshoot/events-not-firing).
