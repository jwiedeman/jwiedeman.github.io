---
title: Integrations
summary: Integrations linking Spotify Ads with analytics platforms, attribution tools, and streaming measurement partners.
status: imported
---

Comprehensive guide to integrating Spotify Ads with analytics platforms, attribution tools, and measurement partners for audio advertising campaigns.

## Integration Inventory

### Native Spotify Integrations

**Spotify Pixel**
- Purpose: Website conversion tracking from Spotify ads
- Implementation: JavaScript pixel on website
- Tracks: Page views, conversions, custom events
- Requirements: Spotify Ad Studio account
- Benefits: Direct attribution, retargeting audiences

**Spotify Ad Studio Analytics**
- Built-in campaign reporting
- Audience insights and demographics
- Reach and frequency metrics
- Streaming context data (playlist, podcast, etc.)

**Streaming Ad Insertion (SAI)**
- Server-side ad insertion for podcasts
- Dynamic ad placement in streaming content
- Real-time campaign management
- Programmatic buying capabilities

### Analytics Platform Integrations

**Google Analytics (GA4)**
```
Integration Method: UTM parameter tracking
Setup Requirements:
- UTM parameters in Spotify Ad Studio
- GA4 property configured
- Custom campaign dimensions

Implementation:
1. Build campaign URLs with UTM codes
2. Configure custom dimensions in GA4
3. Create Spotify-specific campaign reports
4. Set up conversion tracking
```

**Adobe Analytics**
```
Integration Method: Campaign tracking codes
Setup Requirements:
- Marketing Cloud integration
- Custom eVars for Spotify campaigns
- Processing rules configured

Tracking Parameters:
- Campaign ID (eVar)
- Ad format (eVar)
- Targeting parameters (eVar)
- Conversion events (Success Events)
```

**Google Tag Manager**
```
Use Case: Centralized Spotify Pixel management
Benefits:
- Version control for pixel changes
- Conditional pixel firing
- Easy testing and debugging
- Team collaboration

Implementation:
1. Create Spotify Pixel tag in GTM
2. Configure triggers for conversion events
3. Set up variables for dynamic data
4. Test in Preview mode
5. Publish container
```

### Attribution Partners

**Nielsen Digital Ad Ratings (DAR)**
- Cross-platform reach measurement
- Demographic verification
- Deduplicated audience metrics
- Campaign effectiveness analysis

**Veritone**
- Audio content intelligence
- Ad verification and monitoring
- Brand safety for podcast ads
- Competitive intelligence

**Podscribe**
- Podcast attribution and measurement
- Conversion tracking for podcast ads
- Brand lift studies
- Custom URL tracking

**Podsights**
- Podcast attribution platform
- Pixel-based conversion tracking
- Incremental reach analysis
- Multi-touch attribution

**Chartable**
- Podcast analytics and attribution
- SmartPromos for trackable URLs
- Listener conversion tracking
- Cross-platform measurement

### CRM Integrations

**Salesforce**
```
Integration Type: Custom integration via API
Use Cases:
- Lead import from Spotify campaigns
- Campaign ROI reporting in Salesforce
- Closed-loop attribution

Implementation:
1. Set up unique promo codes per campaign
2. Track code redemptions in Salesforce
3. Link redemptions to Spotify campaigns
4. Calculate campaign ROI
```

**HubSpot**
```
Integration Method: UTM tracking + manual import
Capabilities:
- Campaign performance in HubSpot
- Lead source attribution
- Marketing attribution reports

Setup:
1. Create UTM-tagged URLs
2. Set up HubSpot tracking
3. Configure lead sources
4. Build custom reports
```

**Marketo**
```
Integration: Campaign tracking parameters
Features:
- Program-level tracking
- Lead scoring from Spotify
- Multi-touch attribution
- Revenue attribution
```

### Audio Measurement Platforms

