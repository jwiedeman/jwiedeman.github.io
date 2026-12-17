---
title: Plan the implementation
summary: How to implement Quora Ads tracking with Quora Pixel and Conversions API.
status: imported
order: 1
---

Quora Ads reaches users in a unique moment: they are actively asking questions and researching answers. This intent-rich environment means conversion tracking accuracy has a direct impact on campaign efficiency because the platform can identify which questions, topics, and audience segments drive actual business outcomes. The Quora Pixel captures on-site behavior, and the optional Conversions API provides server-side redundancy. Without accurate conversion data, Quora's bidding algorithm cannot distinguish between curiosity clicks and purchase-intent traffic.

## Why Proper Implementation Matters

### Question-Level Attribution

Quora's unique targeting model includes:

- **Question targeting**: Ads appear alongside specific questions (e.g., "What is the best CRM for small businesses?")
- **Topic targeting**: Ads appear on all questions within a topic category
- **Interest targeting**: Based on users' reading and engagement history
- **Keyword targeting**: Questions containing specific keywords

Conversion data feeds back into each of these targeting layers. When the pixel correctly attributes a conversion to a specific question or topic, the algorithm learns which intent signals predict purchases. Without this feedback loop, all targeting options perform equally poorly.

### What Fails Without Proper Tracking

- **Automated bidding** (Target CPA, Maximize Conversions) runs without optimization signal
- **Audience retargeting** cannot build website visitor lists for re-engagement
- **Lookalike audiences** have no seed data to expand from
- **Question-level reporting** shows clicks and spend but no conversion data for ROI analysis
- **A/B testing** of ad copy and targeting cannot determine which variants drive actual outcomes

### Browser Privacy Impact

Quora's audience is disproportionately on desktop browsers where ad blockers are common (tech-savvy, research-oriented users). The Quora Pixel is blocked by:

- uBlock Origin and similar content blockers
- Brave browser's built-in shields
- Firefox Enhanced Tracking Protection (strict mode)

Server-side Conversions API implementation provides a fallback for these users.

## Pre-Implementation Planning

### Access and Permissions

**Quora Ads Manager**:
1. Sign in at `quoraads.com` or `ads.quora.com`
2. Request Admin or Advertiser access to the ad account
3. For agencies: Accept invitation from the client's ad account

**Required Access**:

| Platform | Role | Purpose |
|----------|------|---------|
| Quora Ads Manager | Admin | Pixel creation, conversion setup, audience management |
| Google Tag Manager | Publish | Deploy pixel tags |
| Server environment | Deploy | Conversions API endpoint (optional) |

**Key Identifiers**:
- **Pixel ID**: Found in Quora Ads Manager > Quora Pixel > Setup (format: alphanumeric string)
- **Account ID**: In Ads Manager > Account Settings
- **API Token**: Generated in Ads Manager > Conversions API settings

### Conversion Event Planning

Quora supports these standard event types:

| Event | Use Case | Key Parameters |
|-------|----------|----------------|
| Generic | Any page visit (base tracking) | None required |
| Purchase | E-commerce transactions | `value`, `currency` |
| GenerateLead | Form submissions | `value` |
| CompleteRegistration | Account signups | None |
| AddToCart | Shopping cart additions | `value`, `currency` |
| Search | Site search actions | None |
| Custom | Any other trackable action | Custom parameters |

**Attribution Windows** (configure in Ads Manager):
- Click attribution: 7, 14, or 28 days (default: 28 days)
- View attribution: 1, 7, or 14 days (default: 7 days)
- Conversion window: Applies to all events uniformly

### Audience Strategy

Plan these audiences before deploying the pixel:

| Audience | Pixel Requirement | Use |
|----------|------------------|-----|
| All site visitors | Base pixel on all pages | Broad retargeting |
| Product page viewers | Event pixel on product pages | Mid-funnel retargeting |
| Cart abandoners | Event pixel on cart + exclusion of purchasers | High-intent retargeting |
| Recent purchasers | Purchase event pixel | Suppression or cross-sell |
| Lookalike (similar) | Any audience with 100+ members | Prospecting expansion |
| Email list match | Upload hashed email list | CRM-based targeting |

## Implementation Walkthrough

### Step 1: Install Quora Pixel Base Code

The base pixel goes on every page and fires a `Generic` event to track pageviews.

