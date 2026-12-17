---
title: "Privacy Sandbox"
group: "Identity and attribution"
order: 7
terms: ["Privacy Sandbox"]
summary: Preparing analytics and tracking for Chrome's Privacy Sandbox and third-party cookie deprecation
status: imported
---

## What This Means

Chrome Privacy Sandbox is Google's initiative to phase out third-party cookies and replace them with privacy-preserving alternatives. Starting in 2024-2025, Chrome is deprecating third-party cookies, which will fundamentally change how websites track users, measure conversions, and deliver personalized experiences. Proper preparation is critical to maintain analytics accuracy and advertising effectiveness.

### Privacy Sandbox Components

**Attribution Reporting API:**
- Measures ad clicks and views without cross-site tracking
- Replaces third-party cookie conversion tracking
- Event-level and aggregate reports

**Topics API:**
- Provides interest-based advertising signals
- Replaces behavioral tracking cookies
- Browser infers user interests from browsing

**Protected Audience API (FLEDGE):**
- Enables remarketing without third-party cookies
- On-device ad auctions
- Privacy-preserving audience targeting

**Shared Storage:**
- Cross-site data storage with privacy controls
- Limited data access via Privacy Sandbox APIs
- Useful for fraud prevention, A/B testing

**CHIPS (Cookies Having Independent Partitioned State):**
- Partitioned third-party cookies
- Separate cookie jars per top-level site
- For embedded widgets, payment providers

### Impact on Your Business

**What Breaks Without Third-Party Cookies:**
- Cross-domain conversion tracking
- Multi-touch attribution
- Audience remarketing
- Frequency capping across sites
- User journey tracking across domains
- Third-party analytics accuracy
- Ad targeting effectiveness

**Business Risks:**
- 30-60% reduction in conversion tracking accuracy
- Attribution models become less precise
- Remarketing audience sizes shrink
- Ad campaign ROI harder to measure
- Analytics show fewer returning visitors
- Cross-domain funnels break

**Preparation Benefits:**
- Maintain marketing effectiveness
- Accurate conversion measurement
- Compliant with privacy regulations
- Future-proof tracking infrastructure
- Competitive advantage over unprepared sites

## How to Diagnose

### Method 1: Chrome Privacy Sandbox Testing

1. **Enable Privacy Sandbox in Chrome:**
   - Visit `chrome://settings/privacySandbox`
   - Enable "Privacy Sandbox trials"
   - Or use `chrome://flags/#privacy-sandbox-settings-4`

2. **Test Third-Party Cookie Blocking:**
   - Visit `chrome://settings/cookies`
   - Set to "Block third-party cookies"
   - Test your site functionality
   - Check analytics tracking

3. **Check Console for Deprecation Warnings:**
   ```
   [Deprecation] A cookie has been set with SameSite=None...
   This cookie will be blocked in a future version of Chrome.
   ```

**What to Look For:**
- Broken conversion tracking
- Analytics missing cross-domain sessions
- Remarketing pixels failing
- Third-party embeds not working
- Authentication issues

### Method 2: Chrome DevTools Issues Tab

1. Open Chrome DevTools (`F12`)
2. Navigate to "Issues" tab
3. Look for cookie warnings:
   - "SameSite cookie issues"
   - "Third-party cookie blocking"
   - "Privacy Sandbox API usage"

**Example Issues:**
```
Cookie "analytics_session" has been rejected because it is in a
cross-site context and is not marked SameSite=None; Secure.

ⓘ Migrate entirely to Privacy Sandbox APIs:
Attribution Reporting, Topics, Protected Audience
```

### Method 3: Google Analytics 4 Signals Report

1. Navigate to Google Analytics 4
2. Go to Admin → Data Settings → Data Collection
3. Check "Google signals data collection" status
4. Review "Reporting Identity" settings

**What to Check:**
- Blended vs Device-based identity
- Cross-device tracking capability
- Consent mode implementation
- Modeling for conversions

### Method 4: Test Cookie Dependencies

**Audit third-party cookies:**

```javascript
// In browser console
document.cookie.split(';').forEach(cookie => {
  console.log(cookie.trim());
});

// Check for SameSite attribute
const cookies = document.cookie.split(';');
cookies.forEach(cookie => {
  const [name] = cookie.split('=');
  console.log(`Cookie: ${name.trim()}`);
  // Check in Network tab → Cookies for SameSite
});
```

**Common third-party cookies to check:**
- Google Analytics: `_ga`, `_gid`, `_gat`
- Google Ads: `IDE`, `test_cookie`
- Facebook Pixel: `_fbp`, `fr`
- Advertising: DoubleClick, AdWords

### Method 5: Privacy Sandbox Origin Trial Testing

1. **Check if enrolled in origin trials:**
   ```html
   <!-- Look for origin trial tokens in HTML -->
   <meta http-equiv="origin-trial" content="...token...">
   ```

2. **Test APIs availability:**
   ```javascript
   // Check if Privacy Sandbox APIs are available
   console.log('Attribution Reporting:', 'AttributionReporting' in window);
   console.log('Topics API:', document.browsingTopics !== undefined);
   console.log('Protected Audience:', 'joinAdInterestGroup' in navigator);
   console.log('Shared Storage:', 'sharedStorage' in window);
   ```

