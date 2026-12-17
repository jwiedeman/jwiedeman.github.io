---
title: Events and parameters
summary: How to implement Meta Pixel standard events, custom conversions, and Conversions API (CAPI) for Facebook and Instagram ad optimization.
status: imported
---

## Overview

Meta Ads (Facebook and Instagram) uses two primary tracking mechanisms: the Meta Pixel for browser-based tracking and the Conversions API (CAPI) for server-side tracking. The recommended approach is to implement both for redundancy and improved data quality. Meta's event measurement system powers campaign optimization, audience building, and attribution across Facebook, Instagram, Messenger, and the Audience Network.

## Standard Events

Meta provides 17 standard events optimized for ads delivery and conversion optimization:

### Ecommerce Events
- **Purchase** - Completed purchase (required for catalog sales)
- **AddToCart** - Product added to shopping cart
- **AddToWishlist** - Product added to wishlist
- **InitiateCheckout** - Checkout process started
- **AddPaymentInfo** - Payment information added during checkout

### Lead Generation Events
- **Lead** - Lead form submission or contact request
- **CompleteRegistration** - Account registration or signup completion
- **Contact** - Contact via phone, SMS, email, or chat
- **SubmitApplication** - Application submission (jobs, credit, etc.)
- **Schedule** - Appointment or event scheduled

### Engagement Events
- **ViewContent** - Key content or product page viewed
- **Search** - Site search performed
- **FindLocation** - Store location search
- **Subscribe** - Paid or recurring subscription started
- **StartTrial** - Free trial started

### Custom Events
- **CustomizeProduct** - Product customization (color, size, engraving)
- **Donate** - Donation made to organization

### PageView
- **PageView** - Automatically tracked page view (fired by base pixel)

## Custom Events

### Creating Custom Events

Beyond standard events, create custom events for business-specific actions:

```javascript
// Custom event example
fbq('trackCustom', 'ProductComparison', {
  products_compared: 3,
  category: 'electronics',
  user_type: 'returning'
});
```

### Custom Event Parameters

Add custom parameters to any event:

```javascript
fbq('track', 'Lead', {
  // Standard parameters
  value: 25.00,
  currency: 'USD',
  // Custom parameters
  lead_source: 'webinar',
  lead_score: 85,
  product_interest: 'enterprise_plan',
  company_size: '50-200'
});
```

### Event Naming Conventions

**Best practices:**
- Use PascalCase for custom events (e.g., ProductComparison)
- Keep names concise and descriptive
- Limit to 50 custom events per pixel
- Document custom events and their purpose

## Ecommerce Events

### Purchase Event

Complete purchase tracking with product details:

```javascript
fbq('track', 'Purchase', {
  value: 149.99,
  currency: 'USD',
  content_ids: ['SKU_123', 'SKU_456'],
  content_type: 'product',
  contents: [
    {
      id: 'SKU_123',
      quantity: 1,
      item_price: 99.99
    },
    {
      id: 'SKU_456',
      quantity: 2,
      item_price: 25.00
    }
  ],
  num_items: 3
});
```

### Add to Cart

Track cart additions for catalog sales optimization:

```javascript
fbq('track', 'AddToCart', {
  value: 99.99,
  currency: 'USD',
  content_ids: ['SKU_123'],
  content_name: 'Blue Widget Premium',
  content_type: 'product',
  content_category: 'Widgets',
  contents: [
    {
      id: 'SKU_123',
      quantity: 1,
      item_price: 99.99
    }
  ]
});
```

### Checkout Funnel

Track the complete checkout process:

```javascript
// Initiate Checkout
fbq('track', 'InitiateCheckout', {
  value: 149.99,
  currency: 'USD',
  content_ids: ['SKU_123', 'SKU_456'],
  content_type: 'product',
  num_items: 3
});

// Add Payment Info
fbq('track', 'AddPaymentInfo', {
  value: 149.99,
  currency: 'USD',
  content_category: 'Widgets'
});

// Purchase (final conversion)
fbq('track', 'Purchase', {
  value: 149.99,
  currency: 'USD',
  transaction_id: 'ORDER_12345',  // Required for deduplication
  content_ids: ['SKU_123', 'SKU_456'],
  content_type: 'product'
});
```

### Dynamic Ads Parameters

For catalog sales and dynamic product ads, include:

