---
title: Common problems
summary: Diagnose and fix common Cs Cart tracking issues.
status: imported
order: 1
---

This comprehensive troubleshooting guide helps you diagnose and fix common issues with analytics tracking and performance optimization in CS-Cart.

## Quick Diagnostics

### Issue Categories

Choose the category that best matches your issue:

**Performance Issues:**
- [Slow page load times](#performance-overview)
- [Poor Core Web Vitals scores](#core-web-vitals)
- [Large Cumulative Layout Shift (CLS)](doc:cs-cart/troubleshoot/layout-shift)
- [Slow Largest Contentful Paint (LCP)](doc:cs-cart/troubleshoot/slow-loading)

**Tracking Issues:**
- [Events not firing](doc:cs-cart/troubleshoot/events-not-firing)
- [Duplicate events](#duplicate-tracking)
- [Missing data in reports](#missing-data)
- [GTM not loading](#gtm-issues)

**Integration Issues:**
- [Google Analytics not tracking](#google-analytics-issues)
- [Meta Pixel not working](#meta-pixel-issues)
- [Ecommerce data missing](#ecommerce-tracking-issues)

## Performance Overview

### Core Web Vitals

Google's Core Web Vitals measure user experience:

1. **Largest Contentful Paint (LCP)** - Loading performance
   - Target: < 2.5 seconds
   - [LCP Troubleshooting Guide](doc:cs-cart/troubleshoot/slow-loading)

2. **Cumulative Layout Shift (CLS)** - Visual stability
   - Target: < 0.1
   - [CLS Troubleshooting Guide](doc:cs-cart/troubleshoot/layout-shift)

3. **First Input Delay (FID)** / **Interaction to Next Paint (INP)** - Interactivity
   - FID Target: < 100ms
   - INP Target: < 200ms

### Common CS-Cart Performance Issues

#### 1. Slow Server Response Time

**Symptoms:**
- Long Time to First Byte (TTFB)
- Slow backend operations
- Database queries taking too long

**Enable CS-Cart Caching:**
1. Go to **Administration → Storage**
2. Enable **File cache**
3. Enable **Template cache**
4. Enable **Block cache**
5. Configure **Redis** or **Memcached** for better performance

**Optimize Database:**
```bash
# SSH into server
cd /path/to/cscart

# Optimize database tables
php admin.php --dispatch=database.cleanup
```

**Use PHP OPcache:**
```ini
# php.ini configuration
opcache.enable=1
opcache.memory_consumption=256
opcache.interned_strings_buffer=16
opcache.max_accelerated_files=10000
opcache.validate_timestamps=0
```

#### 2. Large JavaScript Files

**Symptoms:**
- Long script evaluation time
- Blocking JavaScript
- Poor Time to Interactive (TTI)

**Defer Non-Critical Scripts:**
```html
<script src="script.js" defer></script>
```

**Async Load Analytics:**
```html
<script async src="https://www.googletagmanager.com/gtag/js"></script>
```

**Minify JavaScript:**
1. **Design → Themes → [Theme] → Settings**
2. Enable **Minimize JavaScript files**

#### 3. Unoptimized Images

**Symptoms:**
- Slow LCP
- High page weight
- Long download times

**Use CS-Cart Image Optimization:**
1. **Settings → Thumbnails**
2. Configure appropriate image sizes
3. Enable **WebP** format if supported

**Lazy Load Images:**
```html
<img src="image.jpg" loading="lazy" alt="Product">
```

**Use CDN:**
Configure CS-Cart to serve images from CDN:
1. **Settings → General → CDN**
2. Enter CDN URL
3. Configure image paths

## Tracking Issues

### Google Analytics Issues

#### GA4 Not Tracking

**Check Installation:**
```javascript
// Browser console
console.log(typeof gtag); // Should return 'function'
console.log(window.dataLayer); // Should show array
```

**Verify Measurement ID:**
1. View page source
2. Search for "G-"
3. Verify ID matches your GA4 property

**Common Fixes:**
1. Clear CS-Cart cache: **Administration → Storage → Clear cache**
2. Check for JavaScript errors in console
3. Disable browser extensions (ad blockers)
4. Verify tracking code is in `<head>` section

#### No Ecommerce Data

**Verify Events:**
1. Install [GA Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger)
2. Enable debug mode
3. Complete test purchase
4. Check console for ecommerce events

**Check Event Parameters:**
```javascript
// Console
dataLayer.filter(obj => obj.event === 'purchase')
```

**Common Issues:**
- Missing `transaction_id` parameter
- Incorrect data types (string instead of number)
- Events firing before GA4 initialization
- Template not included on confirmation page

### GTM Issues

#### GTM Container Not Loading

**Diagnose:**
```javascript
// Browser console
console.log(typeof google_tag_manager); // Should return 'object'
```

**Network Check:**
1. Open Developer Tools (F12)
2. Network tab
3. Filter by "gtm"
4. Reload page
5. Look for `gtm.js` request

**Common Fixes:**
1. Verify container ID is correct (GTM-XXXXXXX)
2. Check both `<head>` and `<body>` snippets are installed
3. Clear CS-Cart cache
4. Disable firewall/security plugins temporarily
5. Check server doesn't block Google domains

#### Tags Not Firing

**Debug in Preview Mode:**
1. In GTM, click **Preview**
2. Enter your CS-Cart URL
3. Check **Tags Fired** vs. **Tags Not Fired**
4. Review trigger conditions

**Common Issues:**
- Trigger conditions not met
- Variable values incorrect
- Tag sequencing issues
- Blocking triggers active

### Meta Pixel Issues

#### Pixel Not Detected

**Use Pixel Helper:**
1. Install [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper)
2. Visit your store
3. Check for pixel detection

**Verify Installation:**
```javascript
// Browser console
console.log(typeof fbq); // Should return 'function'
```

**Common Fixes:**
1. Verify Pixel ID is correct
2. Check pixel code is in `<head>` section
3. Look for JavaScript errors
4. Clear cache
5. Test in incognito mode

#### Events Not Tracking

**Check Events Manager:**
1. Go to [Meta Events Manager](https://business.facebook.com/events_manager)
2. Click **Test Events**
3. Enter your URL
4. Perform actions

**Debug Events:**
```javascript
// Enable debug mode
fbq('set', 'debug', true);

// Check if event fired
console.log(fbq.queue);
```

**Common Issues:**
- Events fire before pixel initialization
- Incorrect event syntax
- Missing parameters
- Ad blockers

## Duplicate Tracking

### Identifying Duplicates

**Check GA4:**
1. **Reports → Realtime**
2. Perform action (e.g., add to cart)
3. Count events in real-time view

**Check GTM Preview:**
1. Enable Preview mode
2. Perform action
3. Check how many times tag fires

### Common Causes

1. **Multiple Installations**
   - Manual code + GTM
   - Manual code + CS-Cart add-on
   - Code in multiple template files

2. **Event Listeners**
   - Multiple listeners on same element
   - Event bubbling issues
   - Not removing duplicate listeners

3. **Template Includes**
   - Same template included multiple times
   - Hook firing multiple times

### Solutions

**Search for Duplicate Code:**
```bash
# SSH into server
cd design/themes/your_theme

# Search for GA4 tracking
grep -r "gtag('config'" .

# Search for GTM container
grep -r "GTM-" .

# Search for Meta Pixel
grep -r "fbq('init'" .
```

**Remove Duplicates:**
1. Choose one implementation method (preferably GTM)
2. Remove all other instances
3. Clear cache
4. Test thoroughly

**Prevent Purchase Duplicates:**
```javascript
// Use session storage
var orderId = '12345';
if (!sessionStorage.getItem('tracked_' + orderId)) {
  // Track purchase
  sessionStorage.setItem('tracked_' + orderId, 'true');
}
```

## Missing Data

### Transaction Data Missing

**Check Order Status:**
- Tracking code on order confirmation page
- Code fires only for completed orders
- Verify order status triggers confirmation page

**Verify Template Path:**
```
design/themes/[theme]/templates/views/checkout/components/order_notification.tpl
```

**Check Smarty Variables:**
```smarty
{* Debug order data *}
{if $order_info}
  <!-- Order ID: {$order_info.order_id} -->
  <!-- Total: {$order_info.total} -->
{else}
  <!-- No order info available -->
{/if}
```

### Product Data Missing

**Verify Product Variables:**
```smarty
{* Debug product data *}
<!-- Product ID: {$product.product_id} -->
<!-- Product Name: {$product.product} -->
<!-- Price: {$product.price} -->
```

**Check Template Hooks:**
Ensure templates are included via proper hooks:
```smarty
{hook name="index:scripts"}
  {* Your tracking code *}
{/hook}
```

## Cache Issues

### Clear All Caches

**CS-Cart Admin:**
1. **Administration → Storage → Clear cache**
2. Select **All**
3. Click **Clear**

**Command Line:**
```bash
cd /path/to/cscart
rm -rf var/cache/*
rm -rf var/compiled/*
```

**Browser Cache:**
1. Open Developer Tools (F12)
2. Right-click refresh button
3. Select **Empty Cache and Hard Reload**

### Disable Cache for Testing

**Temporarily disable:**
```php
// config.local.php
$config['tweaks']['disable_cache'] = true;
```

**Remember to re-enable after testing!**

## AJAX Issues

### AJAX Events Not Tracking

**CS-Cart AJAX Endpoints:**
- Add to cart: `checkout.add`
- Update cart: `checkout.update`
- Wishlist: `wishlist.add`

**Hook into AJAX Responses:**
```javascript
$(document).ajaxComplete(function(event, xhr, settings) {
  if (settings.url.indexOf('checkout.add') !== -1) {
    // Track event
    console.log('Add to cart AJAX completed');
  }
});
```

**Debug AJAX:**
```javascript
// Log all AJAX calls
$(document).ajaxSend(function(event, xhr, settings) {
  console.log('AJAX Request:', settings.url);
});

$(document).ajaxComplete(function(event, xhr, settings) {
  console.log('AJAX Response:', xhr.responseText);
});
```

## Browser Compatibility

### Test in Multiple Browsers

- Chrome (most analytics tools optimized for Chrome)
- Firefox
- Safari (may have tracking restrictions)
- Edge

### Safari Tracking Prevention

**Issues:**
- ITP (Intelligent Tracking Prevention)
- Cookie restrictions
- Shorter cookie lifetime

**Solutions:**
1. Implement server-side tracking (Conversions API, Measurement Protocol)
2. Use first-party cookies
3. Consider CNAME tracking for GA4

## Security and Privacy

### GDPR Compliance

**Cookie Consent Integration:**
```javascript
// Wait for consent before initializing
function initTracking() {
  // Initialize GA4
  gtag('config', 'G-XXXXXXXXXX');

  // Initialize Meta Pixel
  fbq('init', 'PIXEL_ID');
}

// Check CS-Cart consent
if (Tygh.consent_accepted) {
  initTracking();
}
```

**Disable Tracking:**
```javascript
// GA4
window['ga-disable-G-XXXXXXXXXX'] = true;

// Meta Pixel
fbq('consent', 'revoke');
```

## Useful Debugging Tools

### Browser Extensions
- **Google Analytics Debugger** - GA debugging
- **Meta Pixel Helper** - Facebook Pixel debugging
- **Tag Assistant** - GTM debugging
- **dataLayer Inspector** - Data layer monitoring

### Browser Console Commands

**Check for Tracking Scripts:**
```javascript
// GA4
console.log(typeof gtag);
console.log(window.dataLayer);

// GTM
console.log(typeof google_tag_manager);

// Meta Pixel
console.log(typeof fbq);
```

**Monitor Events:**
```javascript
// Log all dataLayer pushes
var originalPush = dataLayer.push;
dataLayer.push = function() {
  console.log('DataLayer:', arguments);
  return originalPush.apply(dataLayer, arguments);
};
```

### Network Analysis

**Check Tracking Requests:**
1. Open Developer Tools (F12)
2. Network tab
3. Filter by:
   - `google-analytics.com` (GA4)
   - `googletagmanager.com` (GTM)
   - `facebook.com/tr` (Meta Pixel)

## Getting Help

### CS-Cart Support
- [CS-Cart Forums](https://forum.cs-cart.com/)
- [CS-Cart Documentation](https://docs.cs-cart.com/)
- Support ticket system

### Analytics Platform Support
- [Google Analytics Help](https://support.google.com/analytics)
- [GTM Community](https://www.en.advertisercommunity.com/t5/Google-Tag-Manager/ct-p/Google-Tag-Manager)
- [Meta Business Help](https://www.facebook.com/business/help)

### Community Resources
- CS-Cart developers on Stack Overflow
- Analytics communities on Reddit
- Developer forums

## Prevention Best Practices

### 1. Test Before Deploying
- Use staging environment
- Test all tracking implementations
- Verify data in debug mode

### 2. Document Your Setup
- List all tracking codes installed
- Document custom implementations
- Keep track of template modifications

### 3. Regular Monitoring
- Check analytics daily
- Review Events Manager weekly
- Monitor Core Web Vitals monthly

### 4. Keep Updated
- Update CS-Cart regularly
- Update tracking codes when needed
- Monitor platform changes (iOS updates, browser changes)

### 5. Use Version Control
- Track template changes
- Document add-on installations
- Keep rollback capability

## Next Steps

Browse specific troubleshooting guides:

- [LCP Performance Issues](doc:cs-cart/troubleshoot/slow-loading)
- [CLS Layout Shift Problems](doc:cs-cart/troubleshoot/layout-shift)
- [Tracking Events Not Firing](doc:cs-cart/troubleshoot/events-not-firing)

Or return to [Integration Guides](doc:cs-cart) to review setup instructions.
