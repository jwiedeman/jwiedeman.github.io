---
title: Events and parameters
summary: Spotify Pixel setup for website conversion tracking, brand lift measurement, and audio ad attribution across streaming campaigns.
status: imported
---

## Overview

Spotify Ads uses the Spotify Pixel for website conversion tracking and audience building. Given Spotify's audio-first environment, measurement focuses on brand lift, site visits, and downstream conversions rather than immediate clicks. The platform provides multiple measurement solutions for understanding campaign impact.

## Spotify Pixel

### Overview

The Spotify Pixel is a JavaScript tag that tracks website visits and conversions from users exposed to Spotify ads. It enables:

- Conversion tracking
- Audience building for retargeting
- Attribution measurement
- Conversion lift studies

### Installing the Pixel

#### Base Pixel Code

Install on all pages:

```html
<!-- Spotify Pixel Base Code -->
<script>
(function(w,d,t,s,n){
  w.SpotifyPixel=n;w[n]=w[n]||function(){(w[n].q=w[n].q||[]).push(arguments)};
  var e=d.createElement(t);e.async=!0;e.src=s;
  var f=d.getElementsByTagName(t)[0];f.parentNode.insertBefore(e,f);
})(window,document,'script','https://pixel.spotify.com/v1/sp.js','sp');
sp('init','PIXEL_ID');
sp('pageview');
</script>
```

Replace `PIXEL_ID` with your Spotify Pixel ID from Spotify Ads Manager.

### Standard Events

Spotify Pixel supports standard conversion events:

- **pageview** - Page load (automatic with base pixel)
- **purchase** - Completed transaction
- **lead** - Lead form submission
- **signup** - Account registration
- **addtocart** - Cart addition
- **checkout** - Checkout initiation

### Tracking Conversions

#### Purchase Event

```javascript
sp('event', 'purchase', {
  value: 99.99,
  currency: 'USD',
  transaction_id: 'ORDER_12345'
});
```

#### Lead Event

```javascript
sp('event', 'lead', {
  value: 50.00,
  currency: 'USD',
  lead_type: 'demo_request'
});
```

#### Signup Event

```javascript
sp('event', 'signup', {
  value: 10.00,
  currency: 'USD'
});
```

#### Custom Events

```javascript
sp('event', 'custom_event_name', {
  value: 0,
  currency: 'USD',
  custom_param: 'value'
});
```

## Implementation Methods

### Direct JavaScript

Install pixel directly in HTML:

```html
<head>
  <!-- Spotify Pixel -->
  <script>
  (function(w,d,t,s,n){
    w.SpotifyPixel=n;w[n]=w[n]||function(){(w[n].q=w[n].q||[]).push(arguments)};
    var e=d.createElement(t);e.async=!0;e.src=s;
    var f=d.getElementsByTagName(t)[0];f.parentNode.insertBefore(e,f);
  })(window,document,'script','https://pixel.spotify.com/v1/sp.js','sp');
  sp('init','PIXEL_ID');
  sp('pageview');
  </script>
</head>
```

### Google Tag Manager

Deploy via GTM with Custom HTML tag:

**Base Pixel Tag:**
```html
<script>
(function(w,d,t,s,n){
  w.SpotifyPixel=n;w[n]=w[n]||function(){(w[n].q=w[n].q||[]).push(arguments)};
  var e=d.createElement(t);e.async=!0;e.src=s;
  var f=d.getElementsByTagName(t)[0];f.parentNode.insertBefore(e,f);
})(window,document,'script','https://pixel.spotify.com/v1/sp.js','sp');
sp('init','{{Spotify Pixel ID}}');
sp('pageview');
</script>
```

**Conversion Event Tag:**
```html
<script>
sp('event', 'purchase', {
  value: {{DL - Order Total}},
  currency: 'USD',
  transaction_id: '{{DL - Order ID}}'
});
</script>
```

## Ecommerce Tracking

### Full Funnel Implementation

```javascript
// 1. Page View (automatic)
sp('pageview');

// 2. Add to Cart
sp('event', 'addtocart', {
  value: 49.99,
  currency: 'USD',
  product_id: 'SKU_001'
});

// 3. Initiate Checkout
sp('event', 'checkout', {
  value: 49.99,
  currency: 'USD'
});

// 4. Purchase
sp('event', 'purchase', {
  value: 49.99,
  currency: 'USD',
  transaction_id: 'ORDER_12345'
});
```

## Audience Building

### Create Retargeting Audiences

The pixel enables audience creation:

- **All website visitors** - PageView events
- **Product viewers** - Users who viewed specific pages
- **Cart abandoners** - AddToCart without Purchase
- **Converters** - Purchase events (for exclusion/lookalikes)

Configure audiences in Spotify Ads Manager under Audience settings.

## Attribution

### Attribution Model

Spotify uses view-through and click-through attribution:

| **Type** | **Window** |
|----------|------------|
| View-through | 14 days default |
| Click-through | 14 days default |

### Understanding Audio Attribution

Audio advertising attribution differs from display:

1. **Delayed conversion path** - Users hear ads, convert later
2. **Cross-device behavior** - Hear on phone, convert on desktop
3. **Brand influence** - Awareness drives search behavior

Consider using:
- Brand lift studies for awareness measurement
- Conversion lift for incremental impact
- Correlation analysis with site traffic

## Brand Lift Studies

### Overview

Spotify offers brand lift studies to measure:

- **Brand awareness** - Aided and unaided recall
- **Ad recall** - Do users remember the ad?
- **Favorability** - Brand perception change
- **Intent** - Purchase consideration

### Setup

1. Work with Spotify Ad Studio team
2. Define study parameters
3. Control/exposed methodology
4. Survey-based measurement
5. Results in Ads Manager

## Debugging & Validation

### Browser Developer Tools

```javascript
// Check if pixel loaded
if (typeof sp === 'function') {
  console.log('Spotify Pixel loaded');
} else {
  console.error('Spotify Pixel not found');
}
```

### Network Tab

1. Open DevTools > Network
2. Filter for "spotify.com" or "pixel"
3. Trigger events
4. Verify requests fire

### Spotify Ads Manager

Check pixel health:
1. Navigate to **Measurement** > **Pixels**
2. View recent activity
3. Check event counts
4. Review any issues

### Test Events

```javascript
sp('event', 'purchase', {
  value: 1.00,
  currency: 'USD',
  transaction_id: 'TEST_' + Date.now()
});
```

## Best Practices

### Implementation

1. **Install base pixel on all pages**
2. **Track meaningful conversions** aligned with campaign goals
3. **Use consistent transaction IDs** for deduplication
4. **Include conversion values** for ROAS measurement
5. **Deploy via tag manager** for easier maintenance

### Measurement Strategy

1. **Combine pixel data with brand lift** for complete picture
2. **Allow for longer attribution windows** - audio is awareness-focused
3. **Monitor site traffic correlation** with campaign flights
4. **Use conversion lift** for incremental measurement
5. **Track micro-conversions** (signups, content views) not just purchases

### Privacy Compliance

1. **Respect consent requirements** before pixel fires
2. **Update privacy policy** to disclose Spotify tracking
3. **Honor opt-outs** appropriately
4. **Follow regional regulations** (GDPR, CCPA)
5. **Work with Spotify** on compliant implementations

### Optimization

1. **Build audiences** from high-value site visitors
2. **Exclude recent converters** from awareness campaigns
3. **Create lookalikes** from customer lists
4. **Test different attribution windows**
5. **Coordinate with other channels** for holistic measurement
