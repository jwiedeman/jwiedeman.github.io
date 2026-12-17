---
title: "Third-party scripts and speed"
group: "Running"
order: 4
summary: Minimize performance impact from third-party scripts like analytics, ads, and social widgets
status: imported
---

## What This Means

Third-party scripts are external JavaScript files loaded from domains you don't control, such as analytics tools, advertising networks, social media widgets, chat plugins, and A/B testing frameworks. While these scripts provide valuable functionality, they can significantly slow down your website by consuming bandwidth, blocking rendering, executing heavy code, and making additional network requests.

### How Third-Party Scripts Affect Performance

**The Third-Party Problem:**

1. Your page loads third-party script from external domain
2. Browser must establish new connection (DNS lookup, TCP, TLS)
3. Script downloads (often large file size)
4. Script executes (often poorly optimized)
5. Script loads more resources (fonts, images, additional scripts)
6. Your page performance suffers from code you don't control

**Common Third-Party Script Categories:**

```html
<!-- Analytics (Google Analytics, Mixpanel, etc.) -->
<script src="https://www.google-analytics.com/analytics.js"></script>

<!-- Advertising (Google Ads, Facebook Pixel, etc.) -->
<script src="https://www.googletagmanager.com/gtag/js?id=AW-123456"></script>

<!-- Social Media (Facebook, Twitter widgets) -->
<script src="https://connect.facebook.net/en_US/sdk.js"></script>

<!-- Chat Widgets (Intercom, Drift, etc.) -->
<script src="https://widget.intercom.io/widget/APP_ID"></script>

<!-- A/B Testing (Optimizely, VWO, etc.) -->
<script src="https://cdn.optimizely.com/js/PROJECT_ID.js"></script>

<!-- Tag Managers (GTM, Segment, etc.) -->
<script src="https://www.googletagmanager.com/gtm.js?id=GTM-XXXXX"></script>
```

### Impact on Your Business

**Performance Impact:**
- **Slower page load** - Each script adds 100-500ms or more
- **Blocked rendering** - Scripts can delay First Contentful Paint
- **Main thread congestion** - JavaScript execution blocks interactions
- **Network saturation** - Multiple third-party domains slow everything
- **Cumulative Layout Shift** - Ads and widgets shift content around

**Real-World Stats:**
- Average website loads 21 third-party scripts
- Third-party scripts account for 35% of total page weight
- Removing third-party scripts can improve load time by 50%+
- One slow third-party script can delay page load by 2+ seconds

**Business Consequences:**
- **Lost revenue** - BBC found they lost 10% of users per additional second of load time
- **Lower conversions** - Mobify found 100ms improvement = 1.11% conversion lift
- **Poor SEO** - Google penalizes slow sites in rankings
- **Damaged brand** - Users perceive slow sites as unprofessional

## How to Diagnose

### Method 1: Chrome DevTools Network Tab

1. Open DevTools (`F12`)
2. Go to **Network** tab
3. Reload page
4. Click **Domain** column to group by domain

**What to Look For:**

**Problem Indicators:**
```
Third-Party Domains Taking Significant Time:
- googletagmanager.com: 850ms (15 requests)
- facebook.net: 620ms (8 requests)
- doubleclick.net: 1.2s (23 requests)
- intercom.io: 450ms (6 requests)
```

**Analyze:**
- Number of third-party domains
- Total size of third-party resources
- Time spent on third-party requests
- Requests blocking page render

### Method 2: Request Map

