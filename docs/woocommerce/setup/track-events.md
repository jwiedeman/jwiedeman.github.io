---
title: "Track store events"
summary: "Which WooCommerce PHP hooks and browser events mark a cart change, a checkout and a sale, and when each one fails to run."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-checkout.php
    quotes:
      - 'Fires after the checkout creates the order, but before payment is processed.'
      - 'do_action( ''woocommerce_checkout_order_processed'', $order_id, $posted_data, $order );'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/StoreApi/Routes/V1/Checkout.php
    quotes:
      - 'The action runs before payment is processed'
      - 'We''re using a new action'
      - 'do_action( ''woocommerce_store_api_checkout_order_processed'', $order );'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-order.php
    quotes:
      - 'Fires after the payment of an order is completed and the order is saved.'
      - 'do_action( ''woocommerce_order_status_'' . $status_transition[''to''], $this->get_id(), $this, $status_transition );'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/templates/checkout/thankyou.php
    quotes:
      - '<?php do_action( ''woocommerce_thankyou'', $order->get_id() ); ?>'
      - 'if ( $order->has_status( ''failed'' ) ) : ?>'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/gateways/bacs/class-wc-gateway-bacs.php
    quotes:
      - '$order->update_status( $process_payment_status, __( ''Awaiting BACS payment.'', ''woocommerce'' ) );'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/gateways/cod/class-wc-gateway-cod.php
    quotes:
      - '$order->has_downloadable_item() ? OrderStatus::ON_HOLD : OrderStatus::PROCESSING'
      - 'Payment to be made upon delivery.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/OrderConfirmation/AdditionalInformation.php
    quotes:
      - 'if ( ! $permission ) { return $content; }'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Blocks/BlockTypes/OrderConfirmation/AbstractOrderConfirmationBlock.php
    quotes:
      - 'Guest orders are displayed only within the grace period or after verification.'
      - '''woocommerce_order_email_verification_grace_period'', 10 * MINUTE_IN_SECONDS'
      - 'return $this->is_current_customer_order( $order ) ? ''full'' : false;'
  - url: https://developer.woocommerce.com/docs/features/high-performance-order-storage/
    quotes:
      - 'uses the WooCommerce CRUD design to store order data in custom tables'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/templates/content-single-product.php
    quotes:
      - 'do_action( ''woocommerce_after_single_product'' )'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-cart.php
    quotes:
      - 'do_action( ''woocommerce_add_to_cart'', $cart_item_key, $product_id, $quantity, $variation_id, $variation, $cart_item_data );'
  - url: https://developer.woocommerce.com/docs/block-development/extensible-blocks/cart-and-checkout-blocks/dom-events/
    quotes:
      - 'In WooCommerce Blocks, we moved away from using jQuery'
      - '{ preserveCartData: true }. This is an aggregate cycle signal, not an acknowledgement for a particular caller.'
      - 'it does not always confirm that a particular add succeeded and is not guaranteed to fire only once for an underlying action'
      - 'This event is the equivalent to the jQuery event removed_from_cart triggered by WooCommerce core.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/legacy/js/frontend/add-to-cart.js
    quotes:
      - 'trigger( ''added_to_cart'', [ response.fragments, response.cart_hash, $thisbutton ] )'
      - 'trigger( ''removed_from_cart'', [ response.fragments, response.cart_hash, $thisbutton ] )'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/legacy/js/frontend/cart.js
    quotes:
      - 'trigger( ''updated_cart_totals'' )'
      - 'trigger( ''item_removed_from_classic_cart'')'
  - url: https://developer.woocommerce.com/docs/block-development/extensible-blocks/product-collection-block/dom-events/
    quotes:
      - 'This event is triggered when some blocks are clicked in order to view product'
      - 'wc-blocks_product_list_rendered'
  - url: https://woocommerce.com/document/subscriptions/renewal-process/
    quotes:
      - 'Subscriptions charges recurring payments without needing customer or store manager involvement'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/shortcodes/class-wc-shortcode-checkout.php
    quotes:
      - 'For non-guest orders, require the user to be logged in before showing this page.'
      - 'For guest orders, request they verify their email address'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/blocks/assets/js/base/stores/woocommerce/cart/actions.ts
    quotes:
      - 'triggerAddedToCartEvent( { preserveCartData: true } );'
      - 'successes trigger the legacy added-to-cart event'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/blocks/assets/js/base/components/cart-checkout/cart-line-items-table/cart-line-item-row.tsx
    quotes:
      - 'dispatchStoreEvent( ''cart-remove-item'', { product: lineItem, quantity, }'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/client/blocks/assets/js/base/context/hooks/use-store-events.ts
    quotes:
      - '`experimental__woocommerce_blocks-${ eventName }`'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/templates/single-product/add-to-cart/simple.php
    quotes:
      - '<button type="submit" name="add-to-cart"'
      - 'method="post"'
order: 5
---

Use these when a plugin does not send what you need. For the plugins, see [Google Analytics](doc:woocommerce/with/google-analytics), [Tag Manager](doc:woocommerce/with/google-tag-manager) and [Meta Ads](doc:woocommerce/with/meta-ads). Everything here was read from WooCommerce 11.4.1. We have not run the samples on a live store.

## Which hook means a sale

| Hook | Runs when | Watch for |
|---|---|---|
| `woocommerce_checkout_order_processed` | A shortcode checkout creates the order [^1] | Runs before payment. The Checkout block does not use it |
| `woocommerce_store_api_checkout_order_processed` | The Checkout block creates the order [^2] | Runs before payment. Receives the order object, not its ID |
| `woocommerce_payment_complete` | The payment is complete and the order saved [^3] | No page to print a tag on. Not run for a bank transfer |
| `woocommerce_thankyou` | The confirmation page is shown [^4] | See below |

To count paid orders on the server, use `woocommerce_payment_complete`. A bank transfer only changes the order's status and waits,[^5] so to include it, also use `woocommerce_order_status_processing`, which runs when you move the order to Processing.[^3] If you move such orders straight to Completed, use `woocommerce_order_status_completed` as well. Cash on delivery orders go to Processing at checkout, or to On hold if they contain a downloadable item,[^6] so either way before you have the money. A card order can trigger both hooks, so mark each order as sent, as in the sample below.

For a browser tag, `woocommerce_thankyou` is the usual choice, with four faults:

- It never runs if the customer does not come back from an outside payment page.
- It runs on every reload.
- **It runs for failed orders too.** The classic template shows a "declined" message and still calls the hook.[^4]
- It runs only for a visitor who may see the order, on block-based[^7][^8] and classic[^17] confirmation pages. An account holder must be logged in. A guest without a matching session must confirm their email once the order is more than 10 minutes old.[^8]

## Send each order once

Skip failed orders, and mark the order the first time:

```php
add_action( 'woocommerce_thankyou', function ( $order_id ) {
    $order = wc_get_order( $order_id );
    if ( ! $order || $order->has_status( 'failed' ) || $order->get_meta( '_example_tracked' ) ) {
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

Use order methods as shown, not `get_post_meta()` or SQL against `wp_postmeta`, because [newer stores keep orders in their own tables](doc:woocommerce#find-out-which-store-you-have).[^9]

## Product and cart hooks

`woocommerce_after_single_product` runs after a product page's content in the classic template.[^10] `woocommerce_add_to_cart` runs whenever an item goes into the cart,[^11] but during an AJAX request there is no page, so anything it prints is lost.

## Browser events

Classic scripts trigger jQuery events on `document.body`. Blocks do not use jQuery[^12] and send native events instead.

| Action | Classic (jQuery) | Blocks (native) |
|---|---|---|
| Added from a product list | `added_to_cart` [^13] | `wc-blocks_added_to_cart` [^12] |
| Removed in the mini-cart | `removed_from_cart` [^13] | None that names the product |
| Removed on the cart page | `item_removed_from_classic_cart` [^14] | A WordPress action, see below |
| Cart page totals redrawn | `updated_cart_totals` [^14] | – |
| Product Collection block shown or changed | – | `wc-blocks_product_list_rendered` [^15] |
| Product opened from a block | – | `wc-blocks_viewed_product` [^15] |

```js
jQuery(document.body).on('added_to_cart', function (event, fragments, cartHash, $button) {
  if (!$button) return; // some themes trigger the event without a button
  console.log('Added product', $button.data('product_id'), 'quantity', $button.data('quantity') || 1);
});
```

Do not swap in `wc-blocks_added_to_cart` and count it. WooCommerce warns that it does not always confirm a successful add and can fire more than once for the same one.[^12] It also carries no product details.[^12] Treat it as a sign to read the cart again.

Do not rely on `wc-blocks_removed_from_cart` either. It relays the jQuery event,[^12] and a removal made in a block does not trigger it: the blocks' cart store sends its event for additions only.[^18] The Cart block runs the action `experimental__woocommerce_blocks-cart-remove-item` instead, with the product and quantity.[^19][^20] Listen with `wp.hooks.addAction()`. The name marks it as experimental, so check it after updates.

A classic product page adds to the cart with a form post and a page load, so `added_to_cart` does not run there.[^21]

## Subscriptions

With WooCommerce Subscriptions, automatic renewals are charged without the customer present,[^16] so no browser tag can see them. Send them from the server and report them separately from first purchases.