```html
<!-- Quora Pixel Code -->
<script>
  !function(q,e,v,n,t,s){if(q.qp) return;
  n=q.qp=function(){n.qp?n.qp.apply(n,arguments):n.queue.push(arguments)};
  n.queue=[];t=document.createElement(e);t.async=!0;t.src=v;
  s=document.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window,'script',
  'https://a.quora.com/qevt/auid.js');

  qp('init', 'YOUR_PIXEL_ID');
  qp('track', 'ViewContent');
</script>
<noscript>
  <img height="1" width="1" style="display:none"
    src="https://q.quora.com/_/ad/YOUR_PIXEL_ID/pixel?tag=ViewContent&noscript=1"/>
</noscript>
<!-- End Quora Pixel Code -->
```

**Via Google Tag Manager**:

1. Create a new **Custom HTML** tag
2. Paste the Quora Pixel code above
3. Replace `YOUR_PIXEL_ID` with your actual Pixel ID
4. Set trigger: **All Pages**
5. For consent management: Add a trigger condition requiring ad_storage consent

### Step 2: Implement Conversion Events

Fire event-specific tracking on your conversion pages:

**Purchase Event**:

```javascript
// On order confirmation page
qp('track', 'Purchase', {
  value: '129.98',
  currency: 'USD'
});
```

**Lead Generation Event**:

```javascript
// On form submission success
qp('track', 'GenerateLead', {
  value: '50.00',
  currency: 'USD'
});
```

**Registration Event**:

```javascript
// On account creation success
qp('track', 'CompleteRegistration');
```

**Add to Cart Event**:

```javascript
// On add-to-cart action
qp('track', 'AddToCart', {
  value: '49.99',
  currency: 'USD'
});
```

**Custom Event** (for non-standard conversions):

```javascript
// Example: Pricing page view (indicates purchase intent)
qp('track', 'Custom', {
  type: 'PricingPageView'
});

// Example: Demo request
qp('track', 'Custom', {
  type: 'DemoRequest',
  value: '200.00',
  currency: 'USD'
});
```

**GTM Data Layer Integration**:

```javascript
// Push conversion data to data layer
dataLayer.push({
  'event': 'purchase_complete',
  'transactionId': 'ORD-2024-12345',
  'transactionRevenue': 129.98,
  'transactionCurrency': 'USD'
});
```

In GTM, create a Custom HTML tag with:
```html
<script>
  qp('track', 'Purchase', {
    value: '{{DLV - Transaction Revenue}}',
    currency: '{{DLV - Transaction Currency}}'
  });
</script>
```

Trigger: Custom Event where Event Name equals `purchase_complete`.

### Step 3: Configure Conversions in Ads Manager

After deploying the pixel, set up conversion actions in Quora Ads Manager:

1. Navigate to **Quora Pixel** > **Conversions**
2. Click **Create Conversion**
3. For each conversion action:
   - **Name**: Descriptive (e.g., "Purchase - Complete")
   - **Event Type**: Select the matching event (Purchase, GenerateLead, etc.)
   - **Optimization**: Mark as "Primary" for events you want to optimize bids toward
   - **Value**: Static value or dynamic (from pixel parameter)

4. In campaign settings, select which conversion events to optimize for under the campaign objective.

### Step 4: Build Retargeting Audiences

1. In Ads Manager, navigate to **Audiences** > **Create Audience**
2. Select **Website Traffic**
3. Configure:
   - **Audience Name**: "All Site Visitors - 30 Days"
   - **Pixel**: Select your Quora Pixel
   - **Event**: Choose event type (ViewContent for all visitors, Purchase for buyers)
   - **Duration**: 7, 14, 30, 60, or 90 days
   - **URL Rules** (optional): Include/exclude specific URLs

**Recommended Audiences**:

```
1. All Visitors (30 days) -- broad retargeting
2. Product Page Visitors (14 days) minus Purchasers -- mid-funnel
3. Cart Viewers (7 days) minus Purchasers -- high intent
4. Purchasers (90 days) -- suppression or cross-sell
5. Blog Readers (30 days) -- content retargeting
```

### Step 5: Implement Conversions API (Optional)

For server-side tracking that bypasses ad blockers:

