---
title: Plan the implementation
summary: How to implement Snapchat Ads tracking with Snap Pixel and Conversions API.
status: imported
order: 1
---

## Implementation Overview

Successfully implementing Snapchat Ads tracking involves multiple components working together: browser-based pixel tracking, server-side events, and proper data layer configuration.

## What You'll Need

### Prerequisites

| Requirement | How to Get It |
|-------------|---------------|
| **Snapchat Ads Account** | Sign up at [ads.snapchat.com](https://ads.snapchat.com) |
| **Snap Pixel** | Create in Events Manager |
| **Access Token** (for CAPI) | Generate in Business Manager |
| **Website with HTTPS** | Required for pixel tracking |
| **Developer Access** | Ability to edit site code or tag manager |

### Technical Requirements

- Modern browser support (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Cookies enabled (for optimal tracking)
- Valid SSL certificate (HTTPS)
- Server environment for CAPI (Node.js, Python, PHP, etc.)

## Implementation Approaches

### 1. Direct Pixel Installation

**Best for:**
- Small websites with simple architecture
- Static HTML sites
- Teams with direct code access

**Pros:**
- Simple and straightforward
- No dependencies on third-party tools
- Full control over implementation

**Cons:**
- Requires code changes for updates
- Harder to manage across multiple pages
- Manual event implementation

### 2. Google Tag Manager (GTM)

**Best for:**
- Dynamic websites with frequent changes
- Teams without developer resources
- Multi-tool marketing stacks

**Pros:**
- No code changes needed after initial GTM setup
- Easy to update and test
- Version control and rollback
- Can integrate with dataLayer

**Cons:**
- Adds GTM dependency
- Slight loading delay
- Requires GTM knowledge

### 3. Platform Integration

**Best for:**
- eCommerce platforms (Shopify, WooCommerce, BigCommerce)
- Brands using supported platforms
- Teams wanting automated setup

**Pros:**
- One-click installation
- Automatic event tracking
- Product catalog sync
- Pre-built templates

**Cons:**
- Platform-specific limitations
- Less customization
- Dependent on platform updates

### 4. Hybrid Approach (Recommended)

**Combination:**
- Snap Pixel (browser-side)
- Conversions API (server-side)
- Platform integration (if applicable)

**Benefits:**
- Maximum data coverage
- Redundancy against ad blockers
- Better attribution accuracy
- Improved measurement reliability

## Implementation Path

### Quick Start Path

```markdown
## Day 1: Basic Setup (1-2 hours)
1. Create Snap Pixel in Events Manager
2. Install base pixel code on all pages
3. Verify PAGE_VIEW tracking
4. Install Snap Pixel Helper extension

## Day 2: Event Tracking (2-4 hours)
5. Implement VIEW_CONTENT on product pages
6. Implement ADD_CART event
7. Implement PURCHASE event
8. Test events in Test Events tool

## Day 3: Enhancement (2-4 hours)
9. Add advanced matching (email, phone hashing)
10. Implement Conversions API for server-side backup
11. Configure event deduplication
12. Review Events Manager data quality

## Day 4: Optimization (1-2 hours)
13. Set up custom audiences
14. Configure attribution windows
15. Create test campaign with conversion objective
16. Monitor and validate attribution
```

### Enterprise Path

```markdown
## Week 1: Planning & Setup
- Audit existing tracking infrastructure
- Define event taxonomy
- Create technical specifications
- Set up development environment
- Create Snap Pixel

## Week 2: Development
- Implement base pixel across all pages
- Build dataLayer structure
- Develop event tracking logic
- Create CAPI integration
- Implement deduplication logic

## Week 3: Testing
- QA all events across devices
- Verify event parameters
- Test deduplication
- Check Events Manager data
- Cross-browser testing

## Week 4: Launch & Monitoring
- Deploy to production
- Monitor Events Manager
- Validate campaign attribution
- Document implementation
- Train team on troubleshooting
```

## Core Implementation Components

### 1. Base Pixel Code

The foundation that loads on every page:

```html
<head>
  <!-- Snap Pixel Base Code -->
  <script type='text/javascript'>
  (function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function()
  {a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};
  a.queue=[];var s='script';var r=t.createElement(s);r.async=!0;
  r.src=n;var u=t.getElementsByTagName(s)[0];
  u.parentNode.insertBefore(r,u);})(window,document,
  'https://sc-static.net/scevent.min.js');

  snaptr('init', 'YOUR_PIXEL_ID', {
    'user_email': '__INSERT_USER_EMAIL__'
  });

  snaptr('track', 'PAGE_VIEW');
  </script>
</head>
```

### 2. Event Tracking

Capture specific user actions:

```javascript
// Product view
snaptr('track', 'VIEW_CONTENT', {
  'item_ids': ['SKU_123'],
  'price': 99.99,
  'currency': 'USD',
  'item_category': 'Electronics'
});

// Purchase
snaptr('track', 'PURCHASE', {
  'price': 199.98,
  'currency': 'USD',
  'transaction_id': 'ORDER_12345',
  'item_ids': ['SKU_123', 'SKU_456'],
  'number_items': 2
});
```

### 3. Advanced Matching

Improve user identification:

```javascript
// Hash and identify users
function hashSHA256(data) {
  return CryptoJS.SHA256(data.toLowerCase().trim()).toString();
}

snaptr('init', 'YOUR_PIXEL_ID', {
  'user_email': hashSHA256('user@example.com'),
  'user_phone_number': hashSHA256('+15551234567')
});
```

### 4. Conversions API (Server-Side)

Backup tracking that bypasses browsers:

```javascript
// Server-side event sending
await axios.post(
  'https://tr.snapchat.com/v2/conversion',
  {
    data: [{
      event_type: 'PURCHASE',
      event_conversion_type: 'WEB',
      event_tag: 'event_tag',
      timestamp: Date.now(),
      hashed_email: hashSHA256(email),
      price: String(total),
      currency: 'USD',
      transaction_id: orderId
    }]
  },
  {
    headers: {
      'Authorization': `Bearer ${process.env.SNAP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json'
    }
  }
);
```

## Implementation Guides

### By Implementation Method

- **[Install Pixel or SDK](doc:snapchat-ads/setup/install)** - Direct implementation and GTM setup
- **[Event Tracking](doc:snapchat-ads/setup/track-events)** - Standard and custom event implementation
- **[Data Layer Setup](doc:snapchat-ads/setup/data-layer)** - Structure your data for tracking
- **[Cross-Domain Tracking](doc:snapchat-ads/setup/cross-domain)** - Track users across domains
- **[Server-Side vs Client-Side](doc:snapchat-ads/setup/server-side)** - Compare CAPI vs Pixel

### By Use Case

| Use Case | Recommended Approach |
|----------|---------------------|
| **Simple blog/website** | Direct pixel installation |
| **eCommerce store** | Platform integration + CAPI |
| **Multi-site enterprise** | GTM + CAPI + Cross-domain |
| **Mobile app** | Snap SDK + Mobile Measurement Partner |
| **Lead generation** | Direct pixel + Form tracking |
| **High-value transactions** | CAPI primary, Pixel backup |

## Validation & Testing

### Testing Checklist

```markdown
## Pre-Launch Validation

