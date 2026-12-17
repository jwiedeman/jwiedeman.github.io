---
title: Server-side or client-side
summary: Architectural decisions and trade-offs for Facebook Pixel (client-side) and Conversions API (server-side) collection.
status: imported
order: 6
---

## When to Use Client-Side Collection (Facebook Pixel)

Client-side tracking via Facebook Pixel is the standard approach for web-based user interactions. Use client-side collection when:

- Tracking user browsing behavior, page views, and engagement actions in real-time.
- Capturing events that occur entirely in the browser (ViewContent, AddToCart, Search).
- Leveraging automatic event tracking and browser-based user identification via cookies (_fbp, _fbc).
- Implementing with minimal backend infrastructure (pixel can be deployed via GTM or direct embed).
- Taking advantage of automatic advanced matching when users interact with forms or logged-in states.

### Client-Side Advantages
- Easy to implement via tag managers without backend development.
- Automatic browser cookie (_fbp) for user identification.
- Real-time event firing with immediate visibility in Events Manager.
- Captures user behavior across the entire session, including multi-page journeys.
- Supports dynamic remarketing and Custom Audiences based on pixel data.

### Client-Side Limitations
- Vulnerable to ad blockers, browser privacy features (Intelligent Tracking Prevention, Enhanced Tracking Protection).
- Cookie deletion or blocking can reduce attribution accuracy.
- Cannot track events that occur server-side (backend order confirmations, API transactions).
- Subject to consent requirements (GDPR, CCPA) that may limit data collection.
- iOS 14+ restrictions reduce attribution window and event tracking via Aggregated Event Measurement.

## When to Use Server-Side Collection (Conversions API)

Server-side tracking via Conversions API (CAPI) sends events directly from your server to Meta, bypassing browser-based limitations. Use server-side collection when:

- Sending high-value conversion events that must be tracked reliably (Purchase, Lead, CompleteRegistration).
- Supplementing pixel data to improve attribution accuracy and Event Match Quality.
- Tracking backend events that do not occur in the browser (subscription renewals, offline conversions, API-based purchases).
- Mitigating data loss from ad blockers, consent denials, or browser privacy features.
- Ensuring compliance with privacy regulations by controlling exactly what data is sent and when.

### Server-Side Advantages
- Not affected by ad blockers or browser privacy features.
- Full control over event timing, parameters, and user data sent to Meta.
- Can send events for server-side actions invisible to the browser (refunds, subscription changes, offline conversions).
- Improves Event Match Quality by including additional user_data (email, phone, external_id).
- Enables deduplication with pixel events to provide redundant, accurate tracking.

### Server-Side Limitations
- Requires backend development and infrastructure to send events via API.
- Must manually collect and pass browser data (fbp, fbc, user_agent, IP address) for best results.
- No automatic user identification; relies on hashed PII and cookies passed from the browser.
- Event attribution may be less precise if user_data is incomplete or missing.
- Requires event_id coordination with pixel to enable proper deduplication.

## Coordination & Deduplication

The recommended approach is a dual implementation: pixel for client-side events + CAPI for server-side events, with deduplication to avoid double-counting.

### Deduplication Strategy
- Send the same high-value events (Purchase, Lead) from both pixel and CAPI.
- Include identical **event_name** and **event_id** in both pixel and CAPI payloads.
- Set **event_time** to the same Unix timestamp (seconds) when the event occurred.
- Meta's deduplication logic will count the event only once if event_name and event_id match.

Example:
- **Pixel event**: `fbq('track', 'Purchase', {value: 99.99, currency: 'USD'}, {eventID: 'order_12345'});`
- **CAPI event**: Send POST request with `event_name: "Purchase"`, `event_id: "order_12345"`, `event_time: 1640000000`.

### Data Richness Strategy
- **Pixel**: Sends automatic page context, browser cookies, referrer, and user interactions.
- **CAPI**: Sends authoritative transaction data (final order total, payment status, backend-verified details).
- **Combined**: CAPI provides reliable conversion data, pixel provides behavioral context and attribution signals.