1. Install [Request Map Generator](https://requestmap.webperf.tools/)
2. Enter your URL
3. View visualization

**What to Look For:**
- Large clusters of third-party requests
- Chains of scripts loading more scripts
- Unexpected third-party domains
- Heavy third-party resources

### Method 3: WebPageTest Third-Party Analysis

1. Visit [WebPageTest.org](https://www.webpagetest.org/)
2. Enter your URL
3. Run test
4. Go to **Breakdown by Domain** section

**Check:**
```
Third-Party Breakdown:
- googletagmanager.com: 256KB, 12 requests
- facebook.net: 189KB, 8 requests
- google-analytics.com: 92KB, 4 requests
Total third-party: 1.2MB (45% of page weight)
```

### Method 4: Lighthouse Third-Party Usage

1. Open DevTools (`F12`)
2. Go to **Lighthouse** tab
3. Run performance audit
4. Check **Diagnostics** section

**Look For:**
```
Third-party usage
Main thread blocking time from third-party code: 2,340 ms

Third-party domains:
- googletagmanager.com: 890ms
- facebook.net: 650ms
- doubleclick.net: 800ms
```

### Method 5: Performance Budget

1. Open DevTools (`F12`)
2. Go to **Coverage** tab
3. Reload page
4. Sort by URL to see third-party scripts

**Identify:**
- Scripts with low coverage (mostly unused code)
- Large third-party bundles
- Scripts loading resources you're not using

## General Fixes

### Fix 1: Load Scripts Asynchronously

**Use `async` or `defer` attributes:**

```html
<!-- BEFORE: Blocks page rendering -->
<script src="https://www.google-analytics.com/analytics.js"></script>

<!-- AFTER: Non-blocking with async -->
<script async src="https://www.google-analytics.com/analytics.js"></script>

<!-- OR: Non-blocking with defer (maintains execution order) -->
<script defer src="https://www.google-analytics.com/analytics.js"></script>
```

**Load scripts after page load:**

```javascript
// Wait until page is interactive
window.addEventListener('load', function() {
    // Load non-critical third-party scripts
    loadScript('https://widget.intercom.io/widget/APP_ID');
    loadScript('https://connect.facebook.net/en_US/sdk.js');
});

function loadScript(src) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
}
```

### Fix 2: Use Facade Pattern for Widgets

**Load heavy widgets only when user interacts:**

```html
<!-- BEFORE: Chat widget loads immediately (500KB+) -->
<script src="https://widget.intercom.io/widget/APP_ID"></script>

<!-- AFTER: Show fake widget, load real one on click -->
<style>
.chat-facade {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 60px;
    height: 60px;
    background: #0084ff;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
}
</style>

<div class="chat-facade" id="chatFacade"></div>

<script>
document.getElementById('chatFacade').addEventListener('click', function() {
    // Load real chat widget only when user clicks
    const script = document.createElement('script');
    script.src = 'https://widget.intercom.io/widget/APP_ID';
    document.body.appendChild(script);

    // Hide facade
    this.style.display = 'none';
}, { once: true });
</script>
```

**YouTube embed facade:**

```html
<!-- BEFORE: Full YouTube embed (500KB+) -->
<iframe width="560" height="315"
    src="https://www.youtube.com/embed/VIDEO_ID"
    frameborder="0" allowfullscreen></iframe>

<!-- AFTER: Lightweight thumbnail, load player on click -->
<div class="youtube-facade" data-video-id="VIDEO_ID">
    <img src="https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg" alt="Video">
    <button class="play-button">▶</button>
</div>

<script>
document.querySelectorAll('.youtube-facade').forEach(facade => {
    facade.addEventListener('click', function() {
        const videoId = this.dataset.videoId;
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allowfullscreen', '');
        this.replaceWith(iframe);
    }, { once: true });
});
</script>
```

### Fix 3: Self-Host Third-Party Resources

**Download and serve from your own domain:**

```html
<!-- BEFORE: External request to Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">

<!-- AFTER: Self-hosted fonts -->
<style>
@font-face {
    font-family: 'Roboto';
    src: url('/fonts/roboto-v30-latin-regular.woff2') format('woff2');
    font-weight: 400;
    font-display: swap;
}
@font-face {
    font-family: 'Roboto';
    src: url('/fonts/roboto-v30-latin-700.woff2') format('woff2');
    font-weight: 700;
    font-display: swap;
}
</style>
```

**Self-host analytics (Plausible, Fathom):**

```html
<!-- BEFORE: Google Analytics (privacy concerns + performance) -->
<script async src="https://www.google-analytics.com/analytics.js"></script>

<!-- AFTER: Self-hosted Plausible Analytics -->
<script defer data-domain="yourdomain.com" src="https://yourdomain.com/js/plausible.js"></script>
```

### Fix 4: Use Resource Hints

**Preconnect to third-party domains:**

```html
<head>
    <!-- Establish early connections to third-party domains -->
    <link rel="preconnect" href="https://www.google-analytics.com">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="dns-prefetch" href="https://www.googletagmanager.com">
</head>
```

**Benefits:**
- DNS lookup happens earlier
- TLS negotiation starts sooner
- Scripts load faster when needed
- Saves 100-500ms per domain

### Fix 5: Implement Tag Manager Properly

**Use Google Tag Manager efficiently:**

```javascript
// BEFORE: Multiple tracking scripts in HTML
<script src="https://www.google-analytics.com/analytics.js"></script>
<script src="https://www.facebook.com/tr"></script>
<script src="https://bat.bing.com/bat.js"></script>

// AFTER: Single GTM container
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXX');
</script>
```

**GTM Best Practices:**
1. Use Custom HTML tags sparingly
2. Leverage built-in tags when possible
3. Set appropriate trigger conditions
4. Don't fire all tags on page load
5. Use custom events for delayed loading

### Fix 6: Audit and Remove Unused Scripts

**Regular cleanup process:**

```javascript
// Create inventory of all third-party scripts
const thirdPartyScripts = [
    { name: 'Google Analytics', url: 'google-analytics.com', status: 'active' },
    { name: 'Hotjar', url: 'hotjar.com', status: 'unused - remove' },
    { name: 'Crazy Egg', url: 'crazyegg.com', status: 'unused - remove' },
    { name: 'Intercom', url: 'intercom.io', status: 'active' },
    { name: 'Old A/B Test', url: 'optimizely.com', status: 'test ended - remove' }
];

// Questions to ask:
// - Is this script still being used?
// - What's the business value?
// - Can we replace it with lighter alternative?
// - Can we consolidate multiple tools?
```

### Fix 7: Proxy Third-Party Scripts

**Use Cloudflare Workers to cache and optimize:**

```javascript
// Cloudflare Worker to proxy Google Analytics
addEventListener('fetch', event => {
    event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
    const url = new URL(request.url);

    // Proxy analytics script
    if (url.pathname === '/analytics.js') {
        const response = await fetch('https://www.google-analytics.com/analytics.js');
        const newResponse = new Response(response.body, response);

        // Cache for 24 hours
        newResponse.headers.set('Cache-Control', 'public, max-age=86400');

        return newResponse;
    }

    return fetch(request);
}
```

### Fix 8: Server-Side Tracking

**Move tracking to server instead of client:**

```javascript
// BEFORE: Client-side tracking (impacts performance)
gtag('event', 'purchase', {
    transaction_id: '12345',
    value: 99.99,
    currency: 'USD'
});

// AFTER: Server-side tracking (no client impact)
// Server code (Node.js example)
const axios = require('axios');

app.post('/api/track-purchase', async (req, res) => {
    const { transactionId, value, currency } = req.body;

    // Send to Google Analytics via Measurement Protocol
    await axios.post('https://www.google-analytics.com/collect', {
        v: '1',
        tid: 'UA-XXXXX-Y',
        cid: req.session.clientId,
        t: 'event',
        ec: 'purchase',
        ea: 'transaction',
        el: transactionId,
        ev: value
    });

    res.json({ success: true });
});
```

## Verification

After optimizing third-party scripts:

### Test 1: Network Waterfall

1. Open DevTools Network tab
2. Reload page
3. Check third-party requests load later
4. Verify async/defer working

### Test 2: Lighthouse

1. Run Lighthouse audit
2. Check "Third-party usage" diagnostic
3. Total blocking time should decrease
4. Performance score should improve

### Test 3: WebPageTest

1. Run test
2. Check "Breakdown by Domain"
3. Third-party bytes should be lower
4. Start render time should improve

### Test 4: Real User Monitoring

Monitor actual impact:
- Page load time improvements
- Bounce rate changes
- Conversion rate impact

## Common Mistakes

1. **Loading everything synchronously** - Use async/defer
2. **Not auditing regularly** - Scripts accumulate over time
3. **Trusting third-parties blindly** - They can deploy updates anytime
4. **No fallbacks** - Plan for script failures
5. **Loading scripts you don't use** - Remove unused features
6. **Not setting performance budgets** - Define limits for third-party code
7. **Forgetting mobile users** - Mobile networks are slower
8. **No monitoring** - Track third-party performance impact
