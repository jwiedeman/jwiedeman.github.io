---
title: Slow loading (LCP)
summary: Improve Webflow LCP by resizing hero images in the Asset Manager, limiting interactions on above-fold sections, and using native lazy loading.
status: imported
order: 3
---

Largest Contentful Paint (LCP) measures how long it takes for the largest visible content element to render on the page. This guide provides Webflow-specific solutions to optimize LCP and improve your Core Web Vitals scores.

## What is LCP?

**Largest Contentful Paint (LCP)** is one of Google's Core Web Vitals that measures loading performance. It reports the render time of the largest image, text block, or video visible within the viewport.

### Common LCP Elements in Webflow

The LCP element is typically:

- Hero section background image
- Large hero image
- Main heading with background
- Featured product image
- Video thumbnail or poster
- Large text block

## Diagnosing LCP Issues in Webflow

### Step 1: Identify Your LCP Element

Use Google PageSpeed Insights or Chrome DevTools to find your LCP element:

#### Using PageSpeed Insights

1. Go to [PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter your Webflow site URL
3. Click **Analyze**
4. Scroll to **Diagnostics**
5. Look for **Largest Contentful Paint element**
6. Note which element is causing the delay

#### Using Chrome DevTools

1. Open your site in Chrome
2. Press **F12** to open DevTools
3. Go to **Performance** tab
4. Click **Record** and reload the page
5. Click **Stop**
6. Look for **LCP** marker in the timeline
7. Click it to see which element was measured

### Step 2: Measure Current LCP

Test your site's current LCP:

- **Google PageSpeed Insights**: Mobile and desktop scores
- **Chrome DevTools Lighthouse**: Built-in performance audit
- **WebPageTest**: Detailed waterfall analysis
- **GTmetrix**: Performance monitoring

## Webflow-Specific LCP Optimizations

### 1. Optimize Hero Images

Hero images are often the LCP element on Webflow sites.

#### Use Webflow's Responsive Images

Webflow automatically generates responsive image sizes. Ensure you're using them:

1. Upload high-resolution images to Webflow (at least 2x the display size)
2. Webflow will automatically create multiple sizes
3. The appropriate size is served based on device

#### Set Background Images Correctly

**Problem**: Background images set via custom CSS don't get responsive treatment.

**Solution**: Use Webflow's native background image settings:

1. Select the section/div
2. Go to **Style panel > Background**
3. Choose **Image**
4. Upload your image
5. Webflow handles responsive variants automatically

**Avoid this**:

```css
.hero-section {
  background-image: url('large-image.jpg');
}
```

**Instead**: Use Webflow's visual background image selector.

#### Preload LCP Images

Add preload hints for your hero/LCP image in **Project Settings > Custom Code > Head Code**:

```html
<link rel="preload" as="image" href="https://uploads-ssl.webflow.com/YOUR_IMAGE_URL.jpg" />
```

Replace `YOUR_IMAGE_URL.jpg` with your actual Webflow image URL.

**To find your image URL**:

1. Right-click the image on your published site
2. Select **Inspect**
3. Copy the `src` URL from the `<img>` tag

#### Use Correct Image Formats

Webflow supports WebP for modern browsers:

1. Upload images in high quality (JPEG or PNG)
2. Webflow automatically converts to WebP for supporting browsers
3. Falls back to original format for older browsers

**Best formats**:

- **WebP**: Best compression, supported by Webflow
- **JPEG**: Good for photos, widely supported
- **PNG**: Good for graphics with transparency
- **Avoid**: Large GIFs or unoptimized formats

### 2. Optimize Webflow Interactions

Webflow interactions can delay LCP if they affect above-the-fold content.

#### Delay Non-Critical Interactions

Move interactions that affect LCP elements to fire after page load:

1. Select the element with the interaction
2. Go to **Interactions panel**
3. Change trigger from **Page Load** to **Page Load (After Delay)**
4. Set a small delay (e.g., 100ms) to allow LCP element to paint first

#### Avoid Opacity Transitions on LCP Elements

**Problem**: Fade-in animations on hero sections delay LCP.

**Solution**: Remove or modify interactions on LCP elements:

- Avoid `opacity: 0` on page load for above-the-fold content
- Use `transform` instead of `opacity` when possible
- Set initial state to visible (opacity: 1)

**Example**: Remove this from LCP elements:

- Initial state: `opacity: 0`
- On load: Animate to `opacity: 1`

#### Simplify Complex Interactions

Reduce JavaScript execution time by simplifying interactions:

- Limit number of simultaneous animations
- Reduce interaction complexity on mobile
- Use CSS transforms over position changes
- Minimize Webflow IX2 animations above the fold

### 3. Webflow Hosting Optimizations

#### Enable Webflow CDN (Included)

Webflow's global CDN is automatic, but verify:

1. Your site is on a **Site Plan** (not just a Workspace plan)
2. Custom domain is connected properly
3. DNS settings point to Webflow correctly

#### Use Webflow's Image CDN

Webflow's image CDN automatically:

- Compresses images
- Serves WebP to supporting browsers
- Provides responsive image variants
- Caches images globally

Ensure you upload images through Webflow (not external URLs) to benefit.

### 4. Reduce Render-Blocking Resources

#### Minimize Custom Fonts

Each custom font adds to LCP. Optimize font loading:

**In Webflow Project Settings > Fonts**:

1. Limit font families (max 2-3)
2. Load only necessary weights (e.g., 400, 700)
3. Avoid loading many font variants

**Add font-display in Custom Code** (Project Settings > Head Code):

```html
<style>
  @font-face {
    font-family: 'Your Font';
    font-display: swap; /* Shows fallback font while loading */
  }
</style>
```

Or use preload for critical fonts:

```html
<link rel="preload" as="font" type="font/woff2" href="YOUR_FONT_URL.woff2" crossorigin />
```

#### Optimize Google Fonts

If using Google Fonts:

```html
<!-- Add to Project Settings > Custom Code > Head Code -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

Note the `display=swap` parameter.

#### Defer Non-Critical CSS

For custom CSS that doesn't affect above-the-fold content:

```html
<link rel="stylesheet" href="your-custom.css" media="print" onload="this.media='all'">
```

### 5. Minimize JavaScript Impact

#### Defer Custom Code

If you have custom JavaScript that doesn't affect LCP:

**In Project Settings > Custom Code > Footer Code**:

```html
<script defer src="your-script.js"></script>
```

Or wrap in DOMContentLoaded:

```html
<script>
  document.addEventListener('DOMContentLoaded', function() {
    // Your non-critical code here
  });
</script>
```

#### Optimize Tag Management

If using Google Tag Manager or analytics tags:

1. **Move tags to footer**: Add GTM to Footer Code instead of Head Code (if possible)
2. **Defer tag loading**: Use async/defer attributes
3. **Limit tags**: Remove unnecessary marketing pixels
4. **Conditional loading**: Only load tags on relevant pages

#### Remove Unused Webflow Features

Disable features you're not using:

1. **Project Settings > SEO**: Disable sitemap if not needed
2. **Project Settings > Forms**: Disable if no forms on site
3. **Project Settings > Ecommerce**: Only enable if using ecommerce

### 6. Server Response Time

Webflow hosting is fast, but you can optimize:

#### Optimize Third-Party Embeds

External embeds can delay LCP:

- **Lazy load embeds**: Use native lazy loading
- **Replace with thumbnails**: Show thumbnail, load embed on click
- **Minimize embed count**: Remove unnecessary third-party widgets

Example lazy loading YouTube embed:

```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID" loading="lazy"></iframe>
```

#### Reduce Redirects

Avoid redirect chains:

- **Use canonical URLs**: Link to the final destination
- **Update internal links**: Point to final URLs, not redirects
- **Check www vs non-www**: Ensure consistent domain usage

### 7. Webflow-Specific Techniques

#### Use Native Image Elements

**Prefer** `<img>` tags over background images for LCP elements:

1. Add an **Image** element from Webflow's Add panel
2. Upload your hero image
3. Style with Webflow's visual editor
4. This allows browser to prioritize image loading

#### Enable Lazy Loading for Below-Fold Images

For images NOT in the LCP (below the fold):

1. Select the image in Webflow Designer
2. Go to **Element Settings**
3. Enable **Lazy Loading**
4. This prevents below-fold images from blocking LCP

**Important**: Do NOT lazy load your LCP image.

#### Optimize CMS Collection Images

For CMS-driven content:

1. **Set image size constraints**: In CMS settings, limit max image dimensions
2. **Use Webflow's image field**: Don't use external image URLs
3. **Compress before upload**: Use tools like TinyPNG before uploading

## Advanced Optimizations

### Critical CSS Inlining

Inline critical CSS for above-the-fold content in **Head Code**:

```html
<style>
  /* Critical CSS for hero section */
  .hero {
    display: flex;
    align-items: center;
    min-height: 100vh;
    background-color: #f0f0f0;
  }
  /* Add other critical styles */
</style>
```

### Resource Hints

Add resource hints to **Project Settings > Custom Code > Head Code**:

```html
<!-- Preconnect to external domains -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://www.googletagmanager.com">

<!-- DNS prefetch for third-party domains -->
<link rel="dns-prefetch" href="https://www.google-analytics.com">

<!-- Preload critical resources -->
<link rel="preload" as="image" href="YOUR_LCP_IMAGE_URL">
<link rel="preload" as="font" href="YOUR_CRITICAL_FONT_URL" crossorigin>
```

### Reduce Third-Party Scripts

Audit and minimize third-party scripts:

1. **Remove unused scripts**: Delete analytics or widgets you don't use
2. **Combine scripts**: Use GTM to manage multiple scripts
3. **Self-host when possible**: Download and host scripts locally
4. **Defer loading**: Load non-critical scripts after page load

## Mobile-Specific Optimizations

Mobile LCP is often worse than desktop. Webflow-specific mobile fixes:

### 1. Mobile-Specific Images

Use different images for mobile:

1. Upload a smaller mobile hero image
2. In Webflow Designer, set desktop image in default view
3. Switch to mobile breakpoint
4. Change to mobile-optimized image
5. Publish changes

### 2. Simplify Mobile Interactions

Reduce interactions on mobile:

1. Select element with interaction
2. Switch to **Tablet** or **Mobile Portrait** breakpoint
3. Disable heavy interactions or simplify them
4. Keep mobile animations minimal

### 3. Mobile Font Loading

Reduce font weights loaded on mobile:

```html
<script>
  // Only load heavy fonts on desktop
  if (window.innerWidth > 768) {
    var link = document.createElement('link');
    link.href = 'YOUR_FONT_URL';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
</script>
```

## Testing Your Improvements

### Before and After Comparison

1. **Baseline**: Test current LCP with PageSpeed Insights
2. **Implement fixes**: Apply optimizations from this guide
3. **Publish changes**: Publish your Webflow site
4. **Wait for CDN**: Wait 5-10 minutes for CDN propagation
5. **Retest**: Run PageSpeed Insights again
6. **Compare scores**: Verify LCP improvement

### Testing Tools

- **[Google PageSpeed Insights](https://pagespeed.web.dev/)**: Official Core Web Vitals scores
- **[Chrome Lighthouse](https://developer.chrome.com/docs/lighthouse/)**: Built into Chrome DevTools
- **[WebPageTest](https://www.webpagetest.org/)**: Detailed waterfall analysis
- **[GTmetrix](https://gtmetrix.com/)**: Performance monitoring

### Real User Monitoring

Track LCP in production:

```html
<!-- Add to Project Settings > Custom Code > Footer Code -->
<script>
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') {
        console.log('LCP:', entry.renderTime || entry.loadTime);

        // Send to analytics
        if (typeof gtag !== 'undefined') {
          gtag('event', 'web_vitals', {
            'metric_name': 'LCP',
            'metric_value': entry.renderTime || entry.loadTime,
            'page_path': window.location.pathname
          });
        }
      }
    }
  }).observe({type: 'largest-contentful-paint', buffered: true});
