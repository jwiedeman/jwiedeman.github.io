---
title: "Slow loading (LCP)"
summary: "WooCommerce hides the classic product gallery until its script runs, lazy-loads block product images and can redirect visitors to work out their location."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/templates/single-product/product-image.php
    quotes:
      - 'style="opacity: 0; transition: opacity .25s ease-in-out;"'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/legacy/js/frontend/single-product.js
    quotes:
      - 'start: function( slider ) { $target.css( ''opacity'', 1 );'
  - url: https://web.dev/articles/lcp?hl=en
    quotes:
      - 'Elements with an opacity of 0, that are invisible to the user'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/ProductGalleryLargeImage.php
    quotes:
      - '$p->set_attribute( ''fetchpriority'', ''high'' );'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/ProductImage.php
    quotes:
      - '$loading_attr = apply_filters( ''woocommerce_product_image_loading_attr'', ''lazy'','
      - '@since 10.6.0'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/settings/class-wc-settings-general.php
    quotes:
      - 'Default customer location'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-cache-helper.php
    quotes:
      - 'When using geolocation via ajax, to bust cache, redirect if the location hash does not equal the querystring.'
      - '! is_checkout() && ! is_cart() && ! is_account_page()'
  - url: https://developer.woocommerce.com/2023/06/16/best-practices-for-the-use-of-the-cart-fragments-api/
    quotes:
      - 'Beginning with WooCommerce 7.8'
      - 'Going forward the script will now only be enqueued if the Cart Widget is rendered in a view.'
      - 'when third party scripts register cart-fragments as a dependency, or when explicitly enqueued in code'
      - 'does not use the cart fragments API.'
      - 'is a script that uses the WordPress admin-ajax API to update the cart without refreshing the page'
  - url: https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/
    quotes:
      - 'make sure you exclude the following pages from the cache'
      - 'These pages need to stay dynamic since they display information specific to the current customer and their cart.'
  - url: https://developer.woocommerce.com/docs/features/high-performance-order-storage/
    quotes:
      - 'WooCommerce - Settings - Advanced - Custom data stores'
      - 'If you are using a plugin that is not compatible with High-Performance Order Storage, then the HPOS option will be disabled'
order: 3
---

Hosting, image size and page caching matter most, and [LCP](doc:concepts/web-performance/lcp) covers them. This page covers what WooCommerce 11.4.1 adds. Test a product page, a category page and the home page separately, because the causes differ.

## Product pages: the hidden gallery

The classic gallery is sent with `opacity: 0`.[^1] WooCommerce's script makes it visible, and if the gallery is a slider, only once the slider has started.[^2] Browsers do not count an invisible element for LCP,[^3] so the main image cannot score until that script has run, even if the file arrived long before.

This has a trap. Optimizer settings that delay all JavaScript until the visitor interacts, such as WP Rocket's,[^4] keep the gallery hidden for that whole time. Exclude jQuery and WooCommerce's `single-product` and FlexSlider scripts from the delay.

The newer Product Gallery block does better: it asks the browser to load the first image at high priority.[^5] If your theme is a block theme, try it on a staging copy.

## Category pages: lazy first row

The Product Image block lazy-loads every image by default,[^6] including the row the visitor sees first. Since version 10.6.0 a filter can change that.[^6] This sample loads the first four normally:

```php
add_filter( 'woocommerce_product_image_loading_attr', function ( $loading ) {
    static $count = 0;
    $count++;
    return $count <= 4 ? 'eager' : $loading;
} );
```

We have not run it on a live store. Set the number to match your first row.

## Most pages: location redirect

If **Default customer location** at **WooCommerce → Settings → General**[^7] is set to geolocate with page caching support, WooCommerce redirects any page view whose URL lacks the right location code, except on Cart, Checkout and My Account.[^8] The visitor waits for an extra round trip, and you see `?v=` in the address bar. Use the shop's own country unless prices or taxes must change by location before checkout.

## Pages with a cart widget: cart fragments

`wc-cart-fragments` refreshes the header cart with an AJAX request to the server.[^9] Since version 7.8, in 2023, WooCommerce loads it only where the classic Cart widget is shown, but a theme or plugin can still load it elsewhere.[^9] A theme with that widget in its header brings it back to nearly every page. The Mini-Cart block does not use it.[^9]

## Slow server response

- Cart, Checkout and My Account cannot be page cached,[^10] so they show the server's real speed. If only they are slow, look at hosting and plugins, not at images.
- On an older store with many orders, check **WooCommerce → Settings → Advanced → Custom data stores**[^11] and consider moving orders to their own tables. WooCommerce disables the option while an incompatible plugin is active.[^11] Test on a staging copy first.
