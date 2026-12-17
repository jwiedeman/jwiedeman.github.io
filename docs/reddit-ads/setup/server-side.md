---
title: Server-side or client-side
summary: Comparing Reddit Pixel browser-side tracking with Conversions API server-side implementation.
status: imported
order: 6
---

## Overview

Reddit Ads offers two primary tracking methods: client-side tracking via Reddit Pixel and server-side tracking via the Conversions API (CAPI). Understanding when to use each approach - or both - is critical for accurate attribution, privacy compliance, and future-proofing your tracking implementation.

## Client-Side Tracking (Reddit Pixel)

### How It Works

Reddit Pixel is a JavaScript tag that loads in the user's browser and sends events directly to Reddit's tracking servers.

**Flow:**
1. User visits your website
2. Browser loads Reddit Pixel JavaScript
3. Pixel fires events (PageView, Purchase, etc.)
4. Browser sends event data directly to Reddit
5. Reddit stores event and attributes to ad campaign

### Advantages

**Easy Implementation:**
- Simple JavaScript snippet added to website
- No backend development required
- Works with static sites and CMSes

**Rich Browser Context:**
- Automatic page URL, referrer, user agent capture
- Browser-level user identification via cookies
- Viewport, screen resolution, language detection
- First-party cookie persistence

**Real-Time Tracking:**
- Events fire immediately on user action
- No server-side processing delay
- Instant validation in Events Manager

**Tag Manager Support:**
- Deploy via Google Tag Manager without code changes
- A/B test tracking implementations
- Quick updates without developer involvement

**Automatic Features:**
- PageView tracking out-of-the-box
- Cookie management handled by pixel
- Click ID capture and attribution

### Disadvantages

**Browser Dependency:**
- Blocked by ad blockers (10-30% of users)
- Affected by Intelligent Tracking Prevention (ITP) on Safari
- Relies on JavaScript being enabled
- Can be blocked by privacy extensions

**Client-Side Errors:**
- JavaScript errors can break tracking
- Page load timing issues (pixel loads too late)
- Single-page apps require custom implementation
- Network failures lose events

**Privacy Limitations:**
- Third-party cookie restrictions increasing
- GDPR/CCPA consent required before firing
- Limited cross-device tracking
- Cookie lifespan restrictions in some browsers

**Data Quality:**
- Users can modify or delete cookies
- Malicious users can spoof events
- No server-side validation
- Duplicate events if page reloads

## Server-Side Tracking (Conversions API)

### How It Works

Conversions API (CAPI) sends event data from your server directly to Reddit's API endpoints.

**Flow:**
1. User completes action (purchase, signup, etc.)
2. Your server processes the action
3. Server sends event data to Reddit API
4. Reddit receives and attributes event

### Advantages

**Browser-Independent:**
- Works regardless of ad blockers
- Not affected by browser privacy features (ITP)
- No JavaScript required
- Immune to client-side errors

**Data Control:**
- Full control over what data is sent
- Server-side validation before sending
- Can include backend-only data (customer lifetime value, internal IDs)
- Filter out fraud/bot traffic

**Privacy Compliant:**
- No third-party cookies
- Hash PII on secure server before sending
- Control data retention and deletion
- GDPR/CCPA friendly

**Reliability:**
- Retry failed requests
- Error logging and monitoring
- Guaranteed event delivery
- No client-side race conditions

**Offline Events:**
- Track offline conversions (phone orders, in-store)
- Upload historical conversion data
- Sync CRM data back to Reddit
- Post-conversion data attribution

### Disadvantages

**Development Required:**
- Backend integration necessary
- API authentication setup
- Error handling and retry logic
- Server resources for API requests

**Limited Browser Context:**
- Must manually collect user agent, IP, referrer
- No automatic cookie management
- Need to pass browser data from frontend
- Cross-device tracking requires user IDs

**Delayed Tracking:**
- Events processed asynchronously
- Slight delay vs. real-time pixel
- Batch processing may introduce lag

**Complexity:**
- More complex implementation than pixel
- Requires understanding of API structure
- Event deduplication with pixel necessary
- Authentication token management

**Testing:**
- Harder to debug than browser-based pixel
- Requires server logs and API response monitoring
- Test Events feature less visual than pixel helper

## Comparison Matrix

