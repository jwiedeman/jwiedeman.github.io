---
title: Common problems
summary: Debug analytics issues on Snipcart — overlay cart tracking, cross-domain cookie problems, checkout event capture, and host site integration conflicts.
status: imported
order: 1
---

Snipcart is a JavaScript-based ecommerce overlay that adds a shopping cart to any website via HTML attributes and a single script tag. It is not a standalone platform but a layer on top of your existing site (Jekyll, Hugo, WordPress, etc.). Analytics issues with Snipcart are unique because the cart UI runs in an overlay/modal on the host page, checkout happens within the same page context, and ecommerce events must bridge between the host site's analytics and Snipcart's JavaScript API.

## Snipcart-Specific Debugging Approach

Snipcart injects its UI as an overlay on your existing site. The host page's analytics and Snipcart's ecommerce events are separate concerns that need to be explicitly connected.

### Verify Snipcart Is Loaded

```javascript
// In browser console, check Snipcart's status
console.log('Snipcart loaded:', typeof Snipcart !== 'undefined');
console.log('Snipcart version:', Snipcart?.version || 'unknown');
console.log('Snipcart API:', typeof Snipcart?.api !== 'undefined' ? 'available' : 'not available');

// Check Snipcart configuration
console.log('API key:', document.querySelector('#snipcart')?.dataset.apiKey?.substring(0, 10) + '...');
console.log('Snipcart mode:', document.querySelector('#snipcart')?.dataset.mode || 'production');
```

### Check Host Site Analytics Integration

```javascript
// Verify both analytics and Snipcart are present
console.log('GA loaded:', typeof gtag === 'function');
console.log('GTM loaded:', typeof google_tag_manager !== 'undefined');
console.log('dataLayer events:', window.dataLayer?.length || 0);
console.log('Snipcart:', typeof Snipcart !== 'undefined' ? 'ready' : 'not loaded');
```

## Most Common Snipcart Analytics Issues

### 1. Ecommerce Events Not Firing (No Purchase Tracking)

**Symptoms:** Pageviews track correctly but add_to_cart, begin_checkout, and purchase events never appear in GA.

**Root cause:** Snipcart does not automatically push ecommerce events to GA or GTM. You must listen for Snipcart events and manually push them to your analytics.

**Fix:** Hook into Snipcart's JavaScript API:
```javascript
// Listen for Snipcart ecommerce events
document.addEventListener('snipcart.ready', function() {
  // Add to cart
  Snipcart.events.on('item.added', function(item) {
    gtag('event', 'add_to_cart', {
      currency: Snipcart.store.getState().cart.currency,
      value: item.price * item.quantity,
      items: [{
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        quantity: item.quantity
      }]
    });
  });

  // Purchase complete
  Snipcart.events.on('order.completed', function(order) {
    gtag('event', 'purchase', {
      transaction_id: order.token,
      value: order.total,
      currency: order.currency,
      items: order.items.map(function(item) {
        return {
          item_id: item.id,
          item_name: item.name,
          price: item.price,
          quantity: item.quantity
        };
      })
    });
  });
});
```

### 2. Cart Overlay Interactions Not Tracked

**Symptoms:** Users open the cart, browse items, but these interactions are invisible in analytics.

**Root cause:** Snipcart's cart is an overlay/sidebar that opens without changing the URL. GA does not detect these as navigation events.

**Fix:** Snipcart's documented events do not include one for opening the cart or starting checkout. Use the events that do exist, such as `cart.created`, `shipping.selected` and `cart.confirmed`, to mark progress:
```javascript
document.addEventListener('snipcart.ready', function() {
  Snipcart.events.on('shipping.selected', function() {
    gtag('event', 'add_shipping_info');
  });
});
```
To count cart opens, attach your own click listener to the button that opens the cart.

### 3. Snipcart Test Mode Inflating Analytics

**Symptoms:** Test purchases appear in production analytics data. Revenue numbers include test transactions.

**Root cause:** Snipcart's test mode uses a different API key but still runs on the same page with the same analytics tracking.

**Fix:** Detect test mode and suppress or redirect analytics:
```javascript
// Check for Snipcart test mode
var snipcartEl = document.querySelector('#snipcart');
var isTestMode = snipcartEl?.dataset.apiKey?.startsWith('ST_') || // test keys start with ST_
  snipcartEl?.dataset.mode === 'test';

if (isTestMode) {
  console.log('Snipcart test mode — using test GA property');
  // Either disable analytics or use a test property
  window['ga-disable-G-PRODUCTION'] = true;
}
```

### 4. Cross-Domain Issues with Snipcart Checkout

**Symptoms:** Analytics sessions break at checkout. The conversion is attributed to a referral from `app.snipcart.com` instead of direct traffic.

**Root cause:** Snipcart v3's checkout process may redirect to `app.snipcart.com` for payment processing, creating a new session in GA.

**Fix:** Configure cross-domain tracking:
```javascript
gtag('config', 'G-XXXXXXX', {
  linker: {
    domains: ['yourdomain.com', 'app.snipcart.com']
  }
});
```

### 5. Host Site Script Conflicts Breaking Snipcart

**Symptoms:** Snipcart fails to initialize. Console shows errors from the host site's JavaScript interfering with Snipcart's scripts.

**Root cause:** The host site's scripts (jQuery plugins, CSS frameworks, other JS libraries) may conflict with Snipcart's JavaScript. Since Snipcart runs on the same page, global namespace collisions are possible.

**Diagnosis:**
```javascript
// Check for script errors before Snipcart loads
window.onerror = function(msg, url, line) {
  if (!url.includes('snipcart')) {
    console.log('Host script error (may affect Snipcart):', msg, url, line);
  }
};
```

**Fix:** Ensure Snipcart's script loads after the host site's critical scripts, and check for global variable conflicts. Load Snipcart with `defer`:
```html
<script async src="https://cdn.snipcart.com/themes/v3/default/snipcart.js" defer></script>
```

## Environment Considerations

- **Host platform agnostic:** Snipcart works on any HTML page. The host platform (Jekyll, Hugo, WordPress, etc.) determines where you place the integration code
- **Snipcart v2 vs v3:** v3 is a complete rewrite with different event APIs. Ensure your analytics integration matches your Snipcart version
- **Payment gateway:** Snipcart supports Stripe, PayPal, and Square. Payment gateway redirects can affect session tracking
- **Crawl validation:** Snipcart crawls your site to validate product prices. Snipcart's crawler may trigger pageviews — exclude its user agent from analytics
- **Custom themes:** Snipcart v3 supports custom cart themes via Vue.js components. Custom themes may alter the DOM structure that analytics event listeners depend on

## Performance Issues

- **[LCP Issues](doc:snipcart/troubleshoot/slow-loading)** - Snipcart script loading overhead and host site rendering interaction
- **[CLS Issues](doc:snipcart/troubleshoot/layout-shift)** - Layout shifts from Snipcart's buy button injection and cart overlay animations

## Tracking Issues

- **[Events Not Firing](doc:snipcart)** - Debug Snipcart event API integration, cross-domain tracking, and host site script conflicts