```javascript
fbq('track', 'ViewContent', {
  content_ids: ['SKU_123'],
  content_type: 'product',
  content_name: 'Blue Widget Premium',
  content_category: 'Widgets/Premium',
  value: 99.99,
  currency: 'USD'
});
```

**Required parameters for catalog sales:**
- `content_ids` - Array of product IDs matching catalog
- `content_type` - 'product' or 'product_group'
- `value` - Product price
- `currency` - 3-letter ISO currency code

## Conversion Tracking

### Implementation Methods

#### 1. Meta Pixel (Browser-Side)

Standard JavaScript implementation:

```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript>
  <img height="1" width="1" style="display:none"
       src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"/>
</noscript>

<!-- Event Tracking -->
<script>
fbq('track', 'Purchase', {
  value: 99.99,
  currency: 'USD',
  transaction_id: 'ORDER_12345'
});
</script>
```

#### 2. Google Tag Manager

Deploy Meta Pixel via GTM:

- **Tag Type:** Custom HTML
- **Tag Code:** Meta Pixel base code
- **Trigger:** All Pages (for initialization)

For events, use Custom HTML tags or Facebook Pixel tag template:

```javascript
// GTM dataLayer push
dataLayer.push({
  'event': 'purchase',
  'transaction_id': 'ORDER_12345',
  'value': 99.99,
  'currency': 'USD'
});

// Corresponding GTM tag
fbq('track', 'Purchase', {
  value: {{DL - Transaction Value}},
  currency: {{DL - Currency}},
  transaction_id: {{DL - Transaction ID}}
});
```

#### 3. Conversions API (Server-Side)

Implement CAPI for browser-independent tracking:

```javascript
// Node.js example
const bizSdk = require('facebook-nodejs-business-sdk');
const ServerEvent = bizSdk.ServerEvent;
const EventRequest = bizSdk.EventRequest;
const UserData = bizSdk.UserData;
const CustomData = bizSdk.CustomData;

const access_token = 'YOUR_ACCESS_TOKEN';
const pixel_id = 'YOUR_PIXEL_ID';

// Create user data
const userData = new UserData()
  .setEmail('user@example.com')  // Will be hashed automatically
  .setPhone('+15551234567')
  .setClientIpAddress('192.168.1.1')
  .setClientUserAgent('Mozilla/5.0...')
  .setFbc('fb.1.1596403881668.IwAR...')  // _fbc cookie
  .setFbp('fb.1.1596403881668.1234567890');  // _fbp cookie

// Create custom data
const customData = new CustomData()
  .setValue(99.99)
  .setCurrency('USD')
  .setContentIds(['SKU_123'])
  .setContentType('product');

// Create server event
const serverEvent = new ServerEvent()
  .setEventName('Purchase')
  .setEventTime(Math.floor(Date.now() / 1000))
  .setUserData(userData)
  .setCustomData(customData)
  .setEventSourceUrl('https://example.com/checkout/success')
  .setActionSource('website');

// Send event
const eventsData = [serverEvent];
const eventRequest = new EventRequest(access_token, pixel_id)
  .setEvents(eventsData);

eventRequest.execute()
  .then(response => {
    console.log('Event sent successfully:', response);
  })
  .catch(error => {
    console.error('Error sending event:', error);
  });
```

#### 4. Partner Integrations

Connect via official Meta partners:
- **Shopify** - Automatic pixel and CAPI integration
- **WooCommerce** - Official Meta for WooCommerce plugin
- **Magento** - Meta Business Extension
- **Salesforce** - CRM sync for lead events
- **Segment** - CDP integration for unified tracking

### Advanced Matching

Improve event matching with user information:

```javascript
// Automatic Advanced Matching (recommended)
fbq('init', 'YOUR_PIXEL_ID', {
  em: 'user@example.com',  // Will be hashed
  fn: 'john',
  ln: 'doe',
  ph: '15551234567',
  ct: 'san francisco',
  st: 'ca',
  zp: '94102',
  country: 'us'
});

// Or manual hashing (if needed)
fbq('init', 'YOUR_PIXEL_ID', {
  em: 'f660ab912ec121d1b1e928a0bb4bc61b15f5ad44d5efdc4e1c92a25e99b8e44a'
});
```

### Event Deduplication

Prevent duplicate events when using Pixel + CAPI:

