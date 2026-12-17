---
title: Events not firing
summary: Fix GA4, GTM, and pixel events not firing on NopCommerce — widget zone placement, plugin conflicts, and .NET output cache debugging with browser DevTools
status: imported
order: 2
---

Systematically diagnose and fix tracking issues on your NopCommerce store when GA4, Meta Pixel, or GTM events fail to fire properly.

## Before You Begin

**Tools You'll Need:**
- Browser developer tools (Chrome DevTools recommended)
- Google Tag Assistant or Meta Pixel Helper extension
- GA4 DebugView or Meta Events Manager Test Events
- Access to NopCommerce admin panel and server logs

**Common Symptoms:**
- Events not appearing in GA4/Meta reports
- Ecommerce data missing
- Tag Manager tags not triggering
- Inconsistent tracking across pages
- Purchase events not recording

## Systematic Debugging Approach

### Step 1: Verify Tracking Code Installation

**Check if Base Code is Present:**

1. Open your NopCommerce store
2. Right-click > **View Page Source**
3. Search for:
   - GA4: `gtag.js?id=G-`
   - Meta Pixel: `fbq('init'`
   - GTM: `gtm.js?id=GTM-`

**Expected Location in HTML:**

```html
<head>
    <!-- Should find tracking codes here -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
    </script>
</head>
```

**If Not Found:**

- Plugin not installed or inactive
- Wrong widget zone configured
- Cache not cleared
- Admin pages excluded (intentional)

### Step 2: Check Browser Console for Errors

**Open DevTools Console:**

```
F12 > Console tab
```

**Common JavaScript Errors:**

```javascript
// GA4 not defined
Uncaught ReferenceError: gtag is not defined

// Meta Pixel not defined
Uncaught ReferenceError: fbq is not defined

// Data layer not initialized
Uncaught ReferenceError: dataLayer is not defined

// CORS errors
Access to fetch at '...' from origin '...' has been blocked by CORS policy

// Content Security Policy
Refused to load script because it violates the CSP directive
```

**Solutions by Error Type:**

**Script Not Loaded:**
```csharp
// Check web.config for script blocking
<httpProtocol>
  <customHeaders>
    <add name="Content-Security-Policy"
         value="script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net;" />
  </customHeaders>
</httpProtocol>
```

**HTTPS/Mixed Content:**
```
// Ensure all tracking scripts load via HTTPS
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<!-- Not http:// -->
```

### Step 3: Verify Network Requests

**Chrome DevTools Network Tab:**

1. Open DevTools (F12)
2. Go to **Network** tab
3. Filter by:
   - GA4: `collect?`
   - Meta Pixel: `tr?`
   - GTM: `gtm.js`

**What to Check:**

```
Request URL should contain:
- GA4: https://www.google-analytics.com/g/collect?...&tid=G-XXXXXXXXXX
- Meta: https://www.facebook.com/tr?id=123456789012345&ev=PageView
- GTM: https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXX

Status Code: 200 OK (not 404, 403, or failed)
```

| Status | Problem | Solution |
|--------|---------|----------|
| 404 | Script not found | Check URL, verify plugin active |
| 403 | Blocked by firewall/CSP | Update web.config, check firewall |
| Failed | Ad blocker or network issue | Test in incognito, disable ad blocker |
| 0 | CORS or connection refused | Check HTTPS, verify domain |

### Step 4: Test with Browser Extensions

**Google Tag Assistant:**

