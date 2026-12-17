---
title: "How web tracking works"
group: "Start here"
order: 1
summary: "How browsers collect and send analytics data: cookies, JavaScript tags, pixels, beacons, and the request lifecycle from click to dashboard."
status: imported
---

Web tracking captures user interactions on a website and transmits that data to an analytics platform for processing. Every analytics tool — GA4, Adobe Analytics, Mixpanel, Pendo — follows the same fundamental pattern: detect an interaction, package the data, and send it to a collection endpoint.

## The Request Lifecycle

Every tracked event follows the same flow:

```
User Action → JavaScript Handler → Data Package → HTTP Request → Collection Server → Processing → Dashboard
```

**Step by step:**

1. **Page loads** — the browser downloads and executes your tracking script (gtag.js, analytics.js, Mixpanel SDK, etc.)
2. **Script initializes** — sets a first-party cookie (e.g., `_ga` for GA4) to identify the user across pageviews
3. **Event occurs** — a pageview fires automatically; other events fire on clicks, scrolls, form submissions, etc.
4. **Data is packaged** — the script builds a payload with the event name, parameters, timestamp, client ID, and session info
5. **HTTP request is sent** — the browser fires a `GET` or `POST` to the collection endpoint (e.g., `https://www.google-analytics.com/g/collect`)
6. **Server processes** — the analytics platform ingests the hit, applies session logic, attribution, and stores it
7. **Reports populate** — data appears in real-time and standard reports after processing (seconds to hours, depending on the platform)

## How JavaScript Tags Work

A tracking "tag" is a JavaScript snippet that runs in the browser. Here's what GA4's gtag.js does under the hood:

```javascript
// 1. Load the library asynchronously (non-blocking)
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>

// 2. Initialize the data layer and config
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXX');

// What happens internally:
// - gtag('config', ...) sets the _ga cookie if one doesn't exist
// - Fires a page_view event with page_location, page_title, screen_resolution, language
// - Sends a POST to https://www.google-analytics.com/g/collect with the payload
```

Other platforms work identically — Meta Pixel uses `fbq()`, Mixpanel uses `mixpanel.track()`, but the mechanics are the same: JavaScript function → HTTP request → collection server.

## Cookies and Identity

Tracking relies on **cookies** to identify returning users. Without cookies, every pageview looks like a new visitor.

### First-Party Cookies (Set by Your Domain)

| Cookie | Platform | Purpose | Default Expiry |
|--------|----------|---------|----------------|
| `_ga` | GA4 | Client ID (distinguishes users) | 2 years |
| `_ga_<ID>` | GA4 | Session data | 2 years |
| `_gid` | GA4 | 24-hour user grouping | 24 hours |
| `_fbp` | Meta Pixel | Browser ID for ad targeting | 90 days |
| `mp_<token>_mixpanel` | Mixpanel | Distinct ID and super properties | 1 year |

### Third-Party Cookies (Set by Other Domains)

Third-party cookies (e.g., `doubleclick.net`) are used for cross-site tracking and retargeting. They are **blocked by default** in Safari (ITP), Firefox (ETP), and will be restricted in Chrome. This is why server-side tracking and first-party data strategies are increasingly important.

### Safari ITP Impact

Safari's Intelligent Tracking Prevention caps first-party cookies set via JavaScript to **7 days** (or 24 hours if the referring domain is a known tracker). This means a returning Safari user who visits after 7 days looks like a new user in your analytics. Server-side cookie setting bypasses this limitation.

## Tracking Methods Compared

| Method | How It Works | Blocked by Ad Blockers? | Accuracy |
|--------|-------------|------------------------|----------|
| **JavaScript tag** (gtag.js, fbq) | Script loads in browser, fires HTTP requests | Yes | Good (70-90% of events) |
| **Tracking pixel** (1×1 image) | `<img>` tag fires a GET request on load | Sometimes | Low (no JS = no interactivity) |
| **Beacon API** (`navigator.sendBeacon`) | Sends data on page unload without blocking navigation | Rarely | Good for exit events |
| **Server-side** (Measurement Protocol, CAPI) | Your server sends events directly to the analytics API | No | Highest (95-100%) |
| **Tag manager** (GTM, Adobe Launch) | Container script manages multiple tags from one snippet | Yes (the container itself) | Same as JS tags |

## What Gets Sent in a Tracking Request

Here's an actual GA4 collection request, decoded:

```
POST https://www.google-analytics.com/g/collect

Parameters:
  v=2                          // Protocol version
  tid=G-XXXXXXXX              // Measurement ID
  gtm=45je4...                // GTM container hash
  _p=1234567890                // Page load ID (random)
  cid=GA1.1.123456789.1700000000  // Client ID (from _ga cookie)
  sid=1700000000               // Session ID
  sct=1                        // Session count
  seg=1                        // Session engaged
  dl=https://example.com/pricing  // Document location (full URL)
  dr=https://google.com        // Document referrer
  dt=Pricing - Example         // Document title
  en=page_view                 // Event name
  sr=1920x1080                 // Screen resolution
  ul=en-us                     // User language
```

Every analytics platform sends a similar payload. Meta Pixel sends to `facebook.com/tr`, Mixpanel to `api-js.mixpanel.com/track`, etc.

## The Data Layer

The data layer is a JavaScript array that acts as a message bus between your website and tag manager:

```javascript
// Your website pushes structured data
window.dataLayer = window.dataLayer || [];
dataLayer.push({
  event: 'purchase',
  ecommerce: {
    transaction_id: 'T-12345',
    value: 59.99,
    currency: 'USD',
    items: [{ item_id: 'SKU-001', item_name: 'Widget', price: 59.99, quantity: 1 }]
  }
});

// GTM reads the data layer and fires tags based on triggers
// Tag: GA4 Event → fires when event = 'purchase'
// Tag: Meta Pixel Purchase → fires when event = 'purchase'
// Both tags use the same ecommerce data from the data layer
```

The data layer decouples your website code from your analytics implementation. Developers push events; marketers configure tags in GTM. For a deep dive, see [Data Layers](doc:concepts/tracking/data-layers).

## Where Tracking Breaks

The most common tracking failures and what causes them:

| Symptom | Root Cause | How to Diagnose |
|---------|-----------|----------------|
| No events at all | Script not loading (CSP block, typo in Measurement ID) | Browser DevTools → Network tab → filter for `collect` |
| Missing some events | Ad blocker, consent not granted, race condition | Check `navigator.sendBeacon` availability; test in incognito |
| Duplicate events | Tag fires twice (GTM + hardcoded), SPA re-initialization | GTM Preview mode → check tag firing count |
| Wrong attribution | UTM parameters stripped by redirects, referral exclusions missing | Check landing page URL in GA4 DebugView |
| Inflated sessions | Bot traffic, no cross-domain tracking, ITP cookie expiry | Enable bot filtering; check for `_gl` parameter on cross-domain links |

For hands-on debugging, see [Debugging GTM](doc:google-tag-manager/troubleshoot/debugging) and [Debugging GA4](doc:google-analytics/troubleshoot/debugging).