### Pixel Loading
- [ ] Pixel loads on all page types
- [ ] No JavaScript console errors
- [ ] Network requests to sc-static.net succeed
- [ ] Snap Pixel Helper shows green checkmark

### Event Firing
- [ ] PAGE_VIEW fires on all pages
- [ ] VIEW_CONTENT fires on product/content pages
- [ ] ADD_CART fires on cart additions
- [ ] START_CHECKOUT fires on checkout start
- [ ] PURCHASE fires on confirmation page

### Data Quality
- [ ] All events include required parameters
- [ ] Values and currency are correct
- [ ] Product IDs match catalog (if applicable)
- [ ] Advanced matching implemented
- [ ] Event deduplication configured

### Attribution
- [ ] Events appear in Events Manager
- [ ] Events appear in Test Events tool
- [ ] Conversions attribute to campaigns
- [ ] Attribution windows configured correctly

### Cross-Browser
- [ ] Chrome desktop and mobile
- [ ] Safari desktop and mobile (iOS)
- [ ] Firefox
- [ ] Edge

### Compliance
- [ ] Cookie consent implemented
- [ ] Privacy policy updated
- [ ] PII hashing configured
- [ ] User opt-out mechanism available
```

### Testing Tools

1. **Snap Pixel Helper** - Browser extension for real-time debugging
2. **Test Events** - Events Manager tool for pre-launch testing
3. **Browser DevTools** - Console and Network tabs
4. **Events Manager** - Real event monitoring and validation

## Common Architectures

### Single-Page Application (SPA)

```javascript
// React example with Next.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    // Fire PAGE_VIEW on route changes
    const handleRouteChange = () => {
      if (typeof window.snaptr !== 'undefined') {
        window.snaptr('track', 'PAGE_VIEW');
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

### Multi-Domain Setup

```javascript
// Parent domain: shop.example.com
snaptr('init', 'YOUR_PIXEL_ID', {
  'cookie_domain': '.example.com'  // Share cookies across subdomains
});

// Track external link clicks for cross-domain
document.querySelectorAll('a[href*="checkout.example.com"]').forEach(link => {
  link.addEventListener('click', function() {
    // Snap automatically handles cross-domain with cookie_domain setting
  });
});
```

### Headless Commerce

```javascript
// Backend (Node.js)
// Send events from server where you have complete data
async function trackOrder(orderData) {
  await sendSnapEvent({
    event_type: 'PURCHASE',
    hashed_email: hashSHA256(orderData.email),
    hashed_phone_number: hashSHA256(orderData.phone),
    price: String(orderData.total),
    currency: orderData.currency,
    transaction_id: orderData.id,
    item_ids: orderData.items.map(item => item.sku)
  });
}
```

## Performance Optimization

### Load Performance

```javascript
// Async loading (already in base code)
r.async = true;  // Pixel loads asynchronously

// Defer non-critical events
window.addEventListener('load', function() {
  // Fire less critical events after page load
  if (typeof snaptr !== 'undefined') {
    snaptr('track', 'CUSTOM_EVENT', { /* ... */ });
  }
});
```

### Event Batching

For CAPI, you can batch multiple events in one request:

```javascript
// Batch multiple events
async function sendBatchedEvents(events) {
  const payload = {
    data: events.map(event => ({
      event_type: event.type,
      event_conversion_type: 'WEB',
      event_tag: 'event_tag',
      timestamp: event.timestamp,
      hashed_email: event.hashedEmail,
      price: String(event.price),
      currency: event.currency
    }))
  };

  await axios.post('https://tr.snapchat.com/v2/conversion', payload, {
    headers: {
      'Authorization': `Bearer ${process.env.SNAP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
}
```

## Privacy & Compliance

### GDPR Compliance

```javascript
// Wait for consent before loading pixel
function onConsentGranted() {
  // Load Snap Pixel only after consent
  snaptr('init', 'YOUR_PIXEL_ID');
  snaptr('track', 'PAGE_VIEW');
}

// Check consent status
if (userHasConsented()) {
  onConsentGranted();
}
```

### CCPA Compliance

```javascript
// Respect "Do Not Sell" requests
if (userOptedOut()) {
  // Don't load pixel or track events
  console.log('User opted out - Snap Pixel not loaded');
} else {
  snaptr('init', 'YOUR_PIXEL_ID');
  snaptr('track', 'PAGE_VIEW');
}
```

### Data Hashing

```javascript
// Always hash PII before sending
function hashSHA256(data) {
  if (!data) return '';

  // Normalize: lowercase and trim
  const normalized = data.toLowerCase().trim();

  // Hash using CryptoJS or native crypto
  if (typeof CryptoJS !== 'undefined') {
    return CryptoJS.SHA256(normalized).toString();
  }

  console.error('Hashing library not available');
  return '';
}

snaptr('init', 'YOUR_PIXEL_ID', {
  'user_email': hashSHA256(userEmail),  // Hashed
  'user_phone_number': hashSHA256(userPhone)  // Hashed
});
```

## Monitoring & Maintenance

### Health Checks

```markdown
## Weekly Monitoring

- [ ] Check Events Manager for errors
- [ ] Review event volume trends
- [ ] Verify conversion volume is normal
- [ ] Check attribution in Ads Manager
- [ ] Review Test Events for any failures

## Monthly Audit

- [ ] Review all event implementations
- [ ] Update access tokens if expiring
- [ ] Audit user access and permissions
- [ ] Review privacy compliance
- [ ] Check for Snapchat platform updates
```

### Alerting

Set up monitoring for:
- Pixel loading failures
- Event volume drops
- API errors
- Attribution discrepancies
- Unusual conversion patterns

## Next Steps

1. **Choose your implementation method** based on your tech stack
2. **Review the detailed guides** for your chosen approach
3. **Create a test plan** using the validation checklist
4. **Implement incrementally** starting with base pixel
5. **Monitor and optimize** using Events Manager
