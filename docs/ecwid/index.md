---
title: Ecwid
summary: A hosted store that embeds into an existing website or runs on its own Instant Site, owned by Lightspeed.
status: imported
---

Ecwid by Lightspeed is a store you add to a website you already have. A script loads the catalog, cart and checkout into the page. If you have no website, Ecwid's Instant Site provides one.

The same catalog can be sold on several sites and social channels at once, which is the main reason to choose it over a full store platform. The trade-off is that the storefront is an application running inside someone else's page: it changes views without reloading, so anything that expects a page load for each product will miss most of the visit.

Its JavaScript API reports what happens in the storefront. Official integrations cover the common marketing tools and need no code: see [Google Analytics](doc:ecwid/with/google-analytics), [Google Tag Manager](doc:ecwid/with/google-tag-manager) and [Meta Ads](doc:ecwid/with/meta-ads). For anything else, see [add scripts and tags](doc:ecwid/setup/add-scripts).

## Tracking Store Events with the JavaScript API

The Ecwid JavaScript API provides callbacks for every store interaction. Use them only for what the official integrations do not cover; running both counts everything twice.

### Page/View Tracking

```javascript
Ecwid.OnPageLoaded.add(function(page) {
  window.dataLayer = window.dataLayer || [];

  if (page.type === 'PRODUCT') {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      'event': 'view_item',
      'ecommerce': {
        'items': [{
          'item_id': String(page.productId),
          'item_name': page.name || ''
        }]
      }
    });
  } else if (page.type === 'CATEGORY') {
    dataLayer.push({
      'event': 'view_item_list',
      'ecommerce': {
        'item_list_name': page.name || 'Category'
      }
    });
  } else if (page.type === 'CART') {
    dataLayer.push({ 'event': 'view_cart' });
  } else if (page.type === 'CHECKOUT_ADDRESS') {
    dataLayer.push({ 'event': 'begin_checkout' });
  }
});
```

### Cart Events

```javascript
Ecwid.OnCartChanged.add(function(cart) {
  window.dataLayer = window.dataLayer || [];

  var items = cart.items.map(function(item) {
    return {
      'item_id': String(item.product.id),
      'item_name': item.product.name,
      'price': item.product.price,
      'quantity': item.quantity
    };
  });

  dataLayer.push({
    'event': 'cart_updated',
    'cart_item_count': cart.productsQuantity,
    'cart_total': cart.total,
    'ecommerce': { 'items': items }
  });
});
```

### Purchase Tracking

```javascript
Ecwid.OnOrderPlaced.add(function(order) {
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({ ecommerce: null });

  var items = order.items.map(function(item) {
    return {
      'item_id': String(item.product.id),
      'item_name': item.product.name,
      'price': item.price,
      'quantity': item.quantity,
      'item_category': item.categoryName || ''
    };
  });

  dataLayer.push({
    'event': 'purchase',
    'ecommerce': {
      'transaction_id': String(order.orderNumber),
      'value': order.total,
      'currency': 'USD', // your store currency: the order object has no currency field
      'tax': order.tax || 0,
      'shipping': order.shipping || 0,
      'items': items
    }
  });
});
```

`OnOrderPlaced` runs in the browser. If the payment method never brings the shopper back to the store, it does not run, so check totals against the orders in Ecwid.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Store page views not tracked | Ecwid navigates without browser page loads | Use `Ecwid.OnPageLoaded` callback instead of GTM page view triggers |
| Duplicate ecommerce events | Both Ecwid's built-in GA4 and manual tracking are active | Disable the built-in integration if using custom JavaScript API tracking |
| `Ecwid is not defined` error | Script runs before Ecwid widget finishes loading | Wrap API calls in `Ecwid.OnAPILoaded.add(function() { ... })` |
| Cart events fire on every render | `OnCartChanged` triggers on page load, not just user actions | Compare cart state with a stored previous state to detect actual changes |
| Purchase event missing order data | `OnOrderPlaced` not firing on payment redirect | Use server-side webhook (`order.created`) as a backup for redirect-based payments |
| Events fire in Ecwid admin preview | Store preview in admin panel triggers tracking callbacks | Check `window.location` for admin URLs and skip tracking in preview mode |