### User Matching Strategy
- **Pixel**: Automatically sets _fbp cookie and can capture email/phone from forms (automatic advanced matching).
- **CAPI**: Requires you to pass fbp, fbc, and hashed user_data (email, phone, external_id) for Event Match Quality.
- Best practice: Always pass fbp and fbc from the browser to your server, then include them in CAPI events.

## Architectural Patterns

### Pattern 1: Pixel-Only (Basic)
- Deploy Facebook Pixel via GTM for all standard events.
- Use for simple websites with no backend infrastructure or low conversion volumes.
- Accept data loss from ad blockers and browser privacy features as acceptable risk.

### Pattern 2: Dual Pixel + CAPI (Recommended)
- Deploy pixel for all browsing events (PageView, ViewContent, AddToCart).
- Deploy CAPI for high-value conversion events (Purchase, Lead, CompleteRegistration).
- Use event_id deduplication so Meta counts each conversion once.
- Best for e-commerce, lead generation, and high-value campaign optimization.

### Pattern 3: CAPI-Only (Privacy-First)
- Skip pixel entirely; send all events server-side via CAPI.
- Collect consent, then hash and send user_data for every event.
- Requires robust backend tracking and manual cookie/click ID collection.
- Best for privacy-sensitive industries or when ad blockers are pervasive.

### Pattern 4: Hybrid with Gateway
- Use a Conversions API Gateway (e.g., Shopify, Segment, or partner platforms) to handle CAPI infrastructure.
- Gateway collects pixel events and automatically sends duplicate CAPI events with deduplication.
- Simplifies implementation for non-technical teams or small businesses.

## Implementation Checklist

- **Client-side**: Confirm pixel fires on all pages, events trigger correctly, and Facebook Pixel Helper shows no errors.
- **Server-side**: Verify CAPI endpoint is live, events appear in Test Events tab, and Event Match Quality is above 6.0 (preferably 7.0+).
- **Deduplication**: Test that sending the same event from pixel and CAPI results in only one event counted in Events Manager.
- **User matching**: Ensure fbp and fbc are passed from browser to server and included in CAPI user_data.
- **Consent**: Confirm both pixel and CAPI respect user consent choices and do not send data when consent is denied.

## When to Choose One Over the Other

- **Choose pixel only** if you have no backend resources, low conversion volumes, or are testing Meta Ads for the first time.
- **Choose CAPI only** if browser tracking is unreliable, you need full data control, or privacy regulations restrict client-side tracking.
- **Choose dual pixel + CAPI** for most production use cases to maximize attribution accuracy, reduce data loss, and improve Event Match Quality.

## Implementation Guidance

**Event routing:** Send all conversion events (Purchase, Lead, CompleteRegistration) through both pixel and CAPI with matching `event_id` for deduplication. Send behavioral events (PageView, ViewContent) through pixel only — their volume makes dual-sending costly with minimal accuracy benefit.

**Browser cookie forwarding:** Capture `_fbp` (first-party browser ID) and `_fbc` (click ID from `fbclid` parameter) from the user's cookies on each server request. Pass both values in your CAPI event payload under `user_data.fbp` and `user_data.fbc`. These are critical for Event Match Quality — without them, server events match at 30-50% instead of 70-90%.

**Simplified CAPI deployment:** If building a custom CAPI endpoint is impractical, use Meta's Conversions API Gateway (one-click AWS/GCP deployment from Events Manager), Shopify's native CAPI integration, or Segment's Meta CAPI destination. These handle event formatting, deduplication, and retry logic automatically.

**Monitoring:** Check Events Manager → Diagnostics weekly for deduplication rates (should be 80-95%), Event Match Quality (target 7.0+), and event delivery errors. Set up alerts for sudden drops in server event volume, which typically indicate backend deployment issues.
