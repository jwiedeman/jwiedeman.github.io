---
title: Plan the implementation
summary: How to implement Spotify Ads tracking with Spotify Pixel.
status: imported
order: 1
---

Spotify Ads reaches users through audio, video, and podcast advertising on a platform with 600+ million monthly active users. Unlike visual ad platforms where you measure clicks and pageviews, Spotify's primary medium is audio -- users hear your ad while streaming music or podcasts, then may visit your site minutes, hours, or days later. This delayed, cross-device attribution makes proper pixel implementation critical. Without it, audio campaigns appear to drive zero website conversions, leading to premature budget cuts on a channel that actually works.

## Why Proper Implementation Matters

### Audio Attribution is Inherently Delayed

The fundamental challenge with Spotify Ads measurement:

- **No clickable surface during audio ads**: Users cannot click a banner while listening to music during a workout
- **Cross-device journeys**: Users hear ads on mobile (Spotify app) but convert on desktop (your website)
- **Long consideration windows**: Brand awareness from audio ads may drive conversions days or weeks later
- **Companion banners**: Display companions alongside audio ads provide some click-through, but most impact comes from listen-through attribution

Without the Spotify Pixel on your website, you have zero visibility into listen-through conversions -- the majority of value from audio campaigns.

### What Fails Without Tracking

- **Campaign optimization** cannot identify which audience segments, dayparts, or podcast genres drive conversions
- **ROAS measurement** is impossible, making it difficult to justify audio ad spend
- **A/B testing** of audio creative (voiceover style, CTA messaging, 15s vs. 30s) lacks outcome data
- **Frequency capping** cannot account for users who have already converted
- **Brand lift studies** lose the behavioral conversion data that complements survey-based lift measurement

### Measurement Limitations to Understand

Spotify Ads measurement is less mature than Meta, Google, or other digital ad platforms:

- No server-side Conversions API (as of 2025) -- the Spotify Pixel is the primary measurement tool
- Limited advanced matching capabilities compared to Meta or Pinterest
- Attribution relies primarily on cookie-based matching, which is affected by ITP and ad blockers
- Podcast ad measurement uses different attribution methods (pixel vs. podcast download tracking)

## Pre-Implementation Planning

### Access and Permissions

**Spotify Ad Studio**:
1. Sign up or log in at `ads.spotify.com`
2. For self-serve: Create an Ad Studio account with business email
3. For managed service: Work with your Spotify sales representative for account access
4. For agencies: Request advertiser access from the client's account

**Required Access**:

| Platform | Role | Purpose |
|----------|------|---------|
| Spotify Ad Studio | Admin | Pixel creation, campaign management |
| Google Tag Manager | Publish | Deploy Spotify Pixel |
| Website CMS | Edit | Direct pixel installation (if not using GTM) |

**Key Identifiers**:
- **Pixel ID**: Generated in Ad Studio > Measurement > Spotify Pixel
- **Ad Account ID**: In Ad Studio > Account Settings
- **Campaign IDs**: Created during campaign setup (used for UTM tracking)

### Creative Specifications

Audio creative specs directly affect campaign performance and should be finalized before tracking setup:

| Format | Duration | File Type | Max Size | Sample Rate |
|--------|----------|-----------|----------|-------------|
| Audio Ad | 15 or 30 seconds | MP3 or OGG | 1 MB | 44.1 kHz, 192+ kbps |
| Video Ad | 15 or 30 seconds | MP4 | 500 MB | 720p minimum |
| Podcast Ad | 15, 30, or 60 seconds | MP3 | 1 MB | 44.1 kHz |
| Companion Banner | Static | JPG/PNG | 200 KB | 640x640 px |

### Attribution Strategy

Because audio ads drive delayed, cross-device conversions, plan your attribution approach:

**Pixel-Based Attribution**:
- Listen-through window: 14 days (default -- user heard the ad, then visited your site)
- Click-through window: 14 days (user clicked companion banner, then converted)
- Best for: Website conversions, signups, purchases

**UTM-Based Attribution**:
- Custom landing page URLs with UTM parameters on companion banners and CTAs
- `?utm_source=spotify&utm_medium=audio&utm_campaign=CAMPAIGN_NAME`
- Best for: Cross-platform reporting in GA4 or other analytics tools

**Promo Code Attribution**:
- Unique promo codes mentioned in audio creative ("Use code SPOTIFY20")
- Track code redemptions in your e-commerce system
- Best for: Direct response campaigns, podcast ads

**Brand Lift Studies**:
- Available through managed service (not self-serve Ad Studio)
- Survey-based measurement of ad recall, brand awareness, and purchase intent
- Complement pixel data with brand metrics

## Implementation Walkthrough

### Step 1: Create Spotify Pixel

