---
title: "Meta Ads on WooCommerce"
summary: "The official Meta plugin sends each event from the browser and the server with a shared ID, and reports a purchase when the order is created, before payment."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/facebook/facebook-for-woocommerce/blob/v3.7.10/readme.txt
    quotes:
      - 'the official Meta for WooCommerce plugin'
      - 'you can install the Facebook pixel, upload your online store catalog'
  - url: https://woocommerce.com/document/facebook-for-woocommerce/
    quotes:
      - 'navigate to Marketing > Facebook, click Get Started'
      - 'This product is no longer available on WooCommerce.com.'
  - url: https://github.com/facebook/facebook-for-woocommerce/blob/v3.7.10/facebook-commerce-events-tracker.php
    quotes:
      - 'add_action( ''woocommerce_new_order'', array( $this, ''inject_purchase_event'' ), 10, 2 );'
      - 'add_action( ''woocommerce_thankyou'', array( $this, ''inject_purchase_event'' ), 40 );'
      - '$valid_purchase_order_states = array( ''processing'', ''completed'', ''on-hold'', ''pending'' );'
      - 'Ensure a single event_id is shared across browser and server for deduplication.'
      - 'if ( ! \WC_Facebookcommerce_Utils::is_admin_user() && ! $this->is_pos_page_request() )'
      - 'add_action( ''wpforms_process_complete'', array( $this, ''track_wpforms_lead_event'' ), 20, 3 );'
      - 'add_action( ''woocommerce_blocks_checkout_enqueue_data'', array( $this, ''inject_initiate_checkout_event'' ) );'
      - '''facebook_for_woocommerce_integration_pixel_enabled'', true'
      - '''Purchase event fired for order '''
      - '$event_name = ''ViewCategory'';'
      - '$event_name = ''Subscribe'';'
      - 'AddToCart for WooCommerce Blocks (Store API)'
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - 'We determine if events are identical based on their ID and name.'
      - 'events are only deduplicated if they are received within 48 hours'
  - url: https://github.com/facebook/facebook-for-woocommerce/blob/v3.7.10/facebook-commerce-pixel-event.php
    quotes:
      - '$cache_threshold = 1800;'
      - 'across visitors, so fire without the eventID to avoid corrupting'
  - url: https://github.com/facebook/facebook-for-woocommerce/blob/v3.7.10/includes/fbutils.php
    quotes:
      - 'current_user_can( ''manage_woocommerce'' )'
  - url: https://wordpress.org/plugins/facebook-for-woocommerce/
    quotes:
      - 'This is the official Meta for WooCommerce plugin that connects your WooCommerce website to Facebook, Instagram and WhatsApp.'
---

**Meta for WooCommerce** installs the pixel, the Conversions API and the product catalog together.[^1] Connect it at **Marketing → Facebook**.[^2] There is no code to paste. Get it from WordPress.org:[^7] WooCommerce.com no longer offers it, and the guide there is no longer updated.[^2]

The behavior below was read from version 3.7.10.

## Events

`PageView`, `ViewContent`, `ViewCategory`, `Search`, `AddToCart`, `InitiateCheckout` and `Purchase`, plus `Subscribe` for subscriptions and `Lead` from Contact Form 7 and WPForms. The plugin has separate hooks for block-based add to cart and checkout, so a store with block-based pages gets both.[^3]

## Purchases are sent before payment

The server copy of `Purchase` goes out when the order is created, and an order still at Pending payment qualifies. The browser copy goes out on the confirmation page.[^3] This has two effects:

- Meta can show purchases that browser-only tools such as GA4 missed, because the customer never returned from the payment page.
- Meta can also show purchases that nobody paid for. If the customer abandons the payment page or the card is declined afterward, the event has already gone.

When Meta reports more sales than WooCommerce, compare its count with all orders, including Pending payment, Failed and Cancelled, before you look for a duplicate pixel.

## How it differs from a pasted pixel

- **Two copies of each event, one ID.** Meta merges the browser and server copies when the event name and event ID match and both arrive within 48 hours.[^4] A pixel in the theme, in Tag Manager or in another plugin has different IDs, so its events count as extra. Remove it.
- **Old cached pages lose the match.** If a page is more than 30 minutes old when served, the plugin sends the browser event without its ID, so that visitors do not share one.[^5] Exclude store pages from long page caching if match rates look poor.
- **Only staff purchases are ignored.** Anyone who can manage WooCommerce, [administrators and shop managers](doc:woocommerce/admin/roles), sends no `Purchase`.[^3][^6] That check is not applied to the other events, so staff browsing still reaches Meta. Test purchases while logged out.

## Check a purchase

The plugin writes "Purchase event fired for order" with the order number and the hook to the WooCommerce log.[^3] Open **WooCommerce → Status → Logs** and look for one server and one browser entry per order.

## Turning the pixel off

To track another way, add this to a small plugin:

```php
add_filter( 'facebook_for_woocommerce_integration_pixel_enabled', '__return_false' );
```

We have not run this on a live store. The filter stops the plugin's server events as well, not just the browser pixel.[^3]
