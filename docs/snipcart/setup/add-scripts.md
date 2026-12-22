---
title: Add scripts and tags
summary: Scripts go in your own site; Snipcart adds a cart on top, with browser events and webhooks for tracking it.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/setup/installation
    quotes:
      - "If the user hasn't interacted with the page after 2,750 milliseconds, Snipcart will be loaded."
      - 'f=["focus","mouseover","touchmove","scroll","keydown"]'
      - "By default, when the loadStrategy property is omitted, Snipcart will load immediately."
  - url: https://docs.snipcart.com/v3/sdk/basics
    quotes:
      - "We trigger an event named snipcart.ready on the the global document object when the SDK is ready."
  - url: https://docs.snipcart.com/v3/sdk/events
    quotes:
      - "After an item gets added to the cart, an item.added event is triggered."
      - "When an item in the cart gets updated, an item.updated event is triggered."
      - "When an item in the cart gets removed, an item.removed event is triggered."
      - "When an order is placed and the cart gets confirmed successfully, a cart.confirmed event is triggered."
      - "When an order gets rejected due to a payment error, a payment.failed event is triggered."
      - "When a shipping method gets selected in the cart, a shipping.selected event is triggered."
      - "After a route in the cart has changed, a theme.routechanged event is triggered."
      - "When a customer clicks on a show cart button, a summary.checkout_clicked event is triggered."
  - url: https://docs.snipcart.com/v3/webhooks/order-events
    quotes:
      - "order.completed - a new order is completed."
      - "Live or Test."
      - "Invoice number (falls back to the token)."
  - url: https://docs.snipcart.com/v3/webhooks/introduction
    quotes:
      - "navigate to Store Configurations → Webhooks"
      - "contains a token valid for one hour"
      - "making a GET request to https://app.snipcart.com/api/requestvalidation/{token}"
      - "Your endpoint should ignore fields it doesn't recognize"
      - "Your designated endpoint must respond with data in Content-Type application/json format and a status code 200."
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.js
    quotes:
      - 'url:"https://payment.snipcart.com/api"'
      - 'url:"https://api.snipcart.com"'
      - 'Vr="https://app.snipcart.com/api"'
      - 'https://cdn.snipcart.com/themes/v3.9.1/l10n/'
      - 'ia=new Function("return this;")'
      - 'this.isSideCart&&this.isLargeDisplay?this.sideCartIsOpened=!0:this.$router.openCart()'
      - 'this.isLargeDisplay=window.innerWidth>=1024'
  - url: https://cdn.snipcart.com/themes/v3.9.1/default/snipcart.css
    quotes:
      - "@import url(https://fonts.bunny.net/css?family=Montserrat:300,500|Open+Sans:300,600)"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src
    quotes:
      - "If a page has a CSP header and 'unsafe-eval' isn't specified with the script-src directive, the following methods are blocked"
  - url: https://docs.snipcart.com/v3/testing/environment
    quotes:
      - "Navigate to Account → API keys to locate your Test API key."
      - "It doesn't modify the operational mode of your site directly."
  - url: https://docs.snipcart.com/v3/setup/order-validation
    quotes:
      - "call our API with it, authenticated with your secret API key"
      - "The same header is sent with webhook requests."
  - url: https://docs.snipcart.com/v3/api-reference/authentication
    quotes:
      - "Pass the API key as the username, with no password."
order: 1
---

Snipcart is a cart that runs on top of a site you already have. It has no page templates of its own, so add third-party scripts wherever your site keeps its `<head>`:

```html
<script async src="https://example.com/tag.js"></script>
```

## Reacting to the cart

The cart and checkout open over the current page, so a tag that counts page loads does not see them. Use Snipcart's JavaScript events. They are available once `snipcart.ready` fires:[^2]

```html
<script>
  document.addEventListener('snipcart.ready', function () {
    Snipcart.events.on('item.added', function (item) {
      console.log('added', item);
    });
    Snipcart.events.on('cart.confirmed', function (order) {
      console.log('order placed', order);
    });
  });
</script>
```

Add the listener before Snipcart's own script. The recommended snippet [holds the cart back](doc:snipcart/troubleshoot/slow-loading) until the visitor moves the mouse, scrolls or presses a key, or until 2.75 seconds have passed.[^1] A tag that expects `window.Snipcart` as the page loads will not find it.

The events most tags need:[^3]

| Event | When |
|---|---|
| `item.added`, `item.updated`, `item.removed` | A line in the cart changes |
| `summary.checkout_clicked` | The shopper clicks a button that opens the cart |
| `theme.routechanged` | The cart opens, closes or moves to another step. You get the `from` and `to` paths. A side cart that slides in on a screen 1,024 pixels or wider is not a route change, so it sends nothing[^6] |
| `shipping.selected` | A shipping method is chosen |
| `payment.failed` | The payment is rejected |
| `cart.confirmed` | The order is placed |

There is no `order.completed` event in the browser. That name belongs to a webhook.[^4] For Google Analytics, look at [what the built-in integration already sends](doc:snipcart/with/google-analytics) before you write any of this.

## Recording orders reliably

A buyer can close the page as soon as payment finishes, and an ad blocker can stop the tag. If every order must be counted, enter your server's address under **[[fact:snipcart#webhooks_path]]**[^5] and send the conversion from there when `order.completed` arrives.

- Ignore events whose `mode` is `Test`. The value is always `Live` or `Test`.[^4]
- Use `invoiceNumber` as the order ID. If there is no invoice number, it holds the order token.[^4]
- To check that a request is genuine, take the `X-Snipcart-RequestToken` header and send a GET request to `https://app.snipcart.com/api/requestvalidation/{token}`. The token is valid for one hour.[^5] Sign the call with a secret API key,[^10] as the Basic auth username with an empty password.[^11] Our test call without a key was refused with a 401.
- Answer with status 200 and a JSON body.[^5]
- Do not reject unknown fields. Snipcart adds new ones without notice.[^5]

## Content Security Policy

Snipcart does not publish a list of hosts that we could find. The code of version 3.9.1, read on December 22, 2026, names these:

| Host | Used for |
|---|---|
| `cdn.snipcart.com` | The script, styles and translations[^6] |
| `app.snipcart.com`, `api.snipcart.com`, `payment.snipcart.com` | API calls[^6] |
| `fonts.bunny.net` | Fonts loaded by the stylesheet[^7] |

The script also calls `new Function()` as it starts,[^6] which a policy without `'unsafe-eval'` blocks.[^8] Expect to need that keyword too. The payment form is a frame whose address comes from the server, so the code does not show every host. Run the policy in [report-only mode](doc:concepts/security/csp-violations#introduce-it-without-losing-data) and place a test order before you enforce it. We have not tested a policy on a live store.

## Check that it works

Put the Test API key from **[[fact:snipcart#api_keys_path]]** in the snippet, open the site, and watch the console while you add an item and pay with a test card. The Test/Live switch in the dashboard only changes which data and settings the dashboard shows. The key in your page decides which mode the site is in.[^9]