1. Log in to **Spotify Ad Studio** at `ads.spotify.com`
2. Navigate to **Measurement** > **Spotify Pixel**
3. Click **Create Pixel**
4. Name your pixel (e.g., "Main Website Pixel")
5. Copy the generated Pixel ID

### Step 2: Deploy Spotify Pixel on All Pages

The Spotify Pixel base code should fire on every page of your website to track all user visits after ad exposure.

**Direct Installation**:

```html
<!-- Spotify Ad Analytics Pixel -->
<script>
  (function(w, d, t, s, n) {
    w.SpotifyAdsAnalytics = w.SpotifyAdsAnalytics || {};
    w.SpotifyAdsAnalytics.pixel = w.SpotifyAdsAnalytics.pixel || [];
    if (w.SpotifyAdsAnalytics.pixel.length === 0) {
      var e = d.createElement(t);
      e.src = 'https://pixel.spotify.com/v1/sp.js';
      e.async = true;
      var r = d.getElementsByTagName(t)[0];
      r.parentNode.insertBefore(e, r);
    }
    w.SpotifyAdsAnalytics.pixel.push({
      pixelId: 'YOUR_PIXEL_ID',
      type: 'pageview'
    });
  })(window, document, 'script');
</script>
<!-- End Spotify Ad Analytics Pixel -->
```

**Via Google Tag Manager**:

1. Create a new **Custom HTML** tag
2. Paste the Spotify Pixel code
3. Replace `YOUR_PIXEL_ID` with your actual Pixel ID
4. Set trigger: **All Pages**
5. If using consent management: Add a trigger condition for ad_storage consent

### Step 3: Implement Conversion Events

Fire conversion-specific events when users complete valuable actions:

**Purchase Event**:

```html
<script>
  window.SpotifyAdsAnalytics = window.SpotifyAdsAnalytics || {};
  window.SpotifyAdsAnalytics.pixel = window.SpotifyAdsAnalytics.pixel || [];
  window.SpotifyAdsAnalytics.pixel.push({
    pixelId: 'YOUR_PIXEL_ID',
    type: 'purchase',
    value: 129.98,
    currency: 'USD',
    orderId: 'ORD-2024-12345'
  });
</script>
```

**Lead/Signup Event**:

```html
<script>
  window.SpotifyAdsAnalytics = window.SpotifyAdsAnalytics || {};
  window.SpotifyAdsAnalytics.pixel = window.SpotifyAdsAnalytics.pixel || [];
  window.SpotifyAdsAnalytics.pixel.push({
    pixelId: 'YOUR_PIXEL_ID',
    type: 'lead',
    value: 50.00,
    currency: 'USD'
  });
</script>
```

**Add to Cart Event**:

```html
<script>
  window.SpotifyAdsAnalytics = window.SpotifyAdsAnalytics || {};
  window.SpotifyAdsAnalytics.pixel = window.SpotifyAdsAnalytics.pixel || [];
  window.SpotifyAdsAnalytics.pixel.push({
    pixelId: 'YOUR_PIXEL_ID',
    type: 'addtocart',
    value: 49.99,
    currency: 'USD'
  });
</script>
```

**GTM Data Layer Integration**:

```javascript
// Push purchase data to data layer
dataLayer.push({
  'event': 'spotify_purchase',
  'transactionRevenue': 129.98,
  'transactionCurrency': 'USD',
  'transactionId': 'ORD-2024-12345'
});
```

In GTM, create a Custom HTML tag with dynamic variables:
```html
<script>
  window.SpotifyAdsAnalytics = window.SpotifyAdsAnalytics || {};
  window.SpotifyAdsAnalytics.pixel = window.SpotifyAdsAnalytics.pixel || [];
  window.SpotifyAdsAnalytics.pixel.push({
    pixelId: 'YOUR_PIXEL_ID',
    type: 'purchase',
    value: {{DLV - Transaction Revenue}},
    currency: '{{DLV - Transaction Currency}}',
    orderId: '{{DLV - Transaction ID}}'
  });
</script>
```

### Step 4: Set Up UTM Tracking for Companion Banners

Configure UTM parameters on all Spotify campaign landing page URLs:

```
https://yoursite.com/landing-page
  ?utm_source=spotify
  &utm_medium=audio
  &utm_campaign=summer_promo_2024
  &utm_content=30s_voiceover_a
  &utm_term=hip_hop_25_34
```

**UTM Naming Convention**:

| Parameter | Convention | Example |
|-----------|-----------|---------|
| utm_source | Always `spotify` | spotify |
| utm_medium | Ad format | audio, video, podcast |
| utm_campaign | Campaign name (lowercase, underscores) | summer_promo_2024 |
| utm_content | Creative variant | 30s_voiceover_a |
| utm_term | Targeting segment | hip_hop_25_34 |

