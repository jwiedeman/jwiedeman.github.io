---
title: Slow loading (LCP)
summary: Speed up 3dcart/Shift4Shop LCP by optimizing product images, managing storefront scripts, and tuning Shift4Shop theme performance.
status: imported
order: 3
---

Largest Contentful Paint (LCP) measures how quickly the main content of your 3dcart/Shift4Shop store loads. Poor LCP directly impacts SEO rankings and conversion rates.

## 3dcart/Shift4Shop-Specific LCP Issues

### 1. Unoptimized Hero Images

The most common LCP issue on 3dcart/Shift4Shop stores is large, unoptimized hero/banner images.

**Problem**: Large homepage banner images loading slowly.

**Diagnosis**:
- Run [PageSpeed Insights](https://pagespeed.web.dev/)
- Check if hero image is flagged as LCP element
- Look for "Properly size images" warning
- Check "Defer offscreen images" recommendation

#### A. Optimize Image Files Before Upload

**Best practices:**
- Maximum width: 1920px for full-width banners
- Maximum file size: 200KB for hero images
- Use JPG for photos, PNG for graphics
- Compress images before upload

**Tools:**
- [TinyPNG](https://tinypng.com/) - Online compression
- [ImageOptim](https://imageoptim.com/) - Desktop app (Mac)
- [Squoosh](https://squoosh.app/) - Google's image optimizer
- Photoshop "Save for Web" feature

**Steps:**
1. Resize image to appropriate dimensions
2. Compress to 70-85% quality
3. Upload optimized version to 3dcart
4. Test LCP improvement

#### B. Use Responsive Images

Serve appropriate image sizes for different screen sizes:

```html
<!-- Add to homepage template or via HTML block -->
<picture>
  <source media="(max-width: 768px)" srcset="/images/hero-mobile.jpg">
  <source media="(max-width: 1200px)" srcset="/images/hero-tablet.jpg">
  <img src="/images/hero-desktop.jpg" alt="Hero Banner"
       width="1920" height="600" loading="eager">
</picture>
```

**Key points:**
- Mobile image: ~800px wide
- Tablet image: ~1200px wide
- Desktop image: ~1920px wide
- Always include `width` and `height` attributes
- Use `loading="eager"` for above-fold images

#### C. Preload Hero Image

Add to Global Header to prioritize hero image loading:

```html
<!-- Only on homepage -->
<script>
  if (window.location.pathname === '/' || window.location.pathname === '/default.asp') {
    var link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/images/hero-banner.jpg'; // Your hero image path
    document.head.appendChild(link);
  }
</script>
```

**Or use static link tag:**

```html
<link rel="preload" as="image" href="/images/hero-banner.jpg">
```

**Important**: Only preload the LCP image. Preloading too many resources hurts performance.

### 2. Global Footer JavaScript Blocking Render

Scripts in Global Footer can delay LCP if they block rendering.

**Problem**: Tracking scripts and modules loading synchronously.

**Diagnosis**:
1. Open Chrome DevTools (F12)
2. Go to Performance tab
3. Record page load
4. Look for long "Scripting" bars
5. Identify blocking scripts

#### A. Use Async/Defer Attributes

Add async or defer to scripts in Global Footer:

```html
<!-- Before: Blocking -->
<script src="/path/to/script.js"></script>

<!-- After: Non-blocking -->
<script src="/path/to/script.js" defer></script>

<!-- For independent scripts -->
<script src="/path/to/script.js" async></script>
```

**When to use:**
- `defer`: Scripts that need to run in order
- `async`: Independent scripts (analytics, ads)

#### B. Move Non-Critical Scripts to Bottom

Ensure scripts are at the very bottom of Global Footer:

```html
<!-- Global Footer Structure -->

<!-- Critical inline styles first -->
<style>
  /* Minimal critical CSS */
</style>

<!-- Page content -->

<!-- Scripts at very bottom -->
<script defer src="/scripts/theme.js"></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-XXXX"></script>
```

#### C. Delay Non-Critical Scripts

Delay analytics and marketing scripts until after page load:

```html
<script>
  // Wait for page load before loading scripts
  window.addEventListener('load', function() {
    // Load GTM after page loads
    setTimeout(function() {
      var gtmScript = document.createElement('script');
      gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-XXXX';
      gtmScript.async = true;
      document.head.appendChild(gtmScript);
    }, 1000); // Delay 1 second
  });
</script>
```

### 3. Third-Party Modules Impact

3dcart/Shift4Shop modules can significantly impact LCP.

**Problem**: Modules loading scripts and resources that block rendering.

**Diagnosis**:
1. Check installed modules (Settings → Modules)
2. Test LCP with modules disabled
3. Enable modules one at a time
4. Identify problematic modules

**Common problematic modules:**
- Live chat widgets
- Review/rating systems
- Social proof apps
- Popup/email capture tools
- Heavy theme customization modules

#### A. Remove Unused Modules

**Steps:**
1. Go to **Settings → Modules**
2. Review each installed module
3. Uninstall modules you're not actively using
4. Test LCP after each removal

**Important**: Uninstall, don't just disable. Disabled modules may still load code.

#### B. Replace Heavy Modules

Find lighter alternatives:
- Use native 3dcart features instead of modules
- Choose lightweight modules
- Consolidate functionality (use one module instead of three)

#### C. Delay Module Loading

For essential modules that impact LCP:

```html
<script>
  // Delay module scripts
  window.addEventListener('load', function() {
    setTimeout(function() {
      // Load module script
      var moduleScript = document.createElement('script');
      moduleScript.src = '/modules/example/script.js';
      document.body.appendChild(moduleScript);
    }, 2000);
  });
</script>
```

### 4. Theme CSS and JavaScript

Theme files can block rendering if not optimized.

**Problem**: Large CSS and JS files blocking render.

**Diagnosis**:
- Run PageSpeed Insights
- Look for "Eliminate render-blocking resources"
- Check "Reduce unused CSS" warnings
- Note theme file sizes in Network tab

#### A. Inline Critical CSS

Add critical above-fold CSS inline in Global Header:

```html
<!-- Global Header -->
<style>
  /* Critical CSS for above-fold content */
  .header {
    background: #fff;
    height: 80px;
  }
  .hero-banner {
    width: 100%;
    height: 600px;
  }
  /* Add only styles needed for initial view */
</style>
```

#### B. Defer Non-Critical CSS

Load full stylesheet asynchronously:

```html
<!-- Global Header -->
<link rel="preload" href="/themes/your-theme/styles.css" as="style"
      onload="this.onload=null;this.rel='stylesheet'">
<noscript>
  <link rel="stylesheet" href="/themes/your-theme/styles.css">
</noscript>
```

#### C. Minimize Theme JavaScript

- Remove unused JavaScript features
- Combine multiple JS files
- Minify JavaScript files
- Use defer attribute:

```html
<script src="/themes/your-theme/theme.js" defer></script>
```

### 5. Web Fonts Loading

**Problem**: Font loading blocks text rendering.

**Diagnosis**:
- Check for font files in Network tab
- Look for "flash of unstyled text" (FOUT)
- Check font file sizes

#### A. Use Font-Display Swap

```html
<!-- Global Header -->
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('/fonts/custom-font.woff2') format('woff2');
    font-display: swap; /* Show fallback immediately */
    font-weight: 400;
    font-style: normal;
  }
</style>
```

#### B. Preload Critical Fonts

```html
<!-- Global Header -->
<link rel="preload" href="/fonts/custom-font.woff2"
      as="font" type="font/woff2" crossorigin>
```

#### C. Use System Fonts

For best performance, use system fonts:

### 6. Server Response Time

Slow server response delays everything.

**Problem**: TTFB (Time to First Byte) over 600ms.

**Diagnosis**:
- Check TTFB in PageSpeed Insights
- Use WebPageTest for detailed analysis
- Check "Server response time" metric

#### A. Optimize Store Configuration

**Check:**
1. Database optimization
2. Server location (CDN usage)
3. Caching settings

#### B. Reduce Page Complexity

- Simplify homepage template
- Reduce number of products on category pages
- Limit dynamic content
- Remove unnecessary widgets

#### C. Contact 3dcart Support

If TTFB is consistently slow:
1. Open support ticket
2. Provide PageSpeed Insights results
3. Ask about server optimization
4. Consider plan upgrade if needed

### 7. Lazy Loading Issues

Incorrect lazy loading can hurt LCP.

**Problem**: LCP element set to lazy load.

**Common mistake:**

```html
<!-- WRONG: Don't lazy load LCP image -->
<img src="/hero.jpg" loading="lazy" alt="Hero">

<!-- CORRECT: Eager load LCP image -->
<img src="/hero.jpg" loading="eager" alt="Hero" width="1920" height="600">
```

**Fix:**
- Only lazy load below-fold images
- Use `loading="eager"` for hero/LCP images
- Always include width and height

### 8. Excessive Third-Party Scripts

Analytics and marketing scripts can delay LCP.

**Common scripts on 3dcart/Shift4Shop:**
- Google Analytics / GTM
- Meta Pixel
- Google Ads conversion tracking
- Live chat widgets
- Review platforms
- Social media widgets

#### A. Consolidate Through GTM

Instead of multiple direct implementations:
1. Install GTM once
2. Add all other scripts through GTM
3. Control loading via GTM triggers
4. Easier to manage and optimize

#### B. Delay Non-Essential Scripts

```html
<script>
  // Load chat widget after 3 seconds or on interaction
  var chatLoaded = false;

  function loadChat() {
    if (chatLoaded) return;
    chatLoaded = true;

    var chat = document.createElement('script');
    chat.src = 'https://chat-widget.com/script.js';
    document.body.appendChild(chat);
  }

  // Load on interaction
  ['scroll', 'click', 'mousemove'].forEach(function(event) {
    window.addEventListener(event, loadChat, {once: true});
  });

  // Or after timeout
  setTimeout(loadChat, 3000);
</script>
```

#### C. Remove Unnecessary Scripts

Audit all scripts:
1. List all tracking/marketing scripts
2. Identify what's essential
3. Remove redundant or unused scripts
4. Test conversions after removal

## Testing & Monitoring

### Test LCP

**Tools:**
1. **[PageSpeed Insights](https://pagespeed.web.dev/)** - Lab and field data
2. **[WebPageTest](https://www.webpagetest.org/)** - Detailed waterfall
3. **Chrome DevTools** - Local testing with Lighthouse
4. **[GTmetrix](https://gtmetrix.com/)** - Performance reports

**Test Multiple Pages:**
- Homepage (highest priority)
- Category pages
- Product pages
- Popular landing pages

**Test Different Devices:**
- Desktop (main viewport size)
- Mobile (most important for SEO)
- Tablet

### Monitor LCP Over Time

**Chrome User Experience Report (CrUX):**
- Real user data in PageSpeed Insights
- Track trends over 28 days
- See mobile vs desktop performance

**Google Search Console:**
- Core Web Vitals report
- Shows pages failing LCP
- Direct SEO impact visibility

## Common LCP Elements in 3dcart/Shift4Shop

Different pages have different LCP elements:

| Page Type | Common LCP Element | Optimization Priority |
|-----------|-------------------|----------------------|
| Homepage | Hero banner image | Highest |
| Category | First product image | High |
| Product | Main product image | Highest |
| Cart | First product image | Medium |

Focus optimization efforts on highest-traffic pages first.

## Quick Wins Checklist

- [ ] Compress and optimize hero images (< 200KB)
- [ ] Add explicit width/height to all images
- [ ] Use `loading="eager"` on LCP image
- [ ] Preload hero image in Global Header
- [ ] Add `defer` to non-critical scripts
- [ ] Move analytics scripts to load after page
- [ ] Remove unused modules
- [ ] Use `font-display: swap` for fonts
- [ ] Test with PageSpeed Insights
- [ ] Monitor LCP in Search Console

## Advanced Optimizations

### Use Next-Gen Image Formats

**WebP images:**
- 25-35% smaller than JPG
- Better compression

**Implementation:**
```html
<picture>
  <source srcset="/images/hero.webp" type="image/webp">
  <img src="/images/hero.jpg" alt="Hero" width="1920" height="600">
</picture>
```

### Implement Resource Hints

```html
<!-- Global Header -->
<!-- Preconnect to external domains -->
<link rel="preconnect" href="https://www.googletagmanager.com">
<link rel="preconnect" href="https://connect.facebook.net">

<!-- DNS prefetch for other resources -->
<link rel="dns-prefetch" href="https://fonts.googleapis.com">
```

### Optimize Product Images

For product pages:
- Use consistent image dimensions
- Compress all product images
- Use image CDN if available
- Implement lazy loading for gallery images (except main image)

## When to Hire a Developer

Consider hiring a 3dcart specialist if:
- LCP consistently over 4 seconds after optimizations
- Complex theme customizations needed
- Multiple modules causing conflicts
- Need custom performance optimizations
- Migrating to new theme for performance

## Next Steps

- [Fix CLS Issues](doc:shift4shop/troubleshoot/layout-shift)
- [Debug Tracking Issues](doc:shift4shop/troubleshoot/events-not-firing)
- [3dcart Support Center](https://support.3dcart.com/) for module optimization guides

## Additional Resources

- [3dcart Support Center](https://support.3dcart.com/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Web.dev LCP Guide](https://web.dev/lcp/)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)
