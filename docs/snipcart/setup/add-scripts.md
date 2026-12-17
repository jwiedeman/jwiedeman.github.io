---
title: Add scripts and tags
summary: Scripts go in your own site; Snipcart adds a cart on top, with browser events and webhooks for tracking it.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.snipcart.com/v3/setup/installation
  - https://docs.snipcart.com/v3/sdk/basics
  - https://docs.snipcart.com/v3/sdk/events
  - https://docs.snipcart.com/v3/webhooks/order-events
  - https://support.snipcart.com/t/snipcart-content-security-policy/3436
order: 1
---

Snipcart is a cart that runs on top of a site you already have. It has no page templates of its own, so add third-party scripts wherever your site keeps its `<head>`:

```html
<script async src="https://example.com/tag.js"></script>
```

## Reacting to the cart

The cart and checkout open over the current page, so a tag that counts page loads does not see them. Use Snipcart's JavaScript events. They are available only after `snipcart.ready` fires:

```html
<script>
  document.addEventListener('snipcart.ready', function () {
    Snipcart.events.on('item.added', function (item) {
      console.log('added', item);
    });
    Snipcart.events.on('cart.confirmed', function (cart) {
      console.log('order placed', cart);
    });
  });
</script>
```

Add the listener before Snipcart's own script. Snipcart's recommended snippet waits for the visitor's first click, scroll or key press, or for 2.75 seconds. A tag that expects `window.Snipcart` as the page loads will not find it.

Events worth knowing: `item.added`, `item.updated`, `item.removed`, `cart.created`, `cart.confirmed`, `cart.confirm.error`, `payment.failed`, `discount.applied`, `shipping.selected`, `customer.registered` and `customer.signedin`. Older examples that use `Snipcart.subscribe` or an `order.completed` browser event are for version 2. In version 3, `order.completed` is a webhook.

## Recording orders reliably

A buyer can close the page as soon as payment finishes. If every order must be counted, subscribe to the `order.completed` webhook in the dashboard and send the conversion from your server. The payload's `mode` is `Live` or `Test`; ignore `Test`.

## Content Security Policy

A strict policy must allow Snipcart as well as your own tag. Snipcart does not publish a list of hosts that we could find. Users on its forum report needing `cdn.snipcart.com`, `app.snipcart.com` and `payment.snipcart.com`. Run the policy in report-only mode and place a test order before enforcing it.

## Check that it works

Switch the dashboard to Test mode, open the site, and watch the console while you add an item and pay with a test card.
