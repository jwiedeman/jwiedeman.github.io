---
title: "Conversions from search"
group: "Measuring"
order: 9
summary: Configure GA4 conversion events, Google Ads import, and server-side tracking to accurately attribute leads and revenue to organic search traffic.
status: imported
---

## Why SEO Needs Its Own Conversion Tracking Strategy

SEO traffic converts differently than paid traffic. The user journey is longer, often spanning multiple sessions over days or weeks. Without proper conversion tracking configured for multi-session attribution, you will undercount SEO-driven conversions by 30-60% compared to last-click models, making organic search look far less valuable than it actually is.

Conversion tracking for SEO requires three things: correctly configured conversion events, an attribution model that credits multi-touch journeys, and enough data quality to trust the numbers when making investment decisions.

## Setting Up Conversions in GA4

### Step 1: Identify Your Conversion Events

Map your business goals to specific GA4 events:

| Business Goal | GA4 Event | Key Parameters |
|---|---|---|
| Lead generation | `generate_lead` | `value`, `currency`, `form_name` |
| Ecommerce purchase | `purchase` | `transaction_id`, `value`, `currency`, `items` |
| Account signup | `sign_up` | `method` |
| Demo request | `demo_request` (custom) | `value`, `product_interest` |
| Content engagement | `scroll` + `engagement_time` | Built-in parameters |
| File download | `file_download` | `file_name`, `file_extension`, `link_url` |

### Step 2: Mark Events as Conversions

In GA4, navigate to Admin > Events and toggle the "Mark as conversion" switch for each conversion event. Alternatively, create conversion events under Admin > Conversions > New conversion event if the event does not exist yet.

### Step 3: Assign Monetary Values

Every conversion should have a value, even non-ecommerce events. Estimate lead values by dividing revenue by lead count over a historical period. A lead generation form might be worth $50 per submission if 1 in 20 leads converts at a $1,000 deal size. Pass this value with the event:

```javascript
gtag('event', 'generate_lead', {
  value: 50.00,
  currency: 'USD',
  form_name: 'contact_page'
});
```

## Attribution Model Configuration

GA4 defaults to data-driven attribution, which uses machine learning to distribute credit across touchpoints. This is the best default for SEO because it credits organic search visits that initiate journeys even when the final conversion happens through a direct visit or branded search.

To review attribution: GA4 > Advertising > Attribution paths. Filter by "Organic Search" in any touchpoint position to see how SEO contributes across the full funnel.

For comparison, also check the Model comparison report to see how organic search credit changes across last-click, first-click, linear, and data-driven models.

## Server-Side Conversion Tracking

Client-side tracking misses 15-30% of conversions due to ad blockers, cookie consent rejection, and browser privacy features. Server-side tracking solves this by sending conversion data from your server directly to analytics and advertising platforms.

For GA4, implement the Measurement Protocol to send server-side events:

```bash
curl -X POST "https://www.google-analytics.com/mp/collect?measurement_id=G-XXXXXXX&api_secret=YOUR_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "client_id": "stored_client_id",
    "events": [{
      "name": "purchase",
      "params": {
        "transaction_id": "T12345",
        "value": 149.99,
        "currency": "USD"
      }
    }]
  }'
```

This ensures conversions from privacy-conscious users still appear in your reports.

## Importing SEO Conversions into Google Ads

If you run both SEO and Google Ads, import GA4 conversions into Google Ads to compare performance on equal footing. In Google Ads, go to Tools > Conversions > Import > Google Analytics 4 properties and select your conversion events. This gives you a unified view of cost-per-conversion across paid and organic channels.

## Conversion Tracking Audit Checklist

Run this monthly to maintain data quality:

1. Verify each conversion event fires correctly in GA4 DebugView
2. Confirm conversion counts in GA4 match backend records (within 10% tolerance)
3. Check that monetary values are accurate and in the correct currency
4. Review attribution paths for unexpected patterns (e.g., all conversions showing as "Direct")
5. Test cross-device conversion tracking by completing a conversion across phone and desktop
6. Validate that server-side events are deduplicating correctly against client-side events