| **Aspect** | **Client-Side (Pixel)** | **Server-Side (CAPI)** |
|------------|------------------------|----------------------|
| **Implementation Complexity** | Low (JavaScript snippet) | High (Backend API integration) |
| **Browser Dependency** | Yes (blocked by ad blockers) | No (server to server) |
| **Privacy Controls** | Limited (third-party cookies) | Strong (server-side hashing) |
| **Data Accuracy** | Affected by browser limitations | High (server validation) |
| **Development Resources** | Minimal | Moderate to High |
| **Real-Time Validation** | Yes (Pixel Helper, console) | Limited (API responses, logs) |
| **Offline Conversions** | No | Yes |
| **Cross-Device Tracking** | Limited | Yes (with user IDs) |
| **Ad Blocker Resistance** | No | Yes |
| **Automatic Browser Data** | Yes (URL, referrer, user agent) | No (must pass manually) |
| **Retry on Failure** | No | Yes (implement retry logic) |
| **Event Deduplication** | Automatic | Manual (event_id required) |
| **Future-Proof** | Declining (cookie deprecation) | Yes (privacy-friendly) |

## Hybrid Approach: Pixel + CAPI

**Best Practice:** Use both client-side pixel AND server-side CAPI for redundancy and maximum accuracy.

### Why Use Both

**Redundancy:**
- If pixel blocked, CAPI captures event
- If server fails, pixel still fires
- Maximize event capture rate

**Enhanced Attribution:**
- Combine browser data (pixel) with server data (CAPI)
- Improved user matching with both data sources
- Better cross-device attribution

**Complete Funnel:**
- Pixel for early funnel (PageView, ViewContent)
- CAPI for high-value conversions (Purchase, Lead)
- Mix of micro and macro conversions

### Deduplication Strategy

When using both pixel and CAPI, Reddit deduplicates events using `event_id`.

**Implementation:**

**Browser (Pixel):**
```javascript
const eventId = 'ORDER_12345_' + Date.now();

rdt('track', 'Purchase', {
  value: 149.99,
  currency: 'USD',
  transactionId: 'ORDER_12345',
  eventId: eventId
});

// Send eventId to server for CAPI
fetch('/api/track-conversion', {
  method: 'POST',
  body: JSON.stringify({
    eventId: eventId,
    orderId: 'ORDER_12345',
    value: 149.99
  })
});
```

**Server (CAPI):**
```javascript
app.post('/api/track-conversion', async (req, res) => {
  const { eventId, orderId, value } = req.body;

  const payload = {
    events: [{
      event_at: new Date().toISOString(),
      event_type: {
        tracking_type: 'Purchase'
      },
      user: {
        email: hashEmail(userEmail),
        external_id: userId
      },
      event_metadata: {
        conversion_id: orderId,
        value: value,
        currency: 'USD',
        event_id: eventId  // Same as pixel
      }
    }]
  };

  await sendToRedditCAPI(payload);
  res.json({ success: true });
});
```

**Reddit Deduplication Logic:**
1. Receives event from pixel with `event_id`
2. Receives event from CAPI with matching `event_id`
3. Deduplicates based on `event_id` + `event_type` + `event_at` (within time window)
4. Keeps one event (prioritizes CAPI for accuracy)

## Use Case Recommendations

### Use Client-Side (Pixel) Only

**Scenarios:**
- Small website with simple tracking needs
- No backend development resources
- Early funnel events (PageView, ViewContent, AddToCart)
- Content-focused sites (blogs, media)
- Quick implementation needed

**Example:** Blog monetized with ads, tracking basic pageviews and engagement.

### Use Server-Side (CAPI) Only

**Scenarios:**
- High-value conversions only (no need for early funnel)
- Strong privacy compliance requirements
- Backend-generated events (subscriptions, renewals)
- Offline conversion tracking (in-store, call center)
- Ad blocker circumvention critical

**Example:** B2B SaaS with long sales cycle, tracking only qualified leads and closed deals from backend CRM.

### Use Both (Recommended)

**Scenarios:**
- Ecommerce with significant revenue
- Campaigns optimizing for purchases
- Need maximum event capture rate
- Privacy-conscious implementation
- Future-proofing against cookie deprecation

**Example:** Ecommerce site tracking full funnel with pixel (PageView, AddToCart) and CAPI for purchases (redundancy + server validation).

## Implementation Patterns

### Pattern 1: Pixel for All Events

**Best For:** Simple sites, content publishers, early-stage businesses

```javascript
// All events via pixel
rdt('track', 'PageView');
rdt('track', 'ViewContent', { value: 99.99, currency: 'USD' });
rdt('track', 'AddToCart', { value: 99.99, currency: 'USD' });
rdt('track', 'Purchase', { value: 99.99, currency: 'USD', transactionId: 'ORDER_123' });
```

**Pros:** Simple, fast to implement
**Cons:** Vulnerable to ad blockers, browser limitations

### Pattern 2: CAPI for High-Value Events Only

**Best For:** B2B, SaaS, high-ticket items

```javascript
// Pixel for early funnel
rdt('track', 'PageView');
rdt('track', 'ViewContent');

// CAPI for conversions (server-side)
// Purchase, Lead, SignUp sent via backend API
```

**Pros:** Reliable conversion tracking, privacy-friendly
**Cons:** Misses early funnel data for optimization

