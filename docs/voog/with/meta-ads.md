---
title: Meta Ads on Voog
summary: Voog's Meta Pixel integration tracks page views only; cart and purchase events need a script, and there is no server-side option.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.voog.com/support/integrations/adding-facebook-pixel-to-your-website
  - https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
---

In edit mode, open **Integrations** in the bottom toolbar, choose **Meta Pixel** and enter the Pixel ID. Voog adds the base code to the site header. Do not paste the base code anywhere else.

That records page views. For the online store, add the events to the **Header code** field under **[[fact:voog#code_path]]**:

```html
<script>
function metaTrack(name, data) {
  if (typeof fbq === 'function') fbq('track', name, data || {});
}
document.addEventListener('voog:shoppingcart:addproduct', function () {
  metaTrack('AddToCart');
});
document.addEventListener('voog:shoppingcart:checkout', function () {
  metaTrack('InitiateCheckout');
});
document.addEventListener('voog:checkout:show', function (event) {
  var order = event.detail.order;
  var paid = ['success', 'pending', 'invoice'].indexOf(event.detail.result) !== -1;
  if (paid && order) {
    metaTrack('Purchase', { currency: order.currency, value: Number(order.total_amount) });
  }
});
</script>
```

## Limits

- Voog documents no Conversions API connection. Browsers that block the Pixel are not counted. Sending server events means building your own service on Voog's webhooks.
- The events above carry no product IDs, so they cannot drive dynamic product ads. Add `content_ids` from `order.items` if your Meta catalog uses Voog's product IDs.
- `pending` and `invoice` orders count as purchases here, as in Voog's own example. Remove them to report paid orders only.

Test while logged out. Voog does not print the header code for a logged-in editor.
