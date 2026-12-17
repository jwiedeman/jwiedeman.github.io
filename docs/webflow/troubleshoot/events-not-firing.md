---
title: Events not firing
summary: Fix GA4, GTM, and pixel events not firing on Webflow — custom code embed placement, Designer vs published site differences, and page transition debugging
status: imported
order: 2
---

This comprehensive troubleshooting guide helps you diagnose and fix tracking issues when Google Analytics 4, Meta Pixel, Google Tag Manager, or custom events aren't firing on your Webflow website.

## Quick Diagnostic Checklist

Before diving into detailed troubleshooting, check these common issues:

- [ ] **Site is published** (not just saved in Designer)
- [ ] **Testing on published site** (not Webflow Designer or Editor)
- [ ] **Ad blockers disabled** (privacy extensions can block tracking)
- [ ] **Browser console has no errors** (check for JavaScript errors)
- [ ] **Tracking ID is correct** (GA4: G-XXXXXXXXXX, Meta: 16 digits, GTM: GTM-XXXXXXX)
- [ ] **Custom code is in correct location** (Head or Footer)
- [ ] **GTM container is published** (if using GTM)
- [ ] **Hard refresh performed** (Ctrl+Shift+R to bypass cache)

## Understanding Webflow Environments

### Where Tracking Does NOT Work

- **✗ Webflow Designer**: Visual editor, no code execution
- **✗ Webflow Editor**: Content editor, limited functionality
- **✗ Preview mode**: Designer preview, no tracking

### Where Tracking DOES Work

- **✓ Published staging site**: `yoursite.webflow.io` subdomain
- **✓ Published production site**: Your custom domain
- **✓ Both environments**: If code is in Project Settings (site-wide)

**Critical rule**: Always test tracking on published sites, never in the Designer.

## Google Analytics 4 (GA4) Troubleshooting

### Issue: GA4 Not Tracking at All

#### Step 1: Verify GA4 is Installed

1. Open your published site
2. Right-click > **View Page Source**
3. Press Ctrl+F and search for your Measurement ID (`G-XXXXXXXXXX`)
4. Verify the gtag.js script is present

1. Press F12 to open DevTools
2. Go to **Console** tab
3. Type: `gtag`
4. Should return a function, not "undefined"

#### Step 2: Verify Measurement ID

Common mistakes:

- Using old Universal Analytics ID (UA-XXXXXXXXX) instead of GA4 (G-XXXXXXXXXX)
- Using GTM Container ID (GTM-XXXXXXX) in GA4 field
- Typo in Measurement ID

**Solution**: Get correct ID from GA4:

1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **Admin** (bottom left)
3. Select your **Property**
4. Go to **Data Streams**
5. Click your web stream
6. Copy **Measurement ID** (starts with G-)

#### Step 3: Check Installation Method

If using Webflow's native integration:

1. Go to **Project Settings > Integrations**
2. Verify Measurement ID in Google Analytics field
3. Remove ID and re-add if issues persist
4. Publish site

If using custom code:

1. Go to **Project Settings > Custom Code**
2. Verify gtag.js code is in **Head Code**
3. Ensure complete code is present (both `<script>` tags)

#### Step 4: Test in Real-Time Reports

1. Go to GA4 > **Reports > Realtime**
2. Open your site in another browser tab
3. You should see your visit appear within ~10 seconds
4. If not, continue troubleshooting below

### Issue: GA4 Events Not Firing

#### Custom Events Not Showing

**Problem**: Page views work, but custom events don't appear.

1. **Event code not executing**: JavaScript errors preventing execution
2. **Incorrect event syntax**: Malformed gtag() calls
3. **Event wrapped in DOMContentLoaded**: Event fires before GA4 loads
4. **Trigger conditions not met**: Event code never runs

**Debugging steps**:

1. **Check browser console**:

```javascript
// Test event directly in console
gtag('event', 'test_event', {
  'test_parameter': 'test_value'
});
```

If this works, your GA4 is loaded correctly and the issue is with your event code.

2. **Enable debug mode**:

Add to your GA4 config:

Then check **GA4 > Admin > DebugView** for real-time event monitoring.

3. **Check event timing**:

Ensure GA4 loads before your event fires:

```html
<script>
  // Wait for GA4 to load
  function waitForGtag(callback) {
    if (typeof gtag !== 'undefined') {
      callback();
    } else {
      setTimeout(function() { waitForGtag(callback); }, 100);
    }
  }

  waitForGtag(function() {
    // Your event code here
    gtag('event', 'form_submit', {...});
  });
</script>
```

#### Webflow Form Events Not Tracking

**Problem**: Form submission events not firing.

1. **Check form observer code**:

Verify you're using MutationObserver to watch for success message:

```html
<script>
  document.addEventListener('DOMContentLoaded', function() {
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (node.classList && node.classList.contains('w-form-done')) {
            gtag('event', 'form_submit', {...});
          }
        });
      });
    });

    document.querySelectorAll('.w-form').forEach(function(block) {
      observer.observe(block, { childList: true });
    });
  });
</script>
```

2. **Test form submission**:

- Fill out the form on your published site
- Submit the form
- Check for success message
- Check browser console for event firing
- Verify event in GA4 DebugView

3. **Common issues**:

- Code in Designer (won't execute)
- Observer not watching correct element
- Form has no data-name attribute
- Success message class changed

#### Webflow Ecommerce Events Not Tracking

**Problem**: Add to cart, purchase, or other ecommerce events not firing.

1. **Check Webflow.commerce object**:

Open browser console on product page:

```javascript
// Check if Webflow commerce is available
console.log(window.Webflow);
console.log(window.Webflow?.commerce);
```

Should return objects, not undefined.

2. **Wrap in Webflow.push()**:

Ecommerce data may not be immediately available:

```javascript
window.Webflow = window.Webflow || [];
window.Webflow.push(function() {
  const cart = window.Webflow?.commerce?.cart;
  console.log('Cart:', cart);

  // Your tracking code here
});
```

3. **Test on published site with Ecommerce plan**:

- Ecommerce features only work on published sites
- Requires active Webflow Ecommerce plan
- Test with real product additions

## Meta Pixel Troubleshooting

### Issue: Meta Pixel Not Loading

#### Step 1: Verify Pixel Installation

**Check with Meta Pixel Helper**:

1. Install [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
2. Visit your published site
3. Click the extension icon
4. Should show your pixel ID with green checkmark

1. Right-click > View Page Source
2. Search for your Pixel ID (16-digit number)
3. Verify fbq() functions are present

```javascript
// Type in console
typeof fbq
// Should return "function", not "undefined"

// Check pixel ID
fbq.getState().pixels
// Should show your pixel
```

#### Step 2: Verify Pixel ID

1. Go to [Meta Events Manager](https://business.facebook.com/events_manager2)
2. Select your pixel
3. Copy Pixel ID (16-digit number)
4. Verify matches ID in your Webflow code

#### Step 3: Check Installation Location

**In Webflow**:

1. Go to **Project Settings > Custom Code**
2. Pixel code should be in **Head Code**
3. Ensure both `<script>` and `<noscript>` tags are present
4. Publish site

### Issue: Meta Pixel Events Not Firing

#### PageView Not Tracking

**Problem**: Pixel loads but PageView doesn't fire.

1. Verify `fbq('track', 'PageView');` is in base code
2. Check browser console for errors
3. Use Meta Pixel Helper to see events
4. Check Events Manager > Test Events

**Solution**: Ensure base code includes:

```javascript
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView'); // This line is critical
```

#### Custom Events Not Firing

1. **Event code before pixel loads**:

```javascript
// Ensure fbq is loaded first
if (typeof fbq !== 'undefined') {
  fbq('track', 'Lead', {...});
} else {
  console.error('Meta Pixel not loaded');
}
```

2. **Incorrect event syntax**:

```javascript
// Correct
fbq('track', 'Lead', {
  content_name: 'Contact Form'
});

// Incorrect
fbq('track', 'lead'); // Event names are case-sensitive
fbq('track' 'Lead'); // Missing comma
```

3. **Form events not tracking**:

Use same MutationObserver pattern as GA4:

```javascript
const observer = new MutationObserver(function(mutations) {
  mutations.forEach(function(mutation) {
    mutation.addedNodes.forEach(function(node) {
      if (node.classList && node.classList.contains('w-form-done')) {
        fbq('track', 'Lead');
      }
    });
  });
});

document.querySelectorAll('.w-form').forEach(function(block) {
  observer.observe(block, { childList: true });
});
```

#### Purchase Events Not Firing

**Problem**: Purchase event doesn't fire on order confirmation.

1. **Verify on order confirmation page**:

```javascript
// Check if on order confirmation page
if (window.location.pathname.includes('/order-confirmation')) {
  console.log('On order confirmation page');
}
```

2. **Check Webflow order object**:

```javascript
window.Webflow = window.Webflow || [];
window.Webflow.push(function() {
  const order = window.Webflow?.commerce?.order;
  console.log('Order:', order);

  if (order) {
    fbq('track', 'Purchase', {
      value: parseFloat(order.total),
      currency: 'USD'
    });
  }
});
```

3. **Prevent duplicate tracking**:

See [Meta Pixel Event Tracking - Ecommerce](doc:meta-ads/setup/install) for deduplication implementation.

## Google Tag Manager (GTM) Troubleshooting

### Issue: GTM Container Not Loading

#### Step 1: Verify GTM Installation

1. View page source
2. Search for your Container ID (`GTM-XXXXXXX`)
3. Verify both head and body snippets are present

```javascript
// Type in console
dataLayer
// Should return an array, not "undefined"

google_tag_manager
// Should return an object with your container ID
```

#### Step 2: Check Installation Location

**In Webflow**:

1. Head code should be in **Project Settings > Custom Code > Head Code**
2. Body code (noscript) should be in **Footer Code**
3. Both snippets are required
4. Publish site

#### Step 3: Use GTM Preview Mode

1. In GTM, click **Preview** (top right)
2. Enter your published Webflow site URL
3. Click **Connect**
4. Tag Assistant should open and connect
5. If it doesn't connect, GTM isn't loading

**Common GTM installation issues**:

- Missing body snippet (noscript tag)
- Code in wrong location (page-level instead of project-level)
- GTM blocked by ad blocker
- JavaScript error preventing GTM load
- Container not published in GTM

### Issue: GTM Tags Not Firing

#### Tags Not Firing on All Pages

**Problem**: Tags configured for "All Pages" don't fire.

**Debug steps**:

- Click Preview in GTM
- Connect to your site
- Reload page
- Check **Tags Fired** section
- If tag is in "Tags Not Fired", click to see why

2. **Check trigger conditions**:

- Review trigger settings
- Verify trigger type matches your intention
- Check trigger filters aren't excluding pages

3. **Check tag configuration**:

- Verify tag has a trigger assigned
- Check tag is not paused
- Ensure no exceptions are blocking the tag

#### Tags Firing Multiple Times

**Problem**: Same tag fires multiple times on one page.

- GTM installed multiple times (both project and page-level)
- Trigger firing multiple times
- Multiple containers on same page

1. **Remove duplicate GTM installations**:

- Check Project Settings > Custom Code
- Check page-level custom code
- Remove duplicates, keep only one

2. **Adjust trigger settings**:

- Change from "All Pages" to "Page View - DOM Ready" or "Window Loaded"
- Use trigger groups to consolidate
- Add firing limits if needed

3. **Check for multiple containers**:

```javascript
// Check number of GTM containers
console.log(Object.keys(google_tag_manager));
// Should show one container ID
```

#### Form Triggers Not Working

**Problem**: Form submission triggers don't fire in Webflow.

1. **Enable Form variables**:

- In GTM, go to **Variables**
- Click **Configure** (Built-In Variables)
- Enable all Form variables

2. **Use custom trigger for Webflow forms**:

Instead of built-in form trigger, push to data layer:

```javascript
const observer = new MutationObserver(function(mutations) {
  mutations.forEach(function(mutation) {
    mutation.addedNodes.forEach(function(node) {
      if (node.classList && node.classList.contains('w-form-done')) {
        dataLayer.push({
          'event': 'webflow_form_success'
        });
      }
    });
  });
});

document.querySelectorAll('.w-form').forEach(function(block) {
  observer.observe(block, { childList: true });
});
```

Then create a Custom Event trigger in GTM:

- Trigger Type: **Custom Event**
- Event name: `webflow_form_success`

## Common Cross-Platform Issues

### Issue: Ad Blockers Blocking Tracking

**Problem**: Tracking works for you but not for all users.

1. Test in incognito mode with extensions disabled
2. Use GTM to reduce blocking (GTM is blocked less than direct pixels)
3. Consider server-side tracking for critical data
4. Accept some data loss from privacy-conscious users

### Issue: Browser Console Errors

**Problem**: JavaScript errors preventing tracking code execution.

**Debug steps**:

1. Open browser console (F12)
2. Look for red error messages
3. Click error to see stack trace
4. Common errors:

```
Uncaught ReferenceError: gtag is not defined
Uncaught ReferenceError: fbq is not defined
Uncaught SyntaxError: Unexpected token
```

- Ensure tracking code loads before event code
- Fix syntax errors in custom code
- Wrap event code in try-catch to prevent cascading failures

### Issue: Cache Preventing Updates

**Problem**: Changes not appearing after republishing.

1. **Hard refresh**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. **Clear browser cache**: Settings > Clear browsing data
3. **Incognito mode**: Test in private browsing
4. **Wait for CDN**: Webflow CDN can take 5-10 minutes to propagate
5. **Different browser**: Test in different browser
6. **Different device**: Check on mobile or another computer

### Issue: Tracking Works on Staging, Not Production

**Problem**: Tracking works on `yoursite.webflow.io` but not custom domain.

1. **Republish to custom domain**: Ensure latest code is published
2. **Check DNS**: Verify custom domain points to Webflow
3. **Clear CDN cache**: Contact Webflow support if issue persists
4. **Update cookie domain**: If using domain-specific settings:

```javascript
gtag('config', 'G-XXXXXXXXXX', {
  'cookie_domain': 'yourdomain.com' // Update to match custom domain
});
```

## Advanced Debugging Techniques

### Network Tab Analysis

1. Open DevTools (F12)
2. Go to **Network** tab
3. Reload page
4. Filter by:
   - `google-analytics` for GA4
   - `facebook` for Meta Pixel
   - `googletagmanager` for GTM
5. Check for:
   - ✓ 200 status codes (success)
   - ✗ 404 (not found) or failed requests
6. Click requests to see parameters sent

### Using Debugging Tools

**Google Tag Assistant**:

- [Chrome Extension](https://tagassistant.google.com/)
- Shows all Google tags (GA4, GTM, Ads)
- Real-time tag firing
- Error detection

- [Chrome Extension](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
- Shows Meta Pixel status
- Real-time event monitoring
- Error diagnostics

- Built into GTM
- Real-time tag monitoring
- Data layer inspection
- Trigger debugging

### Console Logging for Debugging

Add temporary debug logs:

```javascript
console.log('=== Tracking Debug ===');

// Check if tools are loaded
console.log('gtag loaded:', typeof gtag !== 'undefined');
console.log('fbq loaded:', typeof fbq !== 'undefined');
console.log('dataLayer exists:', typeof dataLayer !== 'undefined');

// Log when events fire
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM ready, initializing tracking...');

  // Your tracking code with logs
  gtag('event', 'test', {});
  console.log('GA4 event sent');

  fbq('track', 'PageView');
  console.log('Meta Pixel event sent');
});
```

## Getting Additional Help

### Webflow Support

- **Webflow Forum**: [forum.webflow.com](https://forum.webflow.com/)
- **Webflow Support**: Chat support for paid plans

### Platform Support

- **GA4 Help**: [support.google.com/analytics](https://support.google.com/analytics)
- **Meta Business Help**: [facebook.com/business/help](https://www.facebook.com/business/help)
- **GTM Help**: [support.google.com/tagmanager](https://support.google.com/tagmanager)

### Professional Help

- **Analytics Consultants**: Hire tracking specialists
- **Webflow Experts**: [experts.webflow.com](https://experts.webflow.com/)
- **Development Agencies**: Full-service implementation

## Next Steps

- **[GA4 Setup Guide](doc:google-analytics/setup/install)** - Install GA4 correctly
- **[Meta Pixel Setup](doc:meta-ads/setup/install)** - Install Meta Pixel correctly
- **[GTM Setup](doc:google-tag-manager/setup/install)** - Install GTM correctly
- **[LCP Optimization](doc:webflow/troubleshoot/slow-loading)** - Improve performance
- **[CLS Fixes](doc:webflow/troubleshoot/layout-shift)** - Fix layout shifts