</script>
```

## Common Webflow LCP Issues and Fixes

### Issue: Hero Section Background Image Slow

**Cause**: Large background image on hero section.

1. Optimize image (compress to < 200KB if possible)
2. Use Webflow's background image field (not custom CSS)
3. Preload the image in Head Code
4. Consider using an `<img>` element instead of background

### Issue: Custom Fonts Delaying LCP

**Cause**: Multiple font files loading synchronously.

1. Reduce font families to 2 maximum
2. Load only essential font weights
3. Add `font-display: swap` to font declarations
4. Preload critical fonts

### Issue: Interactions Hiding Content

**Cause**: Opacity set to 0 on page load, transitioning to 1.

1. Remove opacity animations from LCP elements
2. Set initial state to visible
3. Use different animation properties (transform, not opacity)
4. Apply interactions only to below-fold content

### Issue: GTM/Analytics Tags Blocking Render

**Cause**: Analytics tags in Head Code blocking render.

1. Move GTM to Footer Code
2. Use async/defer attributes on scripts
3. Implement consent mode to delay tag loading
4. Minimize number of tracking tags

### Issue: CMS Images Not Optimized

**Cause**: Large CMS images without optimization.

1. Set max dimensions in CMS image field settings
2. Use Webflow's image element (not HTML embed)
3. Enable lazy loading for below-fold CMS images
4. Compress images before uploading

## Monitoring LCP Over Time

### Set Up Ongoing Monitoring

Track LCP with Google Analytics 4:

```html
<script>
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') {
        const lcp = entry.renderTime || entry.loadTime;

        // Send to GA4
        gtag('event', 'LCP', {
          'value': Math.round(lcp),
          'event_category': 'Web Vitals',
          'non_interaction': true
        });
      }
    }
  }).observe({type: 'largest-contentful-paint', buffered: true});
</script>
```

### Use Google Search Console

Track real-world Core Web Vitals:

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Navigate to **Experience > Core Web Vitals**
3. Review LCP performance for your pages
4. Identify URLs with poor LCP
5. Prioritize fixes for high-traffic pages

## Next Steps

- **[Optimize CLS](doc:webflow/troubleshoot/layout-shift)** for layout stability
- **[Fix Tracking Issues](doc:webflow/troubleshoot/events-not-firing)** if analytics aren't working
- **[Troubleshooting Overview](doc:webflow/troubleshoot/common-problems)** for other common issues

## Additional Resources

- [Web.dev - Optimize LCP](https://web.dev/optimize-lcp/)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Webflow University - Image Optimization](https://university.webflow.com/lesson/image-settings)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)