## General Fixes

### Fix 1: Implement First-Party Server-Side Tracking

**Move tracking to server-side:**

1. **Set up server-side Google Tag Manager:**

   ```javascript
   // Send events to your server instead of directly to GA
   fetch('/api/track', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       event: 'page_view',
       page: window.location.pathname,
       timestamp: Date.now()
     })
   });
   ```

2. **Server-side tracking endpoint:**

   ```javascript
   // Node.js/Express example
   app.post('/api/track', async (req, res) => {
     const { event, page, timestamp } = req.body;

     // Forward to Google Analytics Measurement Protocol
     await fetch('https://www.google-analytics.com/mp/collect', {
       method: 'POST',
       body: JSON.stringify({
         client_id: req.cookies.client_id, // First-party cookie
         events: [{
           name: event,
           params: { page_location: page }
         }]
       })
     });

     res.sendStatus(200);
   });
   ```

3. **Use first-party cookies only:**

   ```javascript
   // Set first-party cookie for client ID
   document.cookie = `client_id=${generateClientId()}; path=/; max-age=63072000; SameSite=Lax; Secure`;
   ```

### Fix 2: Adopt Attribution Reporting API

**Replace third-party conversion tracking:**

1. **Register attribution sources (clicks/views):**

   ```html
   <!-- On ad click -->
   <a href="https://advertiser.com/product"
      attributionsrc="https://ad-platform.com/register-source">
     Click here
   </a>
   ```

   ```javascript
   // Server response from register-source endpoint
   // Attribution-Reporting-Register-Source header
   {
     "source_event_id": "12340873456",
     "destination": "https://advertiser.com",
     "expiry": "604800",
     "priority": "100",
     "debug_key": "122333"
   }
   ```

2. **Register attribution triggers (conversions):**

   ```javascript
   // On conversion page
   const img = document.createElement('img');
   img.setAttribute('attributionsrc', 'https://ad-platform.com/register-trigger');
   img.src = 'https://ad-platform.com/pixel.png';
   document.body.appendChild(img);
   ```

   ```javascript
   // Server response from register-trigger endpoint
   // Attribution-Reporting-Register-Trigger header
   {
     "event_trigger_data": [{
       "trigger_data": "2",
       "priority": "100",
       "deduplication_key": "234234"
     }],
     "debug_key": "122333"
   }
   ```

3. **Receive attribution reports:**

   ```javascript
   // Your server receives attribution reports at:
   // https://your-domain.com/.well-known/attribution-reporting/report-event-attribution

   app.post('/.well-known/attribution-reporting/report-event-attribution', (req, res) => {
     const report = req.body;
     console.log('Attribution report:', report);
     // Process and store the report
     res.sendStatus(200);
   });
   ```

### Fix 3: Implement Google Consent Mode v2

**Enable privacy-preserving measurement:**

