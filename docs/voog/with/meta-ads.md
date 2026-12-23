---
title: Meta Ads on Voog
summary: Voog's Meta Pixel integration tracks page views only. Cart and purchase events need a script, and server events need your own service.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/integrations/adding-facebook-pixel-to-your-website
    quotes:
      - 'From the list, choose Meta Pixel. In the window that opens, enter your Pixel ID and save changes.'
      - "Voog will automatically add the required Pixel base code and your Pixel ID into your site’s header."
      - "You don’t need to paste it again in the header code field."
      - 'By default, the Pixel tracks only page views.'
      - 'In Voog, go to Settings > Site and paste the script into the Header code field.'
      - "Don’t use your Voog technical address (like example.voog.com) or the www. version (www.example.com)."
  - url: https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
    quotes:
      - "document.addEventListener('voog:shoppingcart:checkout', function () { track_fb('InitiateCheckout'); });"
      - "document.addEventListener('voog:shoppingcart:addproduct', function () { track_fb('AddToCart'); });"
      - 'var payload = { currency: event.detail.order.currency, value: event.detail.order.total_amount };'
      - "return result === 'success' || result === 'pending' || result === 'invoice';"
      - '"item_id": item.product.id'
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/advantage-catalog-ads
    quotes:
      - 'IDs must match the IDs found in your product catalog'
      - '| `AddToCart` | Either `content_ids` or `contents` |'
      - '| `Purchase` | Either `content_ids` or `contents` |'
      - '| `ViewContent` | Either `content_ids` or `contents` |'
  - url: https://www.voog.com/developers/api/resources/webhooks
    quotes:
      - 'If target is order: one of create, update, delete, paid, cancelled, shipped, payment_failed.'
  - url: https://www.voog.com/developers/scripting/ecommerce/shopping-cart
    quotes:
      - 'voog:shoppingcart:addproduct detail: product — the added product object'
  - url: https://www.voog.com/support/stats-and-maintenance/cookies-notification
    quotes:
      - 'As anything written in the header and external statistics code blocks are run only in logged out view'
---

Open **Integrations** in the bottom toolbar, choose **Meta Pixel** and enter the Pixel ID. Voog adds the base code to the site header, so do not paste it anywhere else.[^1]

When Meta asks for the site address, Voog says to give your own `https://` domain, not the `example.voog.com` address or the `www.` version.[^1]

## Add store events

The integration records page views only.[^1] For the online store, paste this in the **Header code** field under **[[fact:voog#code_path]]**:[^1]

```html
<script>
function metaTrack(name, data) {
  if (typeof fbq === 'function') fbq('track', name, data || {});
}
document.addEventListener('voog:shoppingcart:addproduct', function (event) {
  metaTrack('AddToCart', { content_type: 'product', content_ids: [String(event.detail.id)] });
});
document.addEventListener('voog:shoppingcart:checkout', function () {
  metaTrack('InitiateCheckout');
});
document.addEventListener('voog:checkout:show', function (event) {
  var order = event.detail.order;
  var paid = ['success', 'pending', 'invoice'].indexOf(event.detail.result) !== -1;
  if (!paid || !order) return;

  var key = 'meta_order_' + order.code;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  metaTrack('Purchase', {
    currency: order.currency,
    value: Number(order.total_amount),
    content_type: 'product',
    content_ids: order.items.map(function (item) { return String(item.product.id); })
  });
});
</script>
```

It extends Voog's sample,[^2] which sends no product IDs and no protection against reloads. We did not run it against a live store. Check `AddToCart` in Meta's Test Events first: Voog documents that the added product arrives in the event,[^5] but not its exact fields.

## Limits

- **Catalog ads.** Meta requires three events, `ViewContent`, `AddToCart` and `Purchase`, each with `content_ids` or `contents`, and the IDs must match your catalog.[^3] The script does not send `ViewContent`, so add it on product pages before you run these ads. The other two carry Voog's product IDs. If your catalog uses SKUs, change it.
- **Unpaid orders.** `pending` and `invoice` count as purchases here, as in Voog's own sample.[^2] Remove them to report confirmed payments only.
- **No server events.** We found no Conversions API connection in Voog's documentation, so visitors whose browser blocks the Pixel are missed. Voog can send a webhook when an order is paid,[^4] but turning that into a [server event](doc:meta-ads/setup/server-side) means running your own service.

Test while logged out. Voog does not run the header code for a logged-in editor.[^6]