**Nielsen Audio**
- Radio and audio measurement
- Cross-platform audience metrics
- Podcast measurement (Podcast Listener Buying Power)
- Competitive analysis

**Triton Digital**
- Streaming audio measurement
- Podcast analytics
- Ad verification
- Audience insights

**Podtrac**
- Podcast download measurement
- Geographic data
- Device/app breakdowns
- Unique audience metrics

**Podcast Ranker**
- Industry rankings
- Competitive benchmarking
- Trend analysis
- Category performance

### E-commerce Platform Integrations

**Shopify**
```
Integration: Spotify Pixel + UTM tracking
Implementation:
1. Add Spotify Pixel to theme
2. Configure conversion events
3. Set up UTM parameters
4. Track purchase conversions

Code Example (Shopify):
<!-- Add to theme.liquid -->
<script>
  !function(s,p,o,t,i,f,y){...}(window,document,'script',
    'https://pixel.byspotify.com/ping','spt');
  spt('init', 'PIXEL_ID');
  spt('track', 'PageView');
</script>

<!-- On order confirmation page -->
{% if checkout %}
<script>
  spt('track', 'Purchase', {
    value: {{ checkout.total_price | money_without_currency }},
    currency: '{{ checkout.currency }}',
    order_id: '{{ checkout.order_number }}'
  });
</script>
{% endif %}
```

**WooCommerce**
```php
// Add Spotify Pixel to WordPress
function spotify_pixel_head() {
    ?>
    <script>
      !function(s,p,o,t,i,f,y){
        // Spotify Pixel code
      }(window,document,'script',
        'https://pixel.byspotify.com/ping','spt');
      spt('init', 'YOUR_PIXEL_ID');
      spt('track', 'PageView');
    </script>
    <?php
}
add_action('wp_head', 'spotify_pixel_head');

// Track purchases
function spotify_pixel_purchase($order_id) {
    $order = wc_get_order($order_id);
    ?>
    <script>
      spt('track', 'Purchase', {
        value: <?php echo $order->get_total(); ?>,
        currency: '<?php echo $order->get_currency(); ?>',
        order_id: '<?php echo $order->get_order_number(); ?>'
      });
    </script>
    <?php
}
add_action('woocommerce_thankyou', 'spotify_pixel_purchase');
```

## Implementation Playbooks

### Spotify Pixel Integration

**Step 1: Generate Pixel ID**
```
1. Log into Spotify Ad Studio
2. Navigate to Settings > Pixel
3. Create new pixel
4. Copy pixel ID
```

**Step 2: Install Base Code**
```html
<!-- Add to <head> of all pages -->
<script>
  !function(s,p,o,t,i,f,y){
    s[i]||(s[i]=function(){
      (s[i].q=s[i].q||[]).push(arguments)
    },s[i].l=1*new Date,f=p.createElement(o),
    y=p.getElementsByTagName(o)[0],f.async=1,
    f.src=t,y.parentNode.insertBefore(f,y))
  }(window,document,'script',
    'https://pixel.byspotify.com/ping','spt');

  spt('init', 'YOUR_PIXEL_ID');
  spt('track', 'PageView');
</script>
```

**Step 3: Configure Conversion Events**
```javascript
// Lead event
spt('track', 'Lead', {
  content_name: 'Newsletter Signup',
  value: 0
});

// Add to Cart event
spt('track', 'AddToCart', {
  content_ids: ['PRODUCT_SKU'],
  content_name: 'Product Name',
  value: 29.99,
  currency: 'USD'
});

// Purchase event
spt('track', 'Purchase', {
  content_ids: ['SKU1', 'SKU2'],
  value: 99.99,
  currency: 'USD',
  transaction_id: 'ORDER_12345'
});

// Custom event
spt('track', 'CustomEvent', {
  event_name: 'App Download',
  value: 0
});
```

### Audio Attribution Setup

