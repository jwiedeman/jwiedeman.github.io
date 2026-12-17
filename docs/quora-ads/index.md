---
title: Quora Ads
summary: Technical guide to Quora Pixel (qp) installation, conversion tracking, question targeting, audience creation, and Quora Ads API integration.
status: imported
---

## How Quora Tracking Works

Quora uses a JavaScript pixel (`qp`) to track user behavior on advertiser websites and attribute conversions back to Quora ad interactions. The tracking architecture works as follows:

1. A user sees or clicks a Quora ad (text ad, image ad, promoted answer, or lead gen form)
2. On click, Quora's redirect server appends a `qclid` (Quora Click ID) parameter to the destination URL
3. The Quora Pixel JavaScript loads on the advertiser's landing page, reads the `qclid` parameter, and stores it in a first-party cookie (`quora_click_id`)
4. The pixel fires a `ViewContent` event on each page load
5. When the user completes a conversion action, the pixel fires the appropriate event to `q.quora.com`
6. Quora matches the conversion to the original ad interaction using the click ID

The pixel communicates with `q.quora.com` via image beacons and XHR requests. It collects page URL, referrer, `qclid`, browser fingerprint data, and event-specific parameters. View-through attribution uses a cookie set during ad impression to identify users who saw but did not click an ad.

---

## Installing the Quora Pixel

Place the base pixel code in the `<head>` of every page. Get your pixel ID from Quora Ads Manager under Pixels & Conversions.

```html
<!-- Quora Pixel - Base Code -->
<script>
  !function(q,e,v,n,t,s){if(q.qp) return; n=q.qp=function(){n.qp?n.qp.apply(n,arguments):n.queue.push(arguments)};
  n.queue=[];t=document.createElement(e);t.async=!0;t.src=v;s=document.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window,'script','https://a.quora.com/qevt/event.js');

  qp('init', 'YOUR_PIXEL_ID');
  qp('track', 'ViewContent');
</script>
<noscript>
  <img height="1" width="1" style="display:none"
    src="https://q.quora.com/tr?id=YOUR_PIXEL_ID&ev=ViewContent&noscript=1"/>
</noscript>
```

### Verification

1. Open DevTools > Network tab and filter for `q.quora.com` or `a.quora.com`
2. Confirm a request fires on page load with `ev=ViewContent`
3. In Quora Ads Manager, go to Pixels & Conversions > Pixel to check the status
4. Install the Quora Pixel Helper Chrome extension for debugging (shows events firing in real time)

---

## Conversion Tracking

Fire conversion events by calling `qp('track', 'EventName')` after the base pixel has initialized.

### Standard Events

```html
<script>
  // Generic conversion (catch-all)
  qp('track', 'Generic');

  // Purchase with revenue
  qp('track', 'Purchase', {
    value: 89.99,
    currency: 'USD'
  });

  // Lead form submission
  qp('track', 'GenerateLead');

  // Registration / Sign up
  qp('track', 'CompleteRegistration');

  // Add to cart
  qp('track', 'AddToCart', {
    value: 49.99,
    currency: 'USD'
  });

  // App install
  qp('track', 'AppInstall');

  // Add payment info
  qp('track', 'AddPaymentInfo');

  // Initiate checkout
  qp('track', 'InitiateCheckout', {
    value: 149.99,
    currency: 'USD'
  });

  // Search performed
  qp('track', 'Search');
</script>
```

### Custom Events

Quora does not support arbitrary custom event names. You must use one of the predefined event types listed above. If you need to track an action that does not map to a standard event, use `Generic` and differentiate by the page URL where the event fires.

### Configuring Conversions in Ads Manager

1. Navigate to Pixels & Conversions > Conversions in the Ads Manager
2. Click "Create Conversion"
3. Select the event type (must match the event name in your pixel code)
4. Optionally filter by URL rule (useful when using `Generic` on different pages)
5. Set the attribution window:
   - Click-through: 1, 7, 14, or 28 days (default 28)
   - View-through: 1 or 7 days (default 1)
6. Choose counting: "Every" for revenue events, "One per user" for leads

---

## Audience and Retargeting

### Question Targeting

Quora's unique targeting capability. Target specific questions where your ads appear alongside answers:

1. In campaign creation, select "Question Targeting" under targeting options
2. Search for questions by keyword or paste specific question URLs
3. Your ad appears on the question page when targeted users view it
4. Combine question targeting with audience exclusions to avoid showing to existing customers

Questions can be targeted individually or in bulk (paste up to 1,000 question URLs).

### Topic Targeting

Target users reading content under specific Quora topics:

- Topics are hierarchical (e.g., "Machine Learning" is under "Artificial Intelligence" which is under "Technology")
- Selecting a parent topic does not automatically include child topics
- Combine multiple topics for broader reach or use single topics for precision

### Pixel-Based Retargeting Audiences

Create audiences from pixel data:

1. In Ads Manager, go to Audiences > Create Audience
2. Select "Website Traffic"
3. Define rules:
   - All website visitors
   - Visitors to specific URLs (contains, equals, starts with)
   - Visitors who fired specific events
4. Set lookback window (1-180 days)
5. Minimum audience size: 100 matched users (lower than most platforms)

### List Match Audiences