1. Install [Tag Assistant](https://chrome.google.com/webstore)
2. Click extension icon
3. Check for:
   - Green checkmark (working)
   - Yellow warning (issues)
   - Red error (broken)

1. Install [Pixel Helper](https://chrome.google.com/webstore)
2. Click extension icon
3. Verify:
   - Pixel ID correct
   - Events firing
   - No errors or warnings

## NopCommerce-Specific Issues

### Issue 1: Plugin Not Active

**Check Plugin Status:**

```
Administration > Configuration > Local plugins
```

**Verify:**
- Plugin shows in list
- **Install** button not showing (already installed)
- **Uninstall** button visible (active)
- No error messages

**Solution if Inactive:**

1. Click **Install**
2. **Restart application** when prompted
3. Clear cache: `Administration > System > Warnings > Clear cache`
4. Verify widget zones configured

### Issue 2: Widget Zones Not Configured

**Check Widget Configuration:**

```
Administration > Configuration > Widgets
```

**Verify Plugin Appears:**
- Listed in widgets
- Drag to **Active** section
- Click **Configure**
- Check widget zones:
  - `head_html_tag` (for base tracking code)
  - `body_start_html_tag_after` (for GTM noscript)

### Issue 3: Cache Not Cleared

```
Administration > System > Warnings > Clear cache
```

**IIS Application Pool Restart:**

```powershell
# PowerShell (run as administrator)
Restart-WebAppPool -Name "NopCommerceAppPool"
```

**Clear Browser Cache:**

```
Chrome: Ctrl+Shift+Delete > Cached images and files
Or test in Incognito mode (Ctrl+Shift+N)
```

### Issue 4: Multi-Store Configuration

**Verify Correct Store Context:**

1. Top of admin panel: Check store dropdown
2. Select specific store
3. Configure plugin for that store
4. Test on that store's frontend URL

**Common Mistake:**

```csharp
// Plugin configured for Store 1
// But testing on Store 2 URL
// Each store needs separate configuration
```

### Issue 5: Admin Pages Excluded

**Expected Behavior:**

Most tracking plugins exclude admin pages intentionally:

```csharp
if (HttpContext.Request.Path.StartsWithSegments("/Admin"))
{
    // Don't load tracking code
    return Content("");
}
```

**Test on Public Pages:**
- Homepage
- Product pages
- Category pages
- Shopping cart
- Checkout

### Issue 6: Cookie Consent Blocking

**Check GDPR Compliance:**

```
Administration > Configuration > Settings > General settings > GDPR settings
```

**If Enabled:**

Tracking may be blocked until user accepts cookies.

```cshtml
@* Verify consent check in tracking code *@
@if (Model.CookieConsentAccepted)
{
    @* Load tracking *@
}
else
{
    <script>
        document.addEventListener('CookieConsentAccepted', function() {
            // Load tracking after consent
        });
    </script>
}
```

## Event-Specific Debugging

### GA4 PageView Not Firing

1. **Console:** `console.log(typeof gtag)` should return `"function"`
2. **Network:** Filter for `collect` requests
3. **DebugView:** Enable with `?debug_mode=true`

**Test Manually:**

```javascript
// In browser console
gtag('event', 'test_pageview', {
    'page_location': window.location.href,
    'page_title': document.title
});

// Check Network tab for collect request
```

### GA4 Ecommerce Events Not Firing

**1. Items Array Malformed:**

```javascript
// Wrong - will not work
gtag('event', 'purchase', {
    'transaction_id': '12345',
    'items': {  // Should be array, not object
        'item_id': '123'
    }
});

// Correct
gtag('event', 'purchase', {
    'transaction_id': '12345',
    'items': [{  // Array of objects
        'item_id': '123',
        'item_name': 'Product Name'
    }]
});
```

**2. Missing Required Parameters:**

```javascript
// Missing required item_id and item_name
gtag('event', 'add_to_cart', {
    'value': 99.99,
    'items': [{
        'price': 99.99  // Missing item_id and item_name!
    }]
});
```

**3. AJAX Events Not Tracked:**

```javascript
// Override NopCommerce AJAX cart function
var originalAddToCart = window.addProductToCart_details;
window.addProductToCart_details = function(url) {
    $.ajax({
        url: url,
        type: 'POST',
        success: function(data) {
            if (data.success) {
                // Track add to cart
                gtag('event', 'add_to_cart', {...});
            }
            // Call original handler
            if (originalAddToCart) {
                originalAddToCart(url);
            }
        }
    });
};
```

### Meta Pixel Events Not Firing

**Check Pixel Loaded:**

```javascript
// Console
console.log(typeof fbq); // Should return "function"
console.log(fbq.queue); // Should show queued events
```

**Test Event:**

```javascript
// Manual test
fbq('track', 'TestEvent', {
    test_param: 'test_value'
});

// Check Network tab for tr? request
```

**1. Advanced Matching Format:**

```javascript
// Wrong - plain text email
fbq('init', '123456789012345', {
    em: 'user@example.com'
});

// Correct - lowercase
fbq('init', '123456789012345', {
    em: 'user@example.com'.toLowerCase()
});
```

**2. Event Deduplication:**

```javascript
// Generate unique event ID
var eventId = 'purchase_' + Date.now();

fbq('track', 'Purchase', {
    value: 99.99,
    currency: 'USD'
}, {
    eventID: eventId
});
```

### GTM Tags Not Firing

**Enable Preview Mode:**

1. Open GTM container
2. Click **Preview**
3. Enter store URL
4. Click **Connect**

**Tag Assistant Shows:**

- **Tags Fired:** Green (working)
- **Tags Not Fired:** Check trigger conditions
- **Tags Failed:** Red (errors)

**1. Variable Not Defined:**

```javascript
// Trigger condition: dataLayer.event equals 'purchase'
// But code pushes: dataLayer.push({'event': 'checkout'})
// Trigger won't fire - event name mismatch
```

**2. Trigger Fires But Tag Doesn't:**

- Check tag configuration
- Verify GA4/Pixel ID correct
- Review tag sequencing
- Check blocking triggers

**3. Data Layer Variable Missing:**

```javascript
// Tag expects: {{ecommerce.transaction_id}}
// But data layer has: {{transactionId}}
// Variable name mismatch
```

## Server-Side Debugging

### Check NopCommerce Logs

```
Administration > System > Log

Filter by:
- Log level: Error, Warning
- Date range: Today
- Message: Search for "analytics", "tracking", plugin name
```

**Common Log Errors:**

```
Error: Could not load file or assembly...
Solution: Plugin dependencies missing, reinstall plugin

Warning: Widget zone not found
Solution: Update widget zone configuration

Error: NullReferenceException in tracking code
Solution: Check for missing data, add null checks
```

### IIS Request Tracing

**Enable Failed Request Tracing:**

```xml
<!-- web.config -->
<system.webServer>
  <tracing>
    <traceFailedRequests>
      <add path="*">
        <traceAreas>
          <add provider="WWW Server" areas="Rewrite,Module,Notification" verbosity="Verbose" />
        </traceAreas>
        <failureDefinitions statusCodes="404,500" />
      </add>
    </traceFailedRequests>
  </tracing>
</system.webServer>
```

### .NET Debug Output

**Add Logging to Plugin:**

```csharp
using Microsoft.Extensions.Logging;

public class TrackingPlugin : BasePlugin
{
    private readonly ILogger<TrackingPlugin> _logger;

    public TrackingPlugin(ILogger<TrackingPlugin> logger)
    {
        _logger = logger;
    }

    public async Task<IViewComponentResult> InvokeAsync()
    {
        _logger.LogInformation("Tracking plugin invoked");

        try
        {
            var settings = await _settingService.LoadSettingAsync<TrackingSettings>();
            _logger.LogInformation($"Measurement ID: {settings.MeasurementId}");

            return View();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error loading tracking plugin");
            return Content("");
        }
    }
}
```

## Testing Checklist

When debugging, test these scenarios:

- [ ] Homepage loads tracking code
- [ ] Product page fires ViewContent event
- [ ] Category page shows product impressions
- [ ] Add to cart fires AddToCart event
- [ ] Checkout page fires InitiateCheckout
- [ ] Order confirmation fires Purchase event
- [ ] Events appear in GA4 DebugView/Meta Test Events
- [ ] No JavaScript console errors
- [ ] Network requests return 200 OK
- [ ] Plugin active and configured
- [ ] Cache cleared
- [ ] Correct store context
- [ ] Cookie consent handled

## Quick Fixes

Try these quick solutions first:

1. **Clear cache:** `Administration > System > Warnings > Clear cache`
2. **Restart application:** IIS Application Pool restart
3. **Reinstall plugin:** Uninstall > Delete > Upload > Install
4. **Test in incognito:** Eliminate browser cache/extensions
5. **Check different browser:** Rule out browser-specific issues
6. **Verify IDs:** Measurement ID, Pixel ID, Container ID
7. **Update plugin:** Check for newer version
8. **Review documentation:** Plugin-specific setup instructions

## Advanced Debugging

### Proxy Tool (Fiddler/Charles)

1. Install Fiddler or Charles Proxy
2. Configure browser to use proxy
3. Monitor all HTTP/HTTPS requests
4. Filter for:
   - `google-analytics.com`
   - `facebook.com/tr`
   - `googletagmanager.com`

### Browser Dev Tools Protocol

```javascript
// Monitor all network events
chrome.devtools.network.onRequestFinished.addListener((request) => {
    if (request.request.url.includes('collect') || request.request.url.includes('/tr')) {
        console.log('Tracking Request:', request);
    }
});
```

## Getting Help

If still not working after troubleshooting:

**1. Gather Information:**
- NopCommerce version
- Plugin name and version
- Browser and version
- Console errors (screenshots)
- Network tab (HAR file)
- Steps to reproduce

**2. Check Resources:**
- Plugin documentation
- NopCommerce forums
- GitHub issues (if open source)
- Stack Overflow

**3. Contact Support:**
- Plugin developer support
- NopCommerce support forums
- Hire a developer

## Next Steps

- **[GA4 Setup](doc:google-analytics/setup/install)** - Proper GA4 configuration
- **[Meta Pixel Setup](doc:meta-ads/setup/install)** - Meta Pixel installation
- **[GTM Setup](doc:google-tag-manager/setup/install)** - Tag Manager configuration
