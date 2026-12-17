---
title: "Mobile redirects"
group: "Pages on phones"
order: 3
summary: Fix mobile redirect issues including redirect chains, loops, and improper mobile URL configurations
status: imported
---

## What This Means

Mobile redirects occur when a website serves different URLs for mobile and desktop versions. When configured incorrectly, these redirects can create loops, chains, or errors that prevent mobile users from accessing your site properly.

### Common Mobile Redirect Issues

**Redirect Loops:**
- Desktop URL redirects to mobile URL
- Mobile URL redirects back to desktop URL
- User stuck in infinite redirect cycle

**Redirect Chains:**
- Desktop → Mobile → Final Mobile URL
- Multiple hops add latency
- Slows page load significantly

**Incorrect Redirects:**
- Desktop homepage redirects to mobile homepage
- But deep links don't have mobile equivalents
- Users land on wrong page

**Modern Best Practice:**
- Use responsive design (one URL for all devices)
- Avoid separate mobile URLs (m.example.com)
- Eliminates redirect issues entirely

### Impact on Your Business

**User Experience:**
- Slow page loads from redirect chains
- Error pages from broken redirects
- Users unable to access content
- Frustration from wrong landing pages

**Performance:**
- Each redirect adds 200-500ms latency
- Multiple redirects compound delays
- Poor Core Web Vitals scores
- Higher bounce rates

**SEO Impact:**
- Google penalizes redirect chains
- Duplicate content issues with mobile/desktop URLs
- Link equity split between URLs
- Mobile-first indexing complications
- Crawl budget wasted on redirects

## Common Causes

### Separate Mobile Domain

```
Desktop: www.example.com
Mobile:  m.example.com

Problem: Requires redirects for mobile users
```

### Faulty Redirect Logic

```apache
# Wrong: Creates redirect loop
RewriteCond %{HTTP_USER_AGENT} Mobile
RewriteRule ^(.*)$ http://m.example.com/$1 [R=302,L]

# But mobile site also has:
RewriteCond %{HTTP_HOST} ^m\.example\.com$
RewriteCond %{HTTP_USER_AGENT} !Mobile
RewriteRule ^(.*)$ http://www.example.com/$1 [R=302,L]
```

### Missing Mobile URLs

```
Desktop: www.example.com/products/item-123
Mobile redirect: m.example.com/products/item-123
Problem: Mobile URL doesn't exist, shows 404
```

### JavaScript Redirects

```javascript
// Wrong: Client-side redirect adds delay
if (/Mobile/.test(navigator.userAgent)) {
  window.location = 'http://m.example.com';
}
```

### Redirect Chains

```
User requests: www.example.com/page
1. HTTP → HTTPS redirect (301)
2. Non-www → www redirect (301)
3. Desktop → Mobile redirect (302)
4. Final destination: m.example.com/page

Problem: 4 redirects = significant delay
```

## How to Diagnose

### Method 1: Mobile-Friendly Test