This allows GA4 or other analytics tools to attribute Spotify-driven traffic even without the Spotify Pixel.

### Step 5: Configure Promo Code Tracking

For podcast and audio ads with call-to-action promo codes:

1. Create unique promo codes per campaign or creative variant:
   - Campaign-level: `SPOTIFY20` (20% off, Spotify campaign)
   - Creative-level: `SPOTPOD30A` (podcast, 30s, variant A)

2. Implement promo code tracking in your checkout flow:

```javascript
// On checkout, capture the promo code
const promoCode = document.getElementById('promo-code-input').value;

// Send to your analytics/attribution system
if (promoCode.toLowerCase().startsWith('spot')) {
  // Track as Spotify-attributed conversion
  dataLayer.push({
    'event': 'spotify_promo_redemption',
    'promoCode': promoCode,
    'orderValue': orderTotal,
    'orderId': orderId
  });
}
```

3. Build a tracking spreadsheet to reconcile promo code redemptions with Spotify campaign spend

### Step 6: Configure Conversion Events in Ad Studio

1. In Spotify Ad Studio, navigate to **Measurement** > **Conversions**
2. Click **Create Conversion Event**
3. For each event:
   - **Name**: Descriptive (e.g., "Purchase - Complete")
   - **Event Type**: Select matching type (Purchase, Lead, Add to Cart, Custom)
   - **Attribution Window**: 14 days (recommended for audio)
   - **Optimization**: Enable for primary conversion events

4. Associate conversion events with campaigns:
   - In campaign settings, select which conversion events to track
   - Choose a primary conversion for bid optimization (if using automated bidding)

## Verification and QA

### Browser Developer Tools

1. Open Chrome DevTools > Network tab
2. Filter for `pixel.spotify.com`
3. Navigate through your website
4. Verify:
   - Pageview events fire on every page
   - Conversion events fire only on appropriate pages/actions
   - Parameters (value, currency, orderId) are populated
   - HTTP response is 200 (successful)

**Expected Request Format**:
```
https://pixel.spotify.com/v1/event?
  pixelId=YOUR_PIXEL_ID
  &type=purchase
  &value=129.98
  &currency=USD
  &orderId=ORD-2024-12345
```

### Ad Studio Verification

1. In Spotify Ad Studio, go to **Measurement** > **Spotify Pixel**
2. Check pixel status: should show "Active" with recent activity
3. Navigate to **Conversions** to verify test events appear
4. Allow 24-48 hours for initial data to appear in reporting

### UTM Verification

1. Click a test companion banner or landing page URL
2. In GA4 Real-Time report, verify:
   - Session source shows "spotify"
   - Medium shows "audio" (or your configured medium)
   - Campaign name matches your UTM campaign parameter

### Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Pixel shows "Inactive" | Script not loading or blocked | Check script URL, ad blocker, CSP headers |
| No conversion events | Event code not firing | Verify trigger conditions in GTM |
| Revenue shows $0 | Value parameter missing | Check data layer variable, ensure numeric type |
| No listen-through conversions | Cookie blocked by ITP/ad blocker | Expected for Safari/Firefox; use UTM attribution as supplementary |
| UTM not appearing in GA4 | Missing parameters or redirect stripping | Test landing page URL directly, check for redirect chains |

## Deployment Artifacts

- **Pixel ID**: Central reference for all tracking
- **Tracking plan**: Pageview and conversion events with parameters
- **GTM container documentation**: Tags, triggers, variables, and version history
- **UTM naming convention**: Document for consistent campaign tracking across platforms
- **Promo code inventory**: Codes, associated campaigns, and redemption tracking method
- **Creative specifications**: Audio files, companion banners, and landing page URLs per campaign
- **Attribution window settings**: Listen-through and click-through windows with rationale
- **Measurement reconciliation process**: How to combine pixel data, UTM data, and promo code data for holistic reporting

## Linked Runbooks

- [Install or Embed Tag or SDK](doc:spotify-ads/setup/install) -- Pixel deployment methods
- [Event Tracking](doc:spotify-ads/setup/track-events) -- Conversion event configuration
- [Data Layer Setup](doc:spotify-ads/setup/data-layer) -- Data layer for conversion parameters
- [Cross-Domain Tracking](doc:spotify-ads/setup/cross-domain) -- Multi-domain pixel configuration
- [Server-Side vs Client-Side](doc:spotify-ads/setup/server-side) -- Client-side pixel limitations for audio ads

## Change Log and Owners

- Document who manages the Spotify Ad Studio account and pixel configuration
- Track creative uploads and approval statuses
- Record promo code allocations per campaign
- Maintain UTM naming convention updates
- Review monthly: pixel health, conversion volumes, attribution coverage gaps
