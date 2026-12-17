---
title: Track store events
summary: Which WooCommerce PHP hooks and browser events mark a cart change, a checkout and a sale, and when each one fails to run.
status: imported
order: 5
---

Use these when a plugin does not send what you need. For the plugins, see the pages on [Google Analytics](doc:woocommerce/with/google-analytics), [Tag Manager](doc:woocommerce/with/google-tag-manager) and [Meta Ads](doc:woocommerce/with/meta-ads).

## Server hooks

| Hook | Runs when | Watch for |
|---|---|---|
| `woocommerce_after_single_product` | A product page has rendered | Themes that replace the product template |
| `woocommerce_add_to_cart` | Any add to cart succeeds, with or without a page load | Output is lost on an AJAX request |
| `woocommerce_checkout_order_processed` | A shortcode checkout creates the order, before payment | Does not run for the Checkout block |
| `woocommerce_store_api_checkout_order_processed` | The Checkout block creates the order | Receives the order object, not its ID |
| `woocommerce_payment_complete` | The gateway confirms payment | Not used by offline methods such as bank transfer |
| `woocommerce_thankyou` | The confirmation page is shown | Runs on every reload, and never if the customer does not return |

For revenue, `woocommerce_payment_complete` is the more reliable signal. For browser tags, `woocommerce_thankyou` is the only one with a page to print on.

## Browser events

Classic templates trigger these jQuery events on `document.body`:

| Event | Meaning |
|---|---|
| `added_to_cart` | An AJAX add from a product list succeeded |
| `removed_from_cart` | An item was removed |
| `updated_cart_totals` | The cart page recalculated |

```js
jQuery(document.body).on('added_to_cart', function (event, fragments, cartHash, $button) {
  console.log('Added product', $button.data('product_id'), 'quantity', $button.data('quantity') || 1);
});
```

A product page usually adds to cart with a form post and a page load, so `added_to_cart` does not run there.

## Send each order once

The confirmation page can be reloaded or opened again from an email. Mark the order the first time:

```php
add_action( 'woocommerce_thankyou', function ( $order_id ) {
    $order = wc_get_order( $order_id );
    if ( ! $order || $order->get_meta( '_example_tracked' ) ) {
        return;
    }
    $data = array(
        'id'       => $order->get_order_number(),
        'total'    => (float) $order->get_total(),
        'currency' => $order->get_currency(),
    );
    echo '<script>window.exampleOrder = ' . wp_json_encode( $data, JSON_HEX_TAG ) . ';</script>';
    $order->update_meta_data( '_example_tracked', 1 );
    $order->save();
} );
```

Use the order methods shown here, not `get_post_meta()` or SQL against `wp_postmeta`. Stores on High-Performance Order Storage keep orders in separate tables.

## Subscriptions

Renewals create orders with no browser session. Server events for them have no visit to attach to, so report them separately from first purchases.