```python
import requests
import hashlib
import time

QUORA_API_URL = "https://ads-api.quora.com/v1/conversions"
API_TOKEN = "your_api_token"

def hash_value(value):
    """SHA-256 hash a value for enhanced matching."""
    if not value:
        return None
    return hashlib.sha256(value.lower().strip().encode()).hexdigest()

def send_quora_conversion(event_data):
    """Send a conversion event to Quora's Conversions API."""
    payload = {
        "data": [{
            "event_name": event_data["event_name"],
            "event_time": int(time.time()),
            "event_id": event_data["event_id"],
            "action_source": "web",
            "event_source_url": event_data["page_url"],
            "user_data": {
                "em": hash_value(event_data.get("email")),
                "client_ip_address": event_data.get("ip"),
                "client_user_agent": event_data.get("user_agent")
            },
            "custom_data": {
                "value": event_data.get("value"),
                "currency": event_data.get("currency", "USD")
            }
        }]
    }

    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }

    response = requests.post(QUORA_API_URL, json=payload, headers=headers)
    return response.json()

# Example usage
send_quora_conversion({
    "event_name": "Purchase",
    "event_id": "purchase_ORD-2024-12345",
    "page_url": "https://yoursite.com/order-confirmation",
    "email": "customer@example.com",
    "ip": "203.0.113.1",
    "user_agent": "Mozilla/5.0...",
    "value": 129.98,
    "currency": "USD"
})
```

### Step 6: Upload Customer Lists for Targeting

For CRM-based targeting on Quora:

1. Navigate to **Audiences** > **Create Audience** > **Customer List**
2. Upload a CSV with hashed emails (SHA-256)
3. Minimum audience size: 100 matched users
4. Use for:
   - Targeting existing customers with upsell messaging
   - Suppressing existing customers from prospecting campaigns
   - Seeding lookalike (similar) audiences

## Verification and QA

### Quora Pixel Helper

Install the **Quora Pixel Helper** Chrome extension:
1. Navigate through your site's conversion funnel
2. Click the extension icon on each page
3. Verify:
   - Pixel ID is correct
   - Base event (`ViewContent`) fires on every page
   - Conversion events fire only on appropriate pages
   - Parameters (`value`, `currency`) are populated correctly
   - No errors or duplicate fires

### Ads Manager Event Validation

1. In Quora Ads Manager, go to **Quora Pixel** > **Event History**
2. Filter by event type and date range
3. Verify:
   - Events appear within minutes of pixel fires
   - Event counts match your test conversions
   - Conversion values are correct
   - No unexpected duplicate events

### Network Tab Debugging

1. Open Chrome DevTools > Network tab
2. Filter for `quora.com` or `qevt`
3. Complete a conversion action
4. Verify the pixel request includes:
   - Correct event type
   - Value and currency parameters
   - Pixel ID matches your account

### Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Pixel not firing | Ad blocker or consent gate | Disable ad blocker for testing, check CMP config |
| No conversions in dashboard | Wrong pixel ID or event type | Verify pixel ID, check event name spelling |
| Revenue shows $0 | Value parameter missing or wrong format | Ensure value is a string, check data layer variable |
| Audience not populating | Pixel fires but no URL match | Check audience URL filter rules |
| Duplicate events | Pixel fires twice on same page | Check for duplicate tag instances in GTM |

## Deployment Artifacts

- **Pixel ID**: Central reference for all tag deployments
- **Tracking plan**: Events, parameters, and trigger conditions
- **GTM container documentation**: Tags, triggers, variables, and publish history
- **Conversion definitions**: Names, event types, optimization settings in Ads Manager
- **Audience definitions**: Names, event sources, durations, and URL filters
- **CAPI credentials** (if applicable): API token, endpoint, and payload format
- **Customer list hashing**: Process for SHA-256 hashing email lists before upload
- **Attribution windows**: Click and view windows with rationale

## Linked Runbooks

- [Install or Embed Tag or SDK](doc:quora-ads/setup/install) -- Pixel deployment methods
- [Event Tracking](doc:quora-ads/setup/track-events) -- Conversion event configuration
- [Data Layer Setup](doc:quora-ads/setup/data-layer) -- Data layer for conversion parameters
- [Cross-Domain Tracking](doc:quora-ads/setup/cross-domain) -- Multi-domain pixel configuration
- [Server-Side vs Client-Side](doc:quora-ads/setup/server-side) -- Pixel vs. Conversions API tradeoffs

## Change Log and Owners

- Document who manages the Quora Ads account and pixel configuration
- Track conversion event additions and modifications with dates
- Record audience definition changes and membership duration updates
- Maintain attribution window settings with change rationale
- Review monthly: pixel health, conversion volumes, audience sizes