**Promo Code Tracking**
```
1. Create unique promo codes per campaign
2. Mention codes in audio ads
3. Track redemptions in e-commerce platform
4. Link redemptions to Spotify campaigns

Example codes:
- SPOTIFY20 (generic)
- SPOTIROCK20 (Rock playlist campaign)
- SPOTIPOD20 (Podcast campaign)
```

**Custom URL Tracking**
```
Create memorable URLs:
- yourbrand.com/spotify
- yourbrand.com/podcast
- yourbrand.com/music

Redirect to:
- Landing page with UTM parameters
- Tracking pixel for attribution
- Conversion-optimized page

URL structure:
https://yourbrand.com/landing?
  utm_source=spotify
  &utm_medium=audio
  &utm_campaign=Q1_Awareness
  &utm_content=Rock_Playlist
  &promo=SPOTIFY20
```

**Podcast Attribution Implementation**
```
1. Partner with attribution platform (Podsights, Podscribe)
2. Generate unique tracking URLs
3. Include URLs in podcast ad copy
4. Monitor conversions via platform dashboard

Example:
"Visit example.com/podcast to get 20% off"
→ Redirects to example.com?podcast_id=XYZ
→ Pixel fires, conversion tracked
```

### Brand Lift Study Setup

**Spotify Research Studies**
```
Available through Spotify Ad Studio:

Study Types:
- Brand awareness lift
- Ad recall lift
- Message association
- Purchase intent
- Favorability

Process:
1. Request study from Spotify rep
2. Define study parameters
3. Campaign runs with control/exposed groups
4. Survey deployment
5. Results analysis

Minimum Requirements:
- $20,000 minimum ad spend
- 2-week campaign minimum
- Sufficient reach for statistical significance
```

### Sequential Messaging Implementation

**Cross-Format Campaigns**
```
Strategy: Coordinate audio, video, and display ads

Example Sequence:
Week 1: Audio ads (awareness)
Week 2: Video ads (consideration)
Week 3: Display ads (conversion)

Implementation:
1. Create audiences in Spotify Ad Studio
2. Export to DSP (if programmatic)
3. Coordinate creative messaging
4. Sequential targeting setup
5. Measure incremental impact
```

## Data Activation

### Audience Targeting

**First-Party Data Targeting**
```
Spotify's targeting options:

Demographic:
- Age (18-24, 25-34, 35-44, 45-54, 55+)
- Gender (M/F/All)
- Location (Country, Region, DMA, City)

Music Preferences:
- Genre affinity (30+ genres)
- Artist affinity
- Playlist context
- Listening moment (workout, focus, party, chill)

Behavioral:
- Free vs Premium users
- Device type (mobile, desktop, smart speakers)
- Recent listeners vs power users
- Podcast listeners
```

**Lookalike Audiences**
```
Create based on:
1. Website visitors (via Spotify Pixel)
2. Customer list upload
3. Converters from past campaigns
4. Podcast show listeners

Process:
1. Upload seed audience
2. Spotify creates lookalike
3. Set similarity threshold (1-10%)
4. Target in campaigns
```

**Custom Audiences**
```
Build from:
- Pixel website visitors
- Customer email lists (hashed)
- Spotify engagement (playlist saves, artist follows)
- Podcast listeners

Audience segments:
- Recent visitors (last 30 days)
- Abandoned cart
- Past purchasers
- High-value customers
```

### Contextual Targeting

**Genre Targeting**
```
Match your brand to relevant genres:

Example alignments:
- Fitness brand → Workout, Pop, EDM
- Luxury brand → Classical, Jazz, Indie
- Youth brand → Hip-Hop, Pop, Electronic
- Wellness → Chill, Acoustic, Ambient

Implementation:
1. Select genres in Ad Studio
2. Layer with demographic targeting
3. A/B test genre performance
4. Optimize based on results
```