### Pattern 3: Pixel + CAPI for All Events (Full Redundancy)

**Best For:** Large ecommerce, performance marketing

```javascript
// Pixel fires all events
rdt('track', 'Purchase', {
  value: 149.99,
  currency: 'USD',
  transactionId: 'ORDER_123',
  eventId: uniqueEventId
});

// CAPI duplicates high-value events
// Server sends same event with matching eventId
```

**Pros:** Maximum reliability, best attribution
**Cons:** More complex, requires deduplication

### Pattern 4: Pixel for Browse, CAPI for Convert

**Best For:** Most ecommerce and lead gen sites

```javascript
// Pixel: PageView, ViewContent, AddToCart, Search
// CAPI: Purchase, Lead, SignUp

// Pixel handles browsing behavior
rdt('track', 'PageView');
rdt('track', 'ViewContent', { value: 99.99, currency: 'USD' });
rdt('track', 'AddToCart', { value: 99.99, currency: 'USD' });

// Server handles conversions
// Backend sends Purchase, Lead, SignUp via CAPI
```

**Pros:** Balanced approach, reliable conversions, simple browsing
**Cons:** No redundancy on early funnel

## Migration Strategy

### Moving from Pixel to Pixel + CAPI

**Phase 1: Baseline (Pixel Only)**
- Document current pixel implementation
- Record conversion volumes and attribution
- Identify high-value events for CAPI

**Phase 2: CAPI Implementation**
- Set up CAPI for purchase events
- Implement event deduplication
- Test in parallel with pixel for 1-2 weeks

**Phase 3: Validation**
- Compare pixel vs CAPI event counts
- Check deduplication working correctly
- Verify attribution in Reddit Ads reporting

**Phase 4: Optimization**
- Expand CAPI to other conversion events
- Tune event parameters and user matching
- Monitor event match quality

**Phase 5: Long-Term**
- Maintain both pixel and CAPI
- Regular monitoring and testing
- Adapt as browser privacy evolves

## Future Considerations

### Cookie Deprecation

**Chrome Third-Party Cookie Phase-Out:**
- Client-side pixel becoming less reliable
- Server-side CAPI unaffected
- Hybrid approach provides continuity

**Recommendations:**
- Implement CAPI now for future-proofing
- Use first-party data (user IDs) for tracking
- Hash and send user identifiers via CAPI

### Privacy Regulations

**GDPR, CCPA, and Beyond:**
- Server-side tracking offers more control
- Easier to implement data deletion
- Centralized consent management

**Best Practices:**
- Process consent before firing pixel
- Use CAPI for post-consent event sending
- Maintain audit logs of tracking events

### Mobile App Attribution

**Mobile Measurement Partners (MMPs):**
- Server-side tracking (MMP → Reddit)
- No browser dependency
- Similar to CAPI model

**Integration:**
- Use MMPs for app install tracking
- CAPI for web conversions
- Unified reporting across platforms

## Decision Framework

**Choose Client-Side (Pixel) if:**
- Simple website with basic tracking
- No backend development resources
- Early-stage business or testing
- Low conversion value (cost of missed events acceptable)

**Choose Server-Side (CAPI) if:**
- High-value conversions ($100+ AOV)
- Strong privacy requirements
- Backend-generated events
- Ad blocker circumvention needed
- Future-proofing priority

**Choose Hybrid (Pixel + CAPI) if:**
- Performance marketing focused
- Moderate to large advertising budget
- Ecommerce or lead generation
- Want maximum reliability
- Development resources available

## Monitoring and Maintenance

### Pixel Monitoring

- Weekly check: Events Manager for pixel health
- Use Pixel Helper to validate firing
- Monitor pageview and conversion trends
- Alert on >50% drop in event volume

### CAPI Monitoring

- Log all API requests and responses
- Alert on failed API calls (>5% error rate)
- Monitor event match quality scores
- Track deduplication rates (pixel vs CAPI)

### Deduplication Audit

- Monthly: Compare pixel-only vs CAPI-only event counts
- Check deduplication percentage (should be 80%+)
- Investigate discrepancies
- Validate event_id generation logic

## Best Practices

1. **Start with Pixel:** Easy initial implementation
2. **Add CAPI for Conversions:** Improve high-value event accuracy
3. **Implement Deduplication:** Use event_id consistently
4. **Monitor Both Channels:** Separate dashboards for pixel and CAPI health
5. **Test Thoroughly:** Validate events in test mode before production
6. **Document Implementation:** Track which events use pixel, CAPI, or both
7. **Privacy First:** Hash PII, respect consent, follow regulations
8. **Future-Proof:** Invest in CAPI to prepare for cookie deprecation
9. **Iterate:** Start simple, add complexity as needed
10. **Measure Impact:** Track attribution improvement from hybrid approach
