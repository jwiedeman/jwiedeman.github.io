---
title: Snipcart
summary: JavaScript shopping cart that adds products and checkout to an existing website.
status: imported
---

Snipcart adds a cart and checkout to a site you already have. You put `data-item-*` attributes on a button, and Snipcart opens a cart over the page. It works with static sites and any CMS. Duda bought it in September 2021 and still sells it separately.

It suits a developer adding a small catalog to an existing site. There is no product catalog, theme or page builder to speak of, so a large store is easier to run elsewhere.

**Is it still maintained?** Customers on its forum worried about silence from the company after the sale. The release notes show steady updates since, including several in 2026.

How it works:

- Product details live in your HTML. When an order is placed, Snipcart's crawler visits the product's URL to confirm the price, so that page must be public.
- Browser events report what happens in the cart.
- Webhooks tell your server about orders, refunds and subscriptions.

See [Add scripts and tags](doc:snipcart/setup/add-scripts) and [Google Analytics](doc:snipcart/with/google-analytics).

## Server-Side Tracking with Webhooks

Snipcart sends HTTP POST webhooks for server-side event tracking. Set the address in the webhooks settings of the dashboard.

### Webhook Endpoint Example (Node.js)

```javascript
const express = require('express');
const crypto = require('crypto');
const app = express();

app.post('/webhooks/snipcart', express.json(), (req, res) => {
  // Verify the request comes from Snipcart
  const token = req.headers['x-snipcart-requesttoken'];
  // Validate token against Snipcart API: GET https://app.snipcart.com/api/requestvalidation/{token}

  const { eventName, content } = req.body;

  if (eventName === 'order.completed') {
    const order = content;
    // Send to Meta Conversions API, Google Ads, etc.
    sendServerConversion({
      event: 'Purchase',
      transaction_id: order.token,
      value: order.finalGrandTotal,
      currency: order.currency,
      email: order.email
    });
  }

  res.json({ success: true });
});
```

## Common Issues

**Custom fields not in events** -- Custom fields defined via `data-item-custom*` attributes are available in the order object but may not appear in all JS API event payloads. Check the specific event's payload structure in Snipcart's documentation.

## Platform-Specific Considerations

**Works on any site** -- Snipcart is site-agnostic. Whether your host is a static site generator (Hugo, Jekyll, Astro), a CMS (WordPress, Contentful), or a custom application, the analytics implementation pattern is the same: host-page data layer + Snipcart JS events + webhooks.

**Product validation** -- Snipcart validates product prices against the `data-item-url` endpoint. If your product pages are behind authentication or return different prices, validation will fail and orders will be blocked. Ensure product pages are publicly accessible.

**Subscription tracking** -- Snipcart supports recurring billing. Subscription events have different payload structures than one-time purchases. Use the `subscription.created` webhook for tracking initial subscription conversions separately from regular orders.

**Currency handling** -- Snipcart supports multi-currency through `data-item-price` with currency-specific values (e.g., `data-item-price="29.99" data-item-price-eur="27.50"`). Ensure your data layer reflects the active currency at the time of purchase.
