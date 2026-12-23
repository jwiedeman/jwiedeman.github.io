---
title: "Add scripts and tags"
summary: "WooCommerce has no script field of its own. Load tags with WordPress hooks from a small plugin, and target store pages with WooCommerce's conditionals."
status: proven
checked: 2026-12-22
sources:
  - url: https://wordpress.org/documentation/article/roles-and-capabilities/
    quotes:
      - 'somebody who has access to all the administration features within a single site'
      - 'install_plugins'
  - url: https://developer.wordpress.org/reference/functions/wp_enqueue_script/
    quotes:
      - 'As of WordPress 6.3, the new $args parameter'
      - 'If provided, may be either ''defer'' or ''async''.'
  - url: https://github.com/WordPress/WordPress/blob/7.2/wp-includes/template-canvas.php
    quotes:
      - '<?php wp_head(); ?>'
      - '<?php wp_body_open(); ?>'
      - '<?php wp_footer(); ?>'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-conditional-functions.php
    quotes:
      - 'Is_checkout - Returns true when viewing the checkout page'
      - '$page_id && is_page( $page_id ) && isset( $wp->query_vars[''order-received''] )'
      - 'function is_product_category('
      - 'function is_shop('
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/templates/checkout/form-checkout.php
    quotes:
      - 'do_action( ''woocommerce_before_checkout_form'', $checkout );'
  - url: https://woocommerce.com/document/cart-checkout-blocks-status/
    quotes:
      - 'usually require integration work to support the Cart and Checkout Blocks'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/StoreApi/Routes/V1/Checkout.php
    quotes:
      - 'do_action( ''woocommerce_store_api_checkout_order_processed'', $order );'
      - 'This is similar to existing core hook woocommerce_checkout_order_processed.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/OrderConfirmation/AdditionalInformation.php
    quotes:
      - '$this->get_hook_content( ''woocommerce_thankyou'', [ $order->get_id() ] )'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction'
order: 1
---

WooCommerce is a WordPress plugin, so scripts are added the WordPress way. Put the code in a small plugin, not the theme: it then survives a theme change or update. You need an administrator account,[^1] and file access or a plugin that stores code snippets.

## Every page

Save this as `wp-content/plugins/store-tags/store-tags.php` and activate it under **Plugins**.

```php
<?php
/**
 * Plugin Name: Store tags
 */

add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_script(
        'example-tag',
        'https://example.com/tag.js',
        array(),
        null,
        array( 'strategy' => 'async', 'in_footer' => false )
    );
} );
```

We have not run this sample on a live store. The `strategy` option needs WordPress 6.3 or later.[^2] For inline code, use the `wp_head`, `wp_body_open` or `wp_footer` actions. These work in block themes too, which have no `header.php` to edit, because WordPress prints the page shell and calls all three.[^3]

## Store pages only

Wrap the call in a WooCommerce conditional:[^4]

| Page | Condition |
|---|---|
| Product | `is_product()` |
| Shop or category | `is_shop()`, `is_product_category()` |
| Cart | `is_cart()` |
| Checkout, before payment | `is_checkout() && ! is_order_received_page()` |
| Order confirmation | `is_order_received_page()` |

The confirmation is an address on the checkout page, not a page of its own, so `is_checkout()` is also true there.[^4] Without the second test, checkout tags run again after the sale.

## Checkout

You own the checkout, so any script can run there. Hooks depend on which checkout the store uses:

- **Shortcode checkout** runs the classic PHP template hooks, such as `woocommerce_before_checkout_form`.[^5]
- **Checkout block.** Extensions that add output through those hooks usually need extra work to support it.[^6] A script attached to one can simply be missing, with no error. Use `wp_enqueue_scripts` with `is_checkout()` instead. On the server, the order hook is `woocommerce_store_api_checkout_order_processed`, not `woocommerce_checkout_order_processed`.[^7]

On a block-based confirmation page, `woocommerce_thankyou` is run by the **Additional Information** block.[^8] Deleting that block from the template also removes every purchase tag attached to the hook. [Track store events](doc:woocommerce/setup/track-events#which-hook-means-a-sale) covers the other ways that hook misses an order.

## Caching

- Keep Cart, Checkout and My Account [out of the page cache](doc:woocommerce/troubleshoot/common-problems#the-cart-empties-or-shows-someone-elses-details).
- Never print customer or cart details into other pages, because a cached copy is served to everyone.
- Optimizer plugins can hold a tag back. WP Rocket's delay option waits for the visitor to move, touch or scroll.[^9] Exclude the tag if it must run at load.

## Check it is live

Clear the caches, then test in a private window while logged out, because [some tracking plugins skip staff](doc:woocommerce/troubleshoot/events-not-firing#are-you-testing-as-staff). View source for the script's address, then place a test order to check the confirmation page.
