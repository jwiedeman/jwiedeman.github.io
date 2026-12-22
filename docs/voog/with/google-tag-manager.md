---
title: Google Tag Manager on Voog
summary: The integration loads the container, but store orders need a script, and Voog's sample uses field names that GA4 ecommerce tags do not read.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/integrations/add-google-tag-manager-to-your-website
    quotes:
      - 'On your site, click Integrations in the bottom toolbar. Find Google Tag Manager in the integrations list and open it. Paste your container ID into the field and save changes.'
      - 'Log out of your website and open it as a visitor. To test, use the Tag Assistant extension'
  - url: https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
    quotes:
      - 'In order to also track purchase events in the shopping cart, you need to add the corresponding code to the header code area of your website.'
      - '"event": "voog-gacommerce-send"'
      - 'transactionData.transactionId = order.code;'
      - 'transactionData.transactionProducts = items;'
      - '"price": item.amount'
      - "return result === 'success' || result === 'pending' || result === 'invoice';"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm
    quotes:
      - 'ecommerce.items'
      - 'ecommerce.transaction_id'
      - 'dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.'
      - 'event: "purchase", ecommerce: { transaction_id: "T_12345",'
  - url: https://www.voog.com/developers/markup/ecommerce-objects/order-item
    quotes:
      - 'amount Returns the order row total, including tax.'
      - 'subtotal_amount Returns the order row total before tax and after applicable discounts.'
---

Click **Integrations** in the bottom toolbar, open **Google Tag Manager**, paste the container ID and save. Voog tells you to log out of the site before testing,[^1] so do that before you start Tag Manager's preview.

## Send purchases to the data layer

Orders do not reach Tag Manager until you add a script.[^2] Voog publishes one, but it does not suit GA4. It pushes an event called `voog-gacommerce-send` with flat fields such as `transactionId` and `transactionProducts`.[^2] Google's GA4 setup reads a `purchase` event with `ecommerce.transaction_id` and `ecommerce.items`.[^3] Voog's version also sends `item.amount` as the price,[^2] which is the total for the row with tax, not the price of one unit.[^4]

Paste this in the **Header code** field under **[[fact:voog#code_path]]** instead:

```html
<script>
document.addEventListener('voog:checkout:show', function (event) {
  var order = event.detail.order;
  var paid = ['success', 'pending', 'invoice'].indexOf(event.detail.result) !== -1;
  if (!paid || !order) return;

  var key = 'gtm_order_' + order.code;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');

  window.dataLayer = window.dataLayer || [];
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: 'purchase',
    ecommerce: {
      transaction_id: order.code,
      value: Number(order.items_subtotal_amount),
      currency: order.currency,
      tax: Number(order.items_tax_amount) + Number(order.shipping_tax_amount),
      shipping: Number(order.shipping_subtotal_amount),
      items: order.items.map(function (item) {
        return {
          item_id: String(item.product.id),
          item_name: item.product.name,
          quantity: item.quantity,
          price: Number(item.subtotal_amount) / item.quantity
        };
      })
    }
  });
});
</script>
```

It was not run against a live store, so place a test order. Then build the [GA4 ecommerce tag](doc:google-tag-manager/setup/ecommerce#build-the-tag) with a Custom Event trigger named `purchase`.

The `sessionStorage` check stops a reload of the confirmation page from pushing the order twice in the same tab. That matters most for tags that have no duplicate check of their own.

Unpaid invoices count as purchases here, as they do in Voog's sample.[^2] [Which orders count](doc:voog/with/google-analytics#which-orders-count) explains how to leave them out.

## One home for each tag

If GA4 or the Meta Pixel runs inside the container, leave their own entries in **Integrations** empty. Otherwise both copies run and every page view is counted twice.
