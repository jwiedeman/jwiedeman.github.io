---
title: Google Analytics on Voog
summary: Voog's GA4 integration records page views only; store purchases need a script in the header field.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.voog.com/support/integrations/adding-google-analytics-to-your-website
  - https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
  - https://www.voog.com/developers/scripting/ecommerce/shopping-cart
---

In edit mode, open **Integrations** in the bottom toolbar, choose **Google Analytics** and enter the Measurement ID. Voog adds the tag to all public pages. Remove any GA4 code from **[[fact:voog#code_path]]** first, or each visit is counted twice.

## Add purchases

The integration does not report the online store. Paste this in the **Header code** field. It uses Voog's checkout event and the tag that the integration already loaded:

```html
<script>
document.addEventListener('voog:checkout:show', function (event) {
  var order = event.detail.order;
  var paid = ['success', 'pending', 'invoice'].indexOf(event.detail.result) !== -1;
  if (!paid || !order || typeof gtag !== 'function') return;

  var key = 'ga4_order_' + order.code;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  gtag('event', 'purchase', {
    transaction_id: order.code,
    value: Number(order.total_amount),
    currency: order.currency,
    tax: Number(order.items_tax_amount) + Number(order.shipping_tax_amount),
    shipping: Number(order.shipping_subtotal_amount),
    items: order.items.map(function (item) {
      return {
        item_id: String(item.product.id),
        item_name: item.product.name,
        quantity: item.quantity,
        price: Number(item.amount)
      };
    })
  });
});
</script>
```

Two choices to review:

- Voog's own example counts `pending` and `invoice` as paid. Some of those orders are never paid. Remove them from the list to count confirmed payments only, and accept missing slower bank payments.
- `total_amount` is the whole order, with tax and shipping.

The `sessionStorage` check is ours. It stops a reload of the confirmation page from sending the order again.

For earlier steps, listen for `voog:shoppingcart:addproduct` and `voog:shoppingcart:checkout`.