Upload first-party data for matching:

```
# CSV format - one identifier per row
# Supported: email addresses (plain text or SHA-256 hashed)
# Minimum list size: 100 rows for matching
```

Upload in Ads Manager under Audiences > Create Audience > List Match.

### Lookalike Audiences

Create audiences similar to a seed audience:

1. Select a seed audience (website visitors, converters, or uploaded list)
2. Choose the target country
3. Select similarity level: 1% (most similar) to 10% (broadest reach)
4. Lookalike audiences update dynamically as the seed audience changes

---

## Server-Side / Quora Ads API Integration

### Quora Conversions API

Send conversions server-side for cases where the pixel cannot fire (offline sales, phone orders, CRM events):

```bash
# Server-side conversion event
curl -X POST 'https://ads-api.quora.com/v1/conversions' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_API_TOKEN' \
  -d '{
    "data": [{
      "event_name": "Purchase",
      "event_time": "2026-03-01T12:00:00Z",
      "action_source": "server",
      "user_data": {
        "em": ["a1b2c3d4e5f6..."],
        "client_ip_address": "203.0.113.50",
        "client_user_agent": "Mozilla/5.0...",
        "click_id": "qclid_value_here"
      },
      "custom_data": {
        "value": 199.99,
        "currency": "USD"
      }
    }]
  }'
```

The `em` field accepts an array of SHA-256 hashed email addresses (lowercase, trimmed before hashing). Including `click_id` enables click-through attribution; without it, matching falls back to probabilistic methods using IP and user agent.

### Quora Ads Management API

```bash
# Authentication - Get access token
curl -X POST 'https://ads-api.quora.com/v1/oauth/token' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'grant_type=client_credentials&client_id=YOUR_CLIENT_ID&client_secret=YOUR_CLIENT_SECRET'

# List campaigns
curl -X GET 'https://ads-api.quora.com/v1/adaccounts/YOUR_AD_ACCOUNT_ID/campaigns' \
  -H 'Authorization: Bearer YOUR_ACCESS_TOKEN'

# Get campaign performance
curl -X GET 'https://ads-api.quora.com/v1/adaccounts/YOUR_AD_ACCOUNT_ID/reports?start_date=2026-03-01&end_date=2026-03-31&granularity=DAY&dimensions=campaign_id&metrics=impressions,clicks,conversions,spend' \
  -H 'Authorization: Bearer YOUR_ACCESS_TOKEN'
```

### API Rate Limits

- 200 requests per minute per access token
- Report queries may take 10-30 seconds for large date ranges
- Implement exponential backoff on 429 (rate limit) responses

---

## Common Issues

### Pixel Not Detected

- Verify the pixel ID matches your Ads Manager account exactly
- Confirm `event.js` loads from `a.quora.com` (check for CSP blocks or ad blocker interference)
- The `init` call must come before any `track` calls
- Use the Quora Pixel Helper Chrome extension to diagnose loading issues

### qclid Parameter Missing

- Some URL shorteners, redirect chains, or CMS platforms strip query parameters
- SPAs using client-side routing may lose the `qclid` on navigation. Capture it on initial page load:

```javascript
// Capture qclid before SPA router takes over
const params = new URLSearchParams(window.location.search);
const qclid = params.get('qclid');
if (qclid) {
  sessionStorage.setItem('qclid', qclid);
}
```

### Low Conversion Volume

- Quora's audience is smaller than Google or Meta. Expect lower absolute conversion numbers
- Broaden targeting (add more questions/topics) if volume is too low for optimization
- Consider using `Generic` events for micro-conversions to give the algorithm more signal

### Promoted Answers Not Delivering

- Promoted answers require an existing answer on the question (you cannot create the answer through the ads interface)
- The answer must be from a Quora profile linked to your ads account
- Answers with downvotes or content policy violations will not be promoted

### Content Security Policy

```
script-src: a.quora.com
img-src: q.quora.com
connect-src: q.quora.com a.quora.com
```

---

## Platform-Specific Considerations

**Question Targeting Strategy**: The most effective approach is to target competitor comparison questions (e.g., "What is better, X or Y?") and problem-solving questions that your product addresses. Build question lists by searching Quora manually and extracting URLs. Refresh question lists monthly as new relevant questions are posted.

**Promoted Answers vs Standard Ads**: Promoted answers have higher engagement rates (3-5x typical CTR) but require maintaining genuine, helpful Quora answers. The answer quality directly affects ad performance. Quora may disapprove promotions of low-quality or overly promotional answers.

**Pixel and Conversions API Deduplication**: When using both the client-side pixel and server-side Conversions API, Quora deduplicates based on event name, timestamp (within a 10-minute window), and user matching. Include the same `click_id` in both to ensure proper deduplication.

**B2B Targeting Without Job Titles**: Unlike LinkedIn, Quora does not offer job title or company targeting. Instead, reach B2B audiences by targeting professional topics (e.g., "Enterprise Software," "SaaS," "Business Strategy") and questions that decision-makers ask.

**Audience Size Minimums**: Quora has a 100-user minimum for retargeting audiences, significantly lower than most platforms (Meta requires 1,000+). This makes Quora viable for smaller advertisers or niche B2B campaigns with limited website traffic.
