---
title: "Events not firing"
summary: "Find out why a store event is missing: staff exclusions, the wrong kind of checkout, delayed scripts, or an order already marked as sent."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/includes/class-wc-google-analytics.php
    quotes:
      - 'return is_admin() || current_user_can( ''manage_options'' ) || empty( $this->settings[''ga_id''] )'
  - url: https://github.com/facebook/facebook-for-woocommerce/blob/v3.7.10/facebook-commerce-events-tracker.php
    quotes:
      - 'if ( ! \WC_Facebookcommerce_Utils::is_admin_user() && ! $this->is_pos_page_request() )'
      - '_meta_purchase_tracked_server'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/Container/AdminSchema.php
    quotes:
      - 'User roles to exclude'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Internal/ComingSoon/ComingSoonRequestHandler.php
    quotes:
      - 'Early exit if the user is logged in as administrator / shop manager.'
  - url: https://github.com/woocommerce/woocommerce-google-analytics-integration/blob/2.5.1/includes/class-wc-abstract-google-analytics-js.php
    quotes:
      - '$order->get_meta( ''_ga_tracked'' ) !== ''1'''
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Ecommerce/Helpers.php
    quotes:
      - 'public const ORDER_TRACKED_META = ''_ga_tracked'';'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/WooCommerce/AdminSchema.php
    quotes:
      - 'Only track orders younger than'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-conditional-functions.php
    quotes:
      - 'isset( $wp->query_vars[''order-received''] )'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/OrderConfirmation/AdditionalInformation.php
    quotes:
      - '$this->get_hook_content( ''woocommerce_thankyou'', [ $order->get_id() ] )'
      - 'if ( ! $permission ) { return $content; }'
  - url: https://woocommerce.com/document/cart-checkout-blocks-status/
    quotes:
      - 'usually require integration work to support the Cart and Checkout Blocks'
  - url: https://developer.woocommerce.com/docs/block-development/extensible-blocks/cart-and-checkout-blocks/dom-events/
    quotes:
      - 'In WooCommerce Blocks, we moved away from using jQuery'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Internal/Features/FeaturesController.php
    quotes:
      - 'Enable this feature to track and credit channels and campaigns that contribute to orders on your site'
      - '''enabled_by_default'' => true,'
order: 2
---

General causes such as ad blockers, consent and wrong IDs are covered in [events not firing](doc:concepts/tracking/events-not-firing). These are the ones particular to WooCommerce, in the order worth checking.

## Are you testing as staff?

Each tracking plugin treats logged-in staff differently:

| Plugin | Who is skipped |
|---|---|
| Google Analytics for WooCommerce | Administrators, for every event [^1] |
| Meta for WooCommerce | Administrators and shop managers, for `Purchase` only [^2] |
| GTM4WP | Nobody, until you choose roles in **User roles to exclude** [^3] |

Test in a private window. That also shows whether the store is still in [Coming soon mode](doc:woocommerce/troubleshoot/common-problems#visitors-see-coming-soon), which staff never see.[^4]

## Purchase is missing

1. **Use a new order.** Reloading an old confirmation page proves nothing. Google Analytics for WooCommerce and GTM4WP both mark a sent order with `_ga_tracked`,[^5][^6] and GTM4WP also ignores orders past an age limit.[^7]
2. **See whether you reach WooCommerce's own confirmation page.** Its address contains `order-received` by default.[^8] A gateway that shows its own receipt, or a funnel plugin with its own thank-you page, can bypass it.
3. **On a block theme, open the Order Confirmation template.** The purchase hook runs inside the **Additional Information** block, and only for a visitor allowed to see the order.[^9] If somebody deleted the block, put it back.
4. **Compare payment methods.** Match a week of orders against your analytics. If the missing ones share a gateway, that gateway is not returning customers.

[Which hook means a sale](doc:woocommerce/setup/track-events#which-hook-means-a-sale) lists the server hooks that do not need the confirmation page.

## Add to cart or checkout events are missing

This often follows a theme change or a move to the Cart and Checkout blocks. Code written for the classic pages may fail without an error:

- Checkout template hooks usually need extra work to support the blocks.[^10]
- Listeners for jQuery events such as `added_to_cart` may hear nothing, because blocks do not use jQuery.[^11] See the [event names for each](doc:woocommerce/setup/track-events#browser-events).

## Events arrive late or only sometimes

Optimizer plugins can hold scripts back. WP Rocket's delay option waits until the visitor moves, touches or scrolls,[^12] so a visitor who leaves at once is never counted. Exclude the tracking scripts, clear the cache and test again.

## Compare with WooCommerce itself

WooCommerce's order attribution, on by default, credits each order to a channel or campaign.[^13] Use the order list as the reference when an ad platform or GA4 shows fewer sales. Expect a gap: see [revenue discrepancies](doc:concepts/ecommerce-tracking/revenue-discrepancies).
