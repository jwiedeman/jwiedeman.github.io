---
title: Google Tag Manager on Voog
summary: The integration loads the container, but Voog's sample purchase code uses the old Universal Analytics format that GA4 tags cannot read.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.voog.com/support/integrations/add-google-tag-manager-to-your-website
  - https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
---

In edit mode, open **Integrations** in the bottom toolbar, choose **Google Tag Manager** and enter the container ID. The container runs only for logged-out visitors, so use Tag Manager's preview in a private window.

Nothing from the online store reaches the data layer by itself. Voog publishes a script for purchases, but it pushes `transactionId`, `transactionTotal` and `transactionProducts`. Those are Universal Analytics names, and GA4 tags ignore them. Paste this in the **Header code** field under **[[fact:voog#code_path]]** instead:

```html
<script>
document.addEventListener('voog:checkout:show', function (event) {
  var order = event.detail.order;
  var paid = ['success', 'pending', 'invoice'].indexOf(event.detail.result) !== -1;
  if (!paid || !order) return;

  window.dataLayer = window.dataLayer || [];
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'purchase',
    ecommerce: {
      transaction_id: order.code,
      value: Number(order.total_amount),
      currency: order.currency,
      items: order.items.map(function (item) {
        return {
          item_id: String(item.product.id),
          item_name: item.product.name,
          quantity: item.quantity,
          price: Number(item.amount)
        };
      })
    }
  });
});
</script>
```

Then add a Custom Event trigger named `purchase` and a GA4 event tag that reads ecommerce data from the data layer. Reloading the confirmation page pushes the order again. GA4 drops repeats with the same transaction ID, but other tags may not.

If GA4 or the Meta Pixel runs inside the container, leave their own entries in **Integrations** empty.