**Mood/Activity Targeting**
```
Target by listening context:

Moods:
- Focus/Study
- Workout/Running
- Party/Dance
- Chill/Relax
- Sleep

Activities:
- Commute
- Cooking
- Gaming
- Working

Best Practices:
- Match creative to context
- Consider time of day
- Test different moods
- Analyze conversion by context
```

**Podcast Targeting**
```
Options:
- Show-level targeting (specific podcasts)
- Genre targeting (True Crime, Business, Comedy)
- Network targeting (podcast networks)
- Audience targeting (podcast listeners)

Strategy:
1. Identify relevant shows/genres
2. Create contextual creative
3. Negotiate host-read ads (premium)
4. Track unique URLs/codes
5. Measure podcast-specific ROAS
```

## Compliance & Security

### GDPR Compliance

**Spotify Ad Platform Controls**
```
Features:
- Consent management integration
- Data processing agreements
- Right to deletion support
- Transparent data usage
- Opt-out mechanisms

Implementation:
1. Review Spotify privacy policy
2. Update your privacy policy
3. Implement consent management
4. Respect user preferences
5. Document compliance
```

**Pixel Consent Management**
```html
<!-- Wait for consent before loading pixel -->
<script>
  function loadSpotifyPixel() {
    !function(s,p,o,t,i,f,y){
      // Pixel code
    }(window,document,'script',
      'https://pixel.byspotify.com/ping','spt');

    spt('init', 'PIXEL_ID');
    spt('track', 'PageView');
  }

  // Check consent
  if (hasUserConsent('analytics')) {
    loadSpotifyPixel();
  }

  // Listen for consent changes
  window.addEventListener('consent-updated', function(e) {
    if (e.detail.analytics) {
      loadSpotifyPixel();
    }
  });
</script>
```

### CCPA Compliance

**California Privacy Controls**
```
Requirements:
- "Do Not Sell My Info" link
- Opt-out mechanism
- Privacy notice
- Data deletion requests

Spotify Features:
- User opt-out support
- Limited data use mode
- Transparent targeting
```

**Implementation**
```html
<!-- CCPA opt-out detection -->
<script>
  const uspString = navigator.uspString || '1---';
  const optedOut = uspString[2] === 'Y';

  if (!optedOut) {
    loadSpotifyPixel();
  }
</script>
```

### Data Security

**Best Practices**
```
✓ Hash PII before uploading audiences
✓ Use HTTPS for all pixel implementations
✓ Regularly audit data access
✓ Implement data retention policies
✓ Train team on privacy requirements
✓ Document data flows
✓ Conduct privacy impact assessments
```

## Measurement Framework

### Key Performance Indicators

**Awareness Metrics**
- Reach (unique listeners)
- Frequency (avg impressions per user)
- Completed listens
- Brand lift (survey-based)
- Ad recall

**Engagement Metrics**
- Click-through rate (for display/video)
- Playlist add rate
- Artist follow rate
- Podcast subscription rate

**Conversion Metrics**
- Pixel conversions
- Promo code redemptions
- Custom URL visits
- Purchase conversions
- Cost per acquisition

**Attribution Metrics**
- Last-click attribution
- Multi-touch attribution
- Incremental conversions
- View-through conversions
- Cross-device conversions

### Reporting Setup

**Spotify Ad Studio Reports**
```
Available Reports:
- Campaign summary
- Audience insights
- Creative performance
- Placement performance (music vs podcast)
- Device breakdown
- Geographic performance

Export Options:
- CSV download
- API access (enterprise)
- Scheduled reports
```

**Custom Dashboard Setup**
```
Tools:
- Google Data Studio
- Tableau
- Power BI
- Looker

Data Sources:
- Spotify Ad Studio exports
- Google Analytics
- CRM data
- Attribution platform
- E-commerce platform

Key Metrics to Track:
- Ad spend by campaign
- Reach and frequency
- Website visits from Spotify
- Conversions attributed to Spotify
- ROAS by campaign
- CPA trends
```
