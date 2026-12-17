---
title: Add scripts and tags
summary: WooCommerce has no script field of its own; load tags with WordPress hooks from a small plugin and target store pages with WooCommerce's conditionals.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.wordpress.org/reference/functions/wp_enqueue_script/
  - https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/
  - https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/src/StoreApi/Routes/V1/Checkout.php
  - https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/src/Blocks/BlockTypes/OrderConfirmation/AdditionalInformation.php
order: 1
---

WooCommerce is a WordPress plugin, so scripts are added the WordPress way. Put the code in a small plugin, not the theme: it then survives a theme change or update. You need administrator access, and file access or a plugin that stores code snippets.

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

The `strategy` option needs WordPress 6.3 or later. For inline code, use the `wp_head`, `wp_body_open` or `wp_footer` actions. These work in block themes too, which have no `header.php` to edit.

## Store pages only

Wrap the call in a WooCommerce conditional:

| Page | Condition |
|---|---|
| Product | `is_product()` |
| Shop or category | `is_shop()`, `is_product_category()` |
| Cart | `is_cart()` |
| Checkout, before payment | `is_checkout() && ! is_order_received_page()` |
| Order confirmation | `is_order_received_page()` |

`is_checkout()` is also true on the confirmation page. Without the second test, checkout tags run again after the sale.

## Checkout

You own the checkout, so any script can run there. Hooks depend on which checkout the store uses:

- **Shortcode checkout** runs the classic PHP template hooks, such as `woocommerce_before_checkout_form`.
- **Checkout block** renders in the browser and does not use those templates. A script attached to a template hook disappears without an error. Use `wp_enqueue_scripts` with `is_checkout()` instead. On the server, the order hook is `woocommerce_store_api_checkout_order_processed`, not `woocommerce_checkout_order_processed`.

On a block-based confirmation page, `woocommerce_thankyou` is run by the **Additional Information** block. Deleting that block from the template also removes every purchase tag attached to the hook.

Payment methods that send the customer to another site may never bring them back. A script on the confirmation page misses those orders.

## Caching

- Cart, Checkout and My Account must not be page cached. Check this in every layer: plugin, host and CDN.
- Never print customer or cart details into other pages, because a cached copy is served to everyone.
- Optimizer plugins that delay or combine JavaScript can hold a tag until the first click or scroll. Exclude it if it must run at load.
- WordPress adds no Content-Security-Policy by default. If your host or a security plugin does, allow the tag's domains.

## Check it is live

Clear the caches, then test in a private window while logged out. Many tracking plugins skip administrators. View source for the script's address, then place a test order to check the confirmation page.
