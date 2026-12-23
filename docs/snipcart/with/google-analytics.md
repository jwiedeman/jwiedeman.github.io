---
title: Google Analytics on Snipcart
summary: One checkbox sends a full set of GA4 events, but quantity changes count as add_to_cart, revenue includes tax and shipping, and nothing is sent unless window.gtag exists.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/dashboard/store-configuration
    quotes:
      - "Activate Google Analytics E-Commerce"
      - "Marking this checkbox will allow Snipcart to send data to Google Analytics E-Commerce Tracking."
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "Cart now supports GA4 for merchants having Google Analytics tracking enabled."
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - 'return"function"==typeof t.gtag'
      - 'console.warn("e-commerce tracking is enabled but no service found")'
      - '"ECommAnalytics"===t.name&&t.isEnabled'
      - "console.log(\"Sending event '\"+t+\"' to gtag\",e)"
      - 'Ho[Ne.ITEM_UPDATED]="onItemAddedOrUpdated"'
      - 'onItemAddedOrUpdated=function(t){this.sendItem(t,"add_to_cart")}'
      - 'this.sendItem(t,"remove_from_cart")'
      - 'var n={items:[this.createProductFromItem(t)]};this.send(e,n)'
      - 'price:t.unitPrice,quantity:t.quantity'
      - 'if("/cart"===t.to)'
      - 'this.send("view_cart"'
      - 'this.sendCheckoutOption("billing address",2,this.billingAddress);var r=this.createCartPayload();this.send("add_payment_info"'
      - 'this.sendCheckoutOption("shipping address",3,this.shippingAddress)'
      - 'checkout_option:t,value:JSON.stringify(n)}'
      - 'this.sendCartProgress("checkout_progress"):(this.checkoutStarted=!0,this.sendCartProgress("begin_checkout"))'
      - 'this.send("add_shipping_info"'
      - 'transaction_id:t.invoiceNumber,value:t.total'
      - 'this.isSideCart&&this.isLargeDisplay?this.sideCartIsOpened=!0:this.$router.openCart()'
      - 'this.isLargeDisplay=window.innerWidth>=1024'
      - 'var n="custom fields "+t.name;e.sendCheckoutOption(n,1,t)'
      - 'n=e.length>0?t.name+" "+e:t.name'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Don't include shipping or tax."
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "You will not and will not assist or permit any third party to pass information, hashed or otherwise, to Google that Google could use or recognize as personally identifiable information"
  - url: https://support.snipcart.com/t/google-analytics-integration-not-working-in-nextjs-app/1124
    quotes:
      - "Turns out the gtag function wasn’t defined in the window level"
      - "typing window.gtag or gtag in the console"
  - url: https://docs.snipcart.com/v3/testing/environment
    quotes:
      - "configurations or changes applied in one environment do not carry over to the other"
  - url: https://docs.snipcart.com/v3/webhooks/order-events
    quotes:
      - "Invoice number (falls back to the token)."
---

In the dashboard, open **[[fact:snipcart#checkout_path]]** and tick **Activate Google Analytics E-Commerce**.[^1] It has supported GA4 since version 3.4.0.[^2] Snipcart does not load Google Analytics. It uses the Google tag you have already put on the page.

Snipcart does not document which events it sends. What follows marked[^3] comes from the code of version 3.9.1, read on December 22, 2026. It can change with a release.

## What it sends

| Event | When it really fires[^3] |
|---|---|
| `add_to_cart` | An item is added, and again each time a line is updated |
| `remove_from_cart` | A line is removed |
| `view_cart` | The full-page cart opens. A side cart does not count on screens 1,024 pixels or wider. On smaller ones it opens as a full page and does |
| `add_payment_info` | The billing address changes. Not when a card is entered |
| `begin_checkout` | The first time an address changes, so after the shopper has filled in a form. In stores with custom order fields it can come earlier |
| `add_shipping_info` | A shipping method is chosen |
| `purchase` | The order is confirmed |

It also sends `set_checkout_option` and `checkout_progress`,[^3] left over from Universal Analytics. There is no `view_item`, because product pages are yours.

## Read the numbers with care

- **`add_to_cart` is too high.** Changing a quantity from 3 to 2 sends another `add_to_cart` for 2 items.[^3] Count users who added something, not events.
- **Revenue includes tax and shipping.** `value` on `purchase` is the order total.[^3] Google asks for it without them,[^4] so the figure is higher than in stores that follow the rule. Compare it with order totals, not net sales.
- **`begin_checkout` is late.** In most stores, people who open the checkout and leave before finishing the address are not counted.
- **Variants split products.** Custom field values are added to the item name.[^3] A gift message typed by the shopper ends up there too. Report by item ID.

`transaction_id` is the invoice number,[^3] which you can also find in the dashboard and in the [webhook](doc:snipcart/setup/add-scripts#recording-orders-reliably).[^8]

## It sends the shopper's address

With each `set_checkout_option` event for an address, the `value` field holds the whole billing or shipping address as text.[^3] Google forbids sending it [personal data](doc:concepts/consent-and-privacy/pii-exposure).[^5] Answers to custom order fields go the same way.[^3] There is no setting for this that we could find. If that matters to you, and in most places it should, leave the integration off and send the events yourself.

## Nothing arrives

Open the console. When it works, the cart logs `Sending event 'add_to_cart' to gtag`.[^3] If it says "e-commerce tracking is enabled but no service found", then `window.gtag` was not a function when the cart started. The cart looks only once.[^3]

1. Type `window.gtag` in the console. If it is undefined, the tag is missing, or `gtag` was defined inside a module or a React effect where other scripts cannot see it. One Next.js user fixed it by writing `window.gtag = function () { dataLayer.push(arguments); }`.[^6]
2. If it exists, it was probably defined too late. Put it in the `<head>`, above Snipcart.
3. If there is no message at all, the checkbox is probably off. Test and Live have separate settings,[^7] so tick it in both.

## Send the events yourself

Do this if you use Tag Manager or do not want addresses sent. Untick the checkbox first, or a page that also has `gtag` sends every event twice.

```html
<script>
  document.addEventListener('snipcart.ready', function () {
    window.dataLayer = window.dataLayer || [];

    function item(i) {
      return { item_id: i.id, item_name: i.name, price: i.unitPrice, quantity: i.quantity };
    }

    Snipcart.events.on('cart.confirmed', function (order) {
      var tax = order.taxes.items.reduce(function (sum, t) { return sum + t.amount; }, 0);
      var shipping = (order.shippingDetails && order.shippingDetails.cost) || 0;
      dataLayer.push({ ecommerce: null });
      dataLayer.push({
        event: 'purchase',
        ecommerce: {
          transaction_id: order.invoiceNumber,
          value: Number((order.total - tax - shipping).toFixed(2)),
          tax: tax,
          shipping: shipping,
          currency: order.currency.toUpperCase(),
          items: order.items.items.map(item)
        }
      });
    });
  });
</script>
```

The field names are the ones Snipcart's own integration reads.[^3] We have not run this sample on a live store, so place a test order first. Add the other steps the same way, using the [cart events](doc:snipcart/setup/add-scripts#reacting-to-the-cart).