```javascript
// Browser-side with event_id
fbq('track', 'Purchase', {
  value: 99.99,
  currency: 'USD'
}, {
  eventID: 'ORDER_12345_1234567890'  // Unique event ID
});

// Server-side with matching event_id
const serverEvent = new ServerEvent()
  .setEventName('Purchase')
  .setEventId('ORDER_12345_1234567890')  // Same ID
  .setEventTime(1234567890)
  .setUserData(userData)
  .setCustomData(customData);
```

**Best practices:**
- Use combination of transaction ID + timestamp
- Keep event ID consistent across Pixel and CAPI
- Event IDs expire after 48 hours
- Maximum 50 characters

## Offline Conversions

### Upload Methods

#### 1. Offline Events Manager UI

Manual CSV upload via Events Manager:

**Required fields:**
- `event_name` - Standard or custom event name
- `event_time` - Unix timestamp or ISO 8601 format
- `email`, `phone`, or other identifier
- `value` and `currency` (for purchases)

**CSV example:**
```csv
email,phone,event_name,event_time,value,currency
user@example.com,15551234567,Purchase,2025-01-15T10:30:00Z,99.99,USD
customer@example.com,,Lead,2025-01-15T14:20:00Z,25.00,USD
```

#### 2. Offline Conversions API

Automate uploads programmatically:

```python
from facebook_business.adobjects.offlineeventupload import OfflineEventUpload
from facebook_business.adobjects.offlineevent import OfflineEvent
from facebook_business.api import FacebookAdsApi

FacebookAdsApi.init(access_token='YOUR_ACCESS_TOKEN')

# Create offline event set (one-time)
offline_event_set_id = 'YOUR_EVENT_SET_ID'

# Create events
events = []
event = OfflineEvent()
event[OfflineEvent.Field.event_name] = 'Purchase'
event[OfflineEvent.Field.event_time] = 1640000000
event[OfflineEvent.Field.email] = 'user@example.com'  # Will be hashed
event[OfflineEvent.Field.phone] = '15551234567'
event[OfflineEvent.Field.value] = 99.99
event[OfflineEvent.Field.currency] = 'USD'
event[OfflineEvent.Field.order_id] = 'ORDER_12345'

events.append(event)

# Upload events
upload = OfflineEventUpload(parent_id=offline_event_set_id)
upload[OfflineEventUpload.Field.data] = events
upload.remote_create()
```

#### 3. CRM Integration

Connect CRM systems for automatic offline conversion tracking:

**Supported CRMs:**
- Salesforce
- HubSpot
- Marketo
- Microsoft Dynamics

**Implementation:**
1. Install Meta lead ads integration
2. Map CRM fields to Meta parameters
3. Set up conversion events (e.g., "Opportunity Created")
4. Configure sync frequency

#### 4. Store Sales Upload

Track in-store purchases from online ads:

**Requirements:**
- Customer email or phone from in-store transaction
- POS system integration
- Transaction date, value, and currency

**Upload via:**
- Offline Events API
- Partner integrations (Square, Shopify POS, Lightspeed)

## Attribution

### Attribution Settings

Configure attribution windows in Events Manager:

#### Attribution Windows
- **1-day click** - Conversions within 1 day of ad click
- **7-day click** - Conversions within 7 days (default)
- **28-day click** - Maximum attribution window
- **1-day view** - View-through conversions within 1 day (default)
- **7-day view** - View-through within 7 days

**Configure per event:** Events Manager > Data Sources > Your Pixel > Settings > Attribution

### Attribution Models

Meta uses last-touch attribution within the attribution window:
- Last ad clicked gets 100% credit
- If no click, last ad viewed gets credit
- Attribution window determines eligibility

### Conversion Lift Studies

Measure incremental conversions via controlled experiments:

1. Navigate to **Experiments > Conversion Lift**
2. Create test and control groups
3. Run campaign for minimum 2 weeks
4. Analyze incremental conversions from test group

**Best for:**
- Brand awareness campaigns
- Always-on advertising
- Omnichannel measurement

### Meta Attribution (Deprecated)

Note: Meta Attribution tool was sunset in 2021. Current attribution options:
- Event-level attribution settings
- Aggregated Event Measurement (AEM) for iOS 14.5+
- Conversion Lift studies

## Debugging & Validation

### Meta Pixel Helper

Chrome extension for real-time pixel debugging:

1. Install **Meta Pixel Helper** extension
2. Visit page with pixel implementation
3. Click extension icon to view:
   - Pixel ID and status
   - Events fired
   - Event parameters
   - Warnings and errors

