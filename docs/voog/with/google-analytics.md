---
title: Google Analytics on Voog
summary: Voog's GA4 integration does not report store orders. Purchases need a script, and Voog's own sample sends the wrong item price and order value.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/integrations/adding-google-analytics-to-your-website
    quotes:
      - 'Open Integrations from the bottom toolbar, choose Google Analytics and enter only your measurement ID (e.g. G-XXXXXXXXXX).'
      - 'Voog will automatically add the necessary code to all public pages.'
  - url: https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
    quotes:
      - 'The default Facebook Pixel and Google Analytics code, that you can add to your website, can only track page views.'
      - 'you need to add the corresponding code to the header code area of your website.'
      - '"price": item.amount'
      - '"value": order.total_amount'
      - "return result === 'success' || result === 'pending' || result === 'invoice';"
      - '"item_id": item.product.id, "item_name": item.product.name'
      - '"shipping": order.shipping_subtotal_amount'
  - url: https://www.voog.com/developers/markup/ecommerce-objects/order-item
    quotes:
      - 'amount Returns the order row total, including tax.'
      - 'subtotal_amount Returns the order row total before tax and after applicable discounts.'
  - url: https://www.voog.com/developers/markup/ecommerce-objects/order
    quotes:
      - 'total_amount Returns the total order amount, including items, shipping and tax.'
      - "items_subtotal_amount Returns the total subtotal for the order's items, after discounts and before tax."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events?hl=en
    quotes:
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - 'If a discount applies to the item, set price to the discounted unit price'
      - 'The transaction_id parameter helps you avoid getting duplicate events for a purchase.'
  - url: https://www.voog.com/developers/scripting/ecommerce/checkout-flow-v2
    quotes:
      - 'result — Only if view is return; the result returned from the payment gateway.'
      - 'invoice — The user chose the offline payment option and was not directed to an external payment gateway.'
      - 'Before checkout, it is a Cart, after checkout, an Order.'
  - url: https://www.voog.com/support/online-store/add-online-store
    quotes:
      - 'By default, invoice payment is enabled.'
  - url: https://www.voog.com/developers/scripting/ecommerce/shopping-cart
    quotes:
      - 'voog:shoppingcart:checkout Emitted when the checkout button is clicked.'
      - 'voog:shoppingcart:addproduct detail: product'
  - url: https://www.voog.com/developers/api/ecommerce/orders
    quotes:
      - '"items_subtotal_amount": "1658.42"'
      - '"quantity": 1, "amount": "1675.0", "subtotal_amount": "1658.42"'
---

Open **Integrations** in the bottom toolbar, choose **Google Analytics** and enter the Measurement ID. Voog adds the tag to all public pages.[^1] Remove any GA4 code from **[[fact:voog#code_path]]** first, or each page view is counted twice.

## Add purchases

The integration does not report the online store.[^2] Paste this in the **Header code** field. It waits for Voog's checkout event and uses the tag that the integration already loaded:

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
  });
});
</script>
```

It is built from Voog's sample and order reference, and was not run against a live store. Place a test order before relying on it.

## Why not Voog's own sample

Voog publishes a similar script with two faults:

- **Item price.** It sends `item.amount` as the price.[^2] That field is the total for the row, with tax.[^3] GA4 expects the discounted price of one unit,[^5] so three units at 10 are reported as three at 30 or more.
- **Order value.** It sends `total_amount`,[^2] which includes tax and shipping.[^4] Google says to leave both out of `value`.[^5]

The script above uses the amounts before tax, `subtotal_amount` and `items_subtotal_amount`.[^9] If your reports already hold numbers from Voog's version, expect a drop on the day you switch.

## Which orders count

Voog's sample treats `success`, `pending` and `invoice` as paid, and so does ours.[^2] `invoice` means the buyer chose to pay offline,[^6] and invoice payment is on by default in a new store.[^7] Some of those orders are never paid. Remove `pending` and `invoice` from the list to count confirmed payments only, and accept missing the slower ones.

GA4 uses `transaction_id` to avoid counting a purchase twice.[^5] The `sessionStorage` check is ours: it also stops a reload of the confirmation page from sending the order again in the same tab.

For earlier steps, listen for `voog:shoppingcart:addproduct` and `voog:shoppingcart:checkout`, which fires when the checkout button is clicked.[^8]
