---
title: "Layout shift (CLS)"
summary: "On WooCommerce, movement usually comes from preselected variations and carts filled in after the page loads."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-template-functions.php
    quotes:
      - 'apply_filters( ''woocommerce_ajax_variation_threshold'', 30, $product )'
      - 'echo ''<div class="woocommerce-variation single_variation" role="alert" aria-relevant="additions"></div>'';'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/legacy/js/frontend/add-to-cart-variation.js
    quotes:
      - '.slideDown( 200 )'
      - 'variation, purchasable ] ); } }, 300 );'
      - 'form.$singleVariation.slideUp( 200 )'
      - '$form.trigger( ''check_variations'' );'
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - 'Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/widgets/class-wc-widget-cart.php
    quotes:
      - 'Insert cart widget placeholder - code in woocommerce.js will update this on page load.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-template-hooks.php
    quotes:
      - 'add_action( ''woocommerce_single_variation'', ''woocommerce_single_variation'', 10 );'
      - 'add_action( ''woocommerce_single_variation'', ''woocommerce_single_variation_add_to_cart_button'', 20 );'
order: 4
---

[CLS](doc:concepts/web-performance/cls) explains the score and general causes such as fonts, banners and images without dimensions. These are the ones WooCommerce 11.4.1 adds.

## Preselected variations

On a classic variable product page, the space for the chosen variation's price and stock starts as an empty box.[^1] The script fills it and slides it open, which pushes the quantity field and button down.[^2]

When a shopper picks an option, the movement only just escapes the score. The script waits 300 milliseconds and then slides for 200,[^2] and shifts within 500 milliseconds of input are excluded.[^3] When the product has **default options set**, the script opens the box by itself soon after the page loads.[^2] Nobody touched anything, so the shift counts.

Reserve the space. A minimum height on the box itself does not hold, because the script hides the box whenever no variation is chosen.[^2] WooCommerce prints the box at priority 10 and the button at 20 of one hook,[^5] so a small plugin can put a wrapper around the box alone:

```php
add_action( 'woocommerce_single_variation', function () {
    echo '<div style="min-height:4em">';
}, 9 );
add_action( 'woocommerce_single_variation', function () {
    echo '</div>';
}, 11 );
```

We have not run this on a live store. Measure your own box and use its height. The other way out is to remove the default options.

## Products with many variations

Above 30 variations, WooCommerce stops putting them all in the page and asks the server for the chosen one.[^1] The wait for that answer comes on top of the 500 milliseconds the script already uses, so even a shopper's own choice can cause a counted shift. Reserving the space fixes this too.

A developer can raise the limit with the `woocommerce_ajax_variation_threshold` filter.[^1] That makes the page itself heavier, so prefer the wrapper.

## Cart widget

The classic Cart widget is sent empty and filled by a script after the page loads.[^4] In a drop-down it moves nothing. In a sidebar it pushes down everything below it. Move it to the bottom of the sidebar, or replace it with a link to the cart. A cart total in the header needs a fixed width for the same reason.

## Find the cause

1. In Chrome, open DevTools and record a page load in the **Performance** panel.
2. Select a layout shift and note which element moved.
3. Repeat on a simple product and on a variable product with default options. If only the second one shifts, the variation box is the cause.

Test logged out and with an item in the cart, since that is when the cart parts have something to show.