**Common issues detected:**
- Pixel not found
- Events firing incorrectly
- Missing parameters
- Duplicate pixels

### Events Manager Test Events

Test events before going live:

1. Navigate to **Events Manager > Test Events**
2. Enter test event code or browser ID
3. Generate test events on your website
4. View real-time event data in Events Manager
5. Verify parameters are correct

**Test Event Code:**
```javascript
fbq('init', 'YOUR_PIXEL_ID', {}, {
  agent: 'TEST_EVENT_CODE_12345'
});
```

### Conversions API Gateway

For CAPI implementation, use Event Match Quality score:

Navigate to **Events Manager > Conversions API Gateway** to see:
- **Event Match Quality** - 0-10 score (higher is better)
- **Events Received** - Total server events
- **Events Matched** - Events matched to users
- **Parameter quality** - Which parameters improve matching

**Improve match quality:**
- Include more user identifiers (email, phone, FBC, FBP)
- Send click IDs (fbc, fbp cookies)
- Pass client IP and user agent
- Use Advanced Matching

### Aggregated Event Measurement (iOS)

For iOS 14.5+ tracking, verify AEM setup:

1. Navigate to **Events Manager > Aggregated Event Measurement**
2. Verify domain is verified
3. Configure 8 prioritized events
4. Review events are firing correctly

### Diagnostics Tab

Check overall pixel health:

**Events Manager > Diagnostics** shows:
- Active pixels and events
- Events with errors
- Setup issues
- Recommended fixes

### Common Troubleshooting

**Events not appearing:**
- Check pixel is installed on page
- Verify pixel ID is correct
- Ensure events fire after fbq('init')
- Check browser console for JavaScript errors

**Low event match quality (CAPI):**
- Add more user identifiers
- Include FBC and FBP cookies
- Send hashed email and phone
- Pass client user agent and IP address

**Purchase value incorrect:**
- Verify value is numeric (not string)
- Check currency code is valid
- Ensure decimal separator is period (.)
- Confirm value calculation is correct

## Best Practices

### Implementation

1. **Implement both Pixel and CAPI** for maximum data quality and resilience
2. **Use event deduplication** with matching event IDs when using both
3. **Enable Automatic Advanced Matching** for better event attribution
4. **Install pixel via Google Tag Manager** for easier management
5. **Use standard events** whenever possible for optimal ad delivery

### Event Strategy

1. **Track micro-conversions** (AddToCart, ViewContent) for remarketing
2. **Prioritize Purchase events** for catalog sales campaigns
3. **Use Lead events** for lead generation campaigns
4. **Create value-optimized events** with accurate pricing
5. **Limit custom events** to 50 or fewer per pixel

### Data Quality

1. **Pass transaction_id** for all purchases to prevent duplicates
2. **Include content_ids** for dynamic ads and catalog sales
3. **Send accurate currency codes** (3-letter ISO format)
4. **Use consistent content_type** ('product' or 'product_group')
5. **Monitor Event Match Quality** score (target 6.0+)

### Privacy & Compliance

1. **Implement consent management** for GDPR/CCPA compliance
2. **Use Limited Data Use** flag for California users if needed
3. **Honor opt-outs** via Meta's privacy controls
4. **Hash PII** before sending via CAPI (automatic with SDK)
5. **Update privacy policy** to disclose Meta pixel tracking

### iOS 14.5+ Compliance

1. **Verify domain** in Business Manager
2. **Configure 8 events** in Aggregated Event Measurement
3. **Prioritize events** by business importance (Purchase = 1)
4. **Use value optimization** where possible
5. **Implement CAPI** to supplement pixel data loss

### Optimization

1. **Use Purchase event** for conversion-optimized campaigns
2. **Enable auto-advanced matching** for better attribution
3. **Implement dynamic parameters** for accurate value tracking
4. **Review attribution settings** based on sales cycle
5. **Monitor pixel health** weekly in Events Manager

### Testing

1. **Use Test Events** before deploying to production
2. **Verify with Pixel Helper** on all key pages
3. **Check Events Manager** for event activity within 20 minutes
4. **Test deduplication** by triggering same event via Pixel and CAPI
5. **Run conversion lift studies** for brand campaigns

### Reporting

1. **Break down by placement** to compare Feed vs Stories
2. **Use attribution comparisons** to understand impact of windows
3. **Monitor Event Match Quality** trends over time
4. **Review parameter quality** to improve matching
5. **Check for duplicate events** in Events Manager diagnostics
