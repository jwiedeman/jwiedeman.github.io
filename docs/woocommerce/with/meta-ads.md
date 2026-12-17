---
title: Meta Ads on WooCommerce
summary: The official Meta plugin sends each event from the browser and the server with a shared ID, so any second pixel on the site is counted twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://woocommerce.com/document/facebook-for-woocommerce/
  - https://wordpress.org/plugins/facebook-for-woocommerce/
  - https://github.com/woocommerce/facebook-for-woocommerce/blob/main/facebook-commerce-events-tracker.php
  - https://github.com/woocommerce/facebook-for-woocommerce/blob/main/facebook-commerce-pixel-event.php
  - https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
---

**Meta for WooCommerce** (formerly Facebook for WooCommerce) installs the pixel, the Conversions API and the product catalog together. Connect it at **Marketing → Facebook**. There is no code to paste.

## Events

`PageView`, `ViewContent`, `ViewCategory`, `Search`, `AddToCart`, `InitiateCheckout` and `Purchase`, plus `Subscribe` for subscriptions and `Lead` from Contact Form 7 and WPForms. The plugin has separate hooks for block-based add to cart and checkout, so stores using blocks are covered.

## How it differs from a pasted pixel

- **Two copies of each event, one ID.** Meta merges the browser and server copies when the event name and event ID match. A pixel in the theme, in Tag Manager or in another plugin has different IDs, so Meta counts it as extra sales. Remove it.
- **Purchases do not depend on the thank-you page.** The plugin hooks order creation as well as the confirmation page. Meta can therefore show purchases that browser-only tools such as GA4 missed.
- **Old cached pages lose the match.** If a page is more than 30 minutes old when served, the plugin sends the browser event without its ID, so that visitors do not share one. Exclude store pages from long page caching if match rates look poor.
- **Staff are ignored.** Admin users do not produce events. Test while logged out.

## Turning the pixel off

To keep catalog sync but track another way, add this to a small plugin:

```php
add_filter( 'facebook_for_woocommerce_integration_pixel_enabled', '__return_false' );
```

The filter stops the plugin's server events as well, not just the browser pixel.