1. **Configure Consent Mode:**

   ```html
   <script>
     // Set default consent state (before user choice)
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}

     gtag('consent', 'default', {
       'ad_storage': 'denied',
       'ad_user_data': 'denied',
       'ad_personalization': 'denied',
       'analytics_storage': 'denied',
       'wait_for_update': 500
     });

     // Load GTM
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

2. **Update consent after user choice:**

   ```javascript
   // After user accepts cookies
   gtag('consent', 'update', {
     'ad_storage': 'granted',
     'ad_user_data': 'granted',
     'ad_personalization': 'granted',
     'analytics_storage': 'granted'
   });
   ```

3. **Enable conversion modeling:**
   - Google fills in measurement gaps using Privacy Sandbox APIs
   - Provides estimated conversions when tracking blocked
   - Maintains reasonable attribution accuracy

### Fix 4: Migrate to Topics API for Interest Targeting

**Replace third-party cookie targeting:**

1. **Access user topics:**

   ```javascript
   // Request user's topics
   document.browsingTopics().then(topics => {
     console.log('User topics:', topics);
     // topics = [
     //   {value: 123, taxonomyVersion: "1", modelVersion: "1", configVersion: "1"},
     //   {value: 456, taxonomyVersion: "1", modelVersion: "1", configVersion: "1"}
     // ]
   }).catch(error => {
     console.log('Topics API not available:', error);
   });
   ```

2. **Call Topics API in ad request:**

   ```javascript
   // Iframe requesting ad with topics
   fetch('https://ad-server.com/ad', {
     browsingTopics: true
   }).then(response => {
     // Ad server receives topics in Sec-Browsing-Topics header
     // Can use for ad targeting
   });
   ```

3. **Topics taxonomy (examples):**
   - Topic 123: "Fitness & Exercise"
   - Topic 456: "Cooking & Recipes"
   - Topic 789: "Technology News"
   - [Full taxonomy](https://github.com/patcg-individual-drafts/topics/blob/main/taxonomy_v1.md)

### Fix 5: Use CHIPS for Embedded Services

**Partitioned cookies for widgets:**

1. **Set partitioned cookies:**

   ```javascript
   // In embedded iframe (chat widget, payment form, etc.)
   document.cookie = 'widget_session=abc123; SameSite=None; Secure; Partitioned';
   ```

   ```http
   Set-Cookie: widget_session=abc123; SameSite=None; Secure; Partitioned
   ```

2. **Server-side (Node.js):**

   ```javascript
   res.cookie('widget_session', sessionId, {
     sameSite: 'none',
     secure: true,
     partitioned: true,
     maxAge: 86400000
   });
   ```

3. **Use cases for CHIPS:**
   - Embedded chat widgets
   - Payment processors (Stripe, PayPal)
   - Social media embeds with state
   - Embedded video players with preferences
   - Third-party analytics in iframes

### Fix 6: Implement Enhanced Conversions

**Send hashed first-party data to Google Ads:**

1. **Automatic Enhanced Conversions (GTM):**

   ```javascript
   // Configure in Google Tag Manager
   // Tag: Google Ads Conversion Tracking
   // Enable "Enhanced Conversions"
   // Select data source: JavaScript variables or data layer
   ```

2. **Manual Enhanced Conversions:**

   ```javascript
   // Hash user email on client-side
   async function sha256(str) {
     const buffer = new TextEncoder().encode(str);
     const hash = await crypto.subtle.digest('SHA-256', buffer);
     return Array.from(new Uint8Array(hash))
       .map(b => b.toString(16).padStart(2, '0'))
       .join('');
   }

   // Send enhanced conversion
   const email = 'user@example.com';
   const hashedEmail = await sha256(email.toLowerCase().trim());

   gtag('event', 'conversion', {
     'send_to': 'AW-XXXXXXXXX/XXXXXX',
     'value': 99.99,
     'currency': 'USD',
     'transaction_id': 'ORDER123',
     'enhanced_conversion_data': {
       'email': hashedEmail
     }
   });
   ```

3. **Server-side Enhanced Conversions:**

   ```javascript
   // Send from your server to Google Ads API
   const { google } = require('googleapis');

   await google.ads.conversions.upload({
     conversions: [{
       gclid: 'GCLID_VALUE',
       conversion_action: 'CONVERSION_ACTION_ID',
       conversion_value: 99.99,
       currency_code: 'USD',
       user_identifiers: [{
         hashed_email: hashedEmailSHA256,
         hashed_phone: hashedPhoneSHA256
       }]
     }]
   });
   ```

### Fix 7: Test with Privacy Sandbox Origin Trials

**Participate in testing:**

1. **Register for origin trial:**
   - Visit [Chrome Origin Trials](https://developer.chrome.com/origintrials/)
   - Register for Privacy Sandbox trials
   - Get origin trial token

2. **Add token to site:**

   ```html
   <head>
     <!-- Add origin trial token -->
     <meta http-equiv="origin-trial" content="YOUR_TOKEN_HERE">
   </head>
   ```

   Or via HTTP header:
   ```http
   Origin-Trial: YOUR_TOKEN_HERE
   ```

3. **Test APIs:**

   ```javascript
   // Test Attribution Reporting
   if ('AttributionReporting' in window) {
     console.log('Attribution Reporting API available');
   }

   // Test Topics API
   if (document.browsingTopics) {
     document.browsingTopics().then(topics => {
       console.log('Topics:', topics);
     });
   }

   // Test Protected Audience (FLEDGE)
   if ('joinAdInterestGroup' in navigator) {
     console.log('Protected Audience API available');
   }
   ```

## Verification

After implementing Privacy Sandbox preparation:

1. **Test with third-party cookies blocked:**
   - Block third-party cookies in Chrome settings
   - Verify conversion tracking still works
   - Check analytics data collection
   - Test remarketing pixels

2. **Check console for errors:**
   - No cookie blocking warnings
   - Privacy Sandbox APIs working
   - Attribution reports sent successfully

3. **Verify first-party cookies:**
   ```javascript
   // Check cookies are first-party
   document.cookie.split(';').forEach(cookie => {
     console.log(cookie.trim());
   });
   // Should see SameSite=Lax or SameSite=None; Secure; Partitioned
   ```

4. **Test Google Analytics:**
   - Real-time reports show traffic
   - Conversions tracked correctly
   - Cross-domain tracking working (if using subdomain setup)

5. **Verify Attribution Reporting:**
   - Check `.well-known/attribution-reporting/` endpoints receive reports
   - Attribution reports contain expected data
   - Event-level and aggregate reports working

## Common Mistakes

1. **Waiting too long to prepare** - Start now, not when cookies are fully blocked
2. **Relying only on third-party tools** - Need first-party infrastructure
3. **Not testing with cookies blocked** - Won't catch issues until live
4. **Ignoring Consent Mode** - Miss out on conversion modeling
5. **Not implementing server-side tracking** - Lose measurement capability
6. **Forgetting CHIPS for embeds** - Embedded widgets break
7. **No enhanced conversions setup** - Lose conversion attribution
8. **Not monitoring deprecation warnings** - Miss browser alerts
9. **Assuming Privacy Sandbox adoption alone is enough** - Need multiple strategies
10. **Not training team** - Staff unaware of tracking changes