1. Visit [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Enter your URL
3. Click "Test URL"
4. Check for redirect warnings
5. Review the loading experience

**What to Look For:**
- "Page redirects mobile users" warning
- Multiple redirects detected
- Final URL different from requested URL

### Method 2: Chrome DevTools Network Tab

1. Open DevTools (`F12`)
2. Go to Network tab
3. Enable device toolbar (`Ctrl+Shift+M`)
4. Select mobile device
5. Enter URL and press Enter
6. Check first request

**What to Look For:**
- Status codes 301, 302, 307, 308
- Multiple redirect entries
- "Redirect chain" warnings
- Final URL vs. initial URL

### Method 3: HTTP Header Checking

Use online tools or curl:

```bash
# Check redirect chain
curl -I -L -A "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)" https://www.example.com

# Look for:
# HTTP/1.1 301 Moved Permanently
# Location: http://m.example.com
```

Online tools:
- [Redirect Checker](https://httpstatus.io/)
- [Redirect Mapper](https://www.redirect-checker.org/)

**What to Look For:**
- Number of redirects (should be 0-1)
- Redirect types (301 vs 302)
- Final destination URL
- Total redirect time

### Method 4: Google Search Console

1. Open Google Search Console
2. Go to "Coverage" report
3. Look for "redirect errors"
4. Check "Mobile Usability" report

**What to Look For:**
- "Redirect error" issues
- "Faulty redirects" warnings
- Pages with mobile redirect problems
- Trend over time

### Method 5: Real Device Testing

1. Test URL on actual mobile device
2. Use different mobile browsers
3. Clear cache between tests
4. Monitor page load time

**What to Look For:**
- Unexpected URL changes
- Slow page loads
- Error messages
- Wrong page displayed

## General Fixes

### Fix 1: Use Responsive Design (Best Practice)

**Recommended:** One URL for all devices

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- Same HTML for all devices -->
  <!-- CSS handles responsive layout -->
</body>
</html>
```

```css
/* Responsive CSS */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .container {
    padding: 16px;
  }
}
```

**Benefits:**
- No redirects needed
- One URL to maintain
- Better SEO
- Simpler implementation

### Fix 2: Remove Mobile Redirects

If using separate mobile URLs, migrate to responsive design:

1. **Create responsive design**
2. **301 redirect mobile URLs to desktop URLs**
3. **Update internal links**
4. **Update sitemaps**
5. **Monitor in Search Console**

```apache
# .htaccess: Redirect mobile subdomain to main site
RewriteEngine On
RewriteCond %{HTTP_HOST} ^m\.example\.com$ [NC]
RewriteRule ^(.*)$ https://www.example.com/$1 [R=301,L]
```

### Fix 3: Fix Redirect Chains

Eliminate unnecessary redirects:

```apache
# Before: Multiple redirects
# HTTP → HTTPS
# non-www → www
# Desktop → Mobile

# After: Single redirect (if needed)
RewriteEngine On

# Combine all redirects into one
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteRule ^(.*)$ https://www.example.com/$1 [R=301,L]
```

### Fix 4: Implement Proper Mobile Detection (If Required)

If you must use separate mobile URLs:

```apache
# Server-side redirect (faster than JavaScript)
RewriteEngine On
RewriteCond %{HTTP_HOST} !^m\. [NC]
RewriteCond %{HTTP_USER_AGENT} "android|blackberry|iphone|ipod|iemobile|opera mobile|palmos|webos" [NC]
RewriteCond %{REQUEST_URI} !^/mobile-redirect-check
RewriteRule ^(.*)$ http://m.example.com/$1 [R=302,L]

# Prevent redirect loop
RewriteCond %{HTTP_HOST} ^m\. [NC]
RewriteCond %{HTTP_USER_AGENT} !"android|blackberry|iphone|ipod|iemobile|opera mobile|palmos|webos" [NC]
RewriteRule ^(.*)$ http://www.example.com/$1 [R=302,L]
```

### Fix 5: Add Vary: User-Agent Header

Tell caching systems about mobile content:

```apache
# Indicate content varies by user agent
<FilesMatch "\.(html|php)$">
  Header set Vary "User-Agent"
</FilesMatch>
```

Or in PHP:

```php
<?php
header('Vary: User-Agent');
?>
```

### Fix 6: Implement rel="alternate" and rel="canonical"

For separate mobile URLs, tell search engines about the relationship:

**On Desktop Page:**
```html
<!-- Desktop page -->
<link rel="alternate" media="only screen and (max-width: 640px)"
      href="https://m.example.com/page">
```

**On Mobile Page:**
```html
<!-- Mobile page -->
<link rel="canonical" href="https://www.example.com/page">
```

### Fix 7: Use Dynamic Serving

Same URL, different HTML based on device:

```php
<?php
function isMobile() {
  return preg_match("/(android|avantgo|blackberry|bolt|boost|cricket|docomo|fone|hiptop|mini|mobi|palm|phone|pie|tablet|up\.browser|up\.link|webos|wos)/i", $_SERVER["HTTP_USER_AGENT"]);
}

if (isMobile()) {
  include 'mobile-template.php';
} else {
  include 'desktop-template.php';
}

// Important: Set Vary header
header('Vary: User-Agent');
?>
```

## Testing & Validation

After fixing mobile redirects:

### Step 1: Test Redirect Chain

1. Use [Redirect Checker](https://httpstatus.io/)
2. Enter your URL
3. Select mobile user agent
4. Verify:
   - Maximum 1 redirect (or 0 for responsive)
   - No redirect loops
   - Correct final URL

### Step 2: Mobile-Friendly Test

1. Run [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Verify no redirect warnings
3. Check page loads correctly
4. Confirm mobile usability

### Step 3: Test Multiple Entry Points

Test redirects for:
- Homepage: `www.example.com`
- Deep links: `www.example.com/products/item-123`
- Campaigns: `www.example.com/landing-page?utm_source=ad`
- HTTPS and HTTP versions
- www and non-www versions

### Step 4: Performance Testing

Using Chrome DevTools:

1. Open Network tab
2. Enable mobile device simulation
3. Clear cache
4. Load page
5. Check redirect time:
   - 0 redirects: 0ms (best)
   - 1 redirect: < 200ms (acceptable)
   - 2+ redirects: Fix immediately

### Step 5: Search Console Monitoring

1. Check Google Search Console
2. Monitor "Mobile Usability" report
3. Verify no new redirect errors
4. Watch for coverage issues
5. Monitor mobile traffic trends

## Common Mistakes

1. **Using 302 instead of 301** - Temporary vs. permanent redirects
2. **JavaScript redirects on desktop content** - Adds unnecessary delay
3. **Not testing deep links** - Homepage works, but other pages don't
4. **Forgetting query parameters** - Redirects drop UTM parameters
5. **Redirect loops** - Mobile and desktop redirect to each other
6. **Not updating canonical tags** - Causes duplicate content issues
7. **Separate mobile URLs without proper setup** - SEO and UX problems
8. **Not setting Vary: User-Agent** - Caching issues

## Migration Checklist

If moving from separate mobile URLs to responsive design:

1. **Preparation**
   - [ ] Create responsive design
   - [ ] Test thoroughly across devices
   - [ ] Document all mobile URLs

2. **Implementation**
   - [ ] Set up 301 redirects from mobile to desktop URLs
   - [ ] Update internal links
   - [ ] Update XML sitemaps
   - [ ] Remove mobile subdomain from DNS (after verification)

3. **Verification**
   - [ ] Test all redirects
   - [ ] Verify no redirect chains
   - [ ] Check Google Search Console
   - [ ] Monitor rankings and traffic
   - [ ] Update robots.txt if needed

4. **Post-Launch**
   - [ ] Monitor Search Console for 30 days
   - [ ] Check for crawl errors
   - [ ] Verify mobile traffic maintained
   - [ ] Update Google Analytics views
