---
title: Slow loading (LCP)
summary: Improve Weebly LCP by compressing hero images, reducing App Center widget overhead, and deferring Square integration scripts.
status: imported
order: 3
---

Largest Contentful Paint (LCP) measures how quickly the main content of your Weebly website loads. Poor LCP directly impacts SEO rankings, user experience, and conversion rates.

## Weebly-Specific LCP Issues

### 1. Hero Image Optimization

The most common LCP issue on Weebly sites is unoptimized hero/banner images in header sections.

**Problem**: Large, uncompressed images loading slowly, especially on mobile.

**Diagnosis**:
- Run [PageSpeed Insights](https://pagespeed.web.dev/)
- Check if hero image is flagged as LCP element
- Look for "Properly size images" or "Serve images in next-gen formats" warnings

#### A. Optimize Images Before Upload to Weebly

Weebly automatically compresses images, but starting with optimized files gives best results:

**Before Uploading:**
1. **Resize to appropriate dimensions**:
   - Desktop hero/banner: 1920px width maximum
   - Mobile hero: 750px width
   - Background images: 1920px × 1080px maximum
   - Product images: 800px × 800px
   - Blog featured images: 1200px × 630px

2. **Compress images**:
   - Target: Under 200KB for hero images
   - Use compression tools:
     - [TinyPNG](https://tinypng.com/) - Great for PNG/JPG
     - [Squoosh](https://squoosh.app/) - Advanced control
     - [ImageOptim](https://imageoptim.com/) (Mac)
     - [Photoshop/GIMP](https://www.gimp.org/) - Export for web
   - Aim for 70-80% quality for JPG
   - Balance quality vs. file size

3. **Use correct format**:
   - Photos/hero images: **JPG** (best compression)
   - Graphics with transparency: **PNG**
   - Logos: **PNG** or **SVG** (if Weebly supports)
   - Avoid large PNG files for photographs

**Example Optimization Workflow:**
```
Original: 4000px × 3000px, 3.2MB
↓
Resize: 1920px × 1440px
↓
Compress: TinyPNG or Squoosh
↓
Final: 1920px × 1440px, 180KB
↓
Upload to Weebly
```

#### B. Use Weebly's Image Upload (Not External Links)

**Best Practice**: Upload images directly to Weebly:

**Good** (Weebly CDN):
- Upload via Weebly editor → Image element
- Weebly optimizes and serves via CDN
- Automatic responsive images
- Fast global delivery

**Bad** (External hosting):
```html
<!-- In Embed Code element -->
<img src="https://yourserver.com/slow-image.jpg">
```
- No Weebly optimization
- Slower loading
- Not responsive
- Poor performance

#### C. Avoid Oversized Header Sections

Weebly header sections with large heights force larger image downloads:

**Optimize Header Height:**
1. Click on your header section
2. Go to **Advanced** → **Section Height**
3. Options:
   - **Small**: Fastest loading
   - **Medium**: Good balance (recommended)
   - **Large**: Slower, larger images
   - **Full Screen**: Slowest, largest images

**Recommendation**: Use "Medium" or "Small" height for better LCP, unless full-screen hero is essential to your design.

#### D. Replace Slideshows with Static Images

Weebly slideshows load multiple images, delaying LCP:

**Problem**: Slideshow element loads 3-5 images before displaying.

**Solution**: Use single static hero image instead:
1. Replace slideshow with **Image** element
2. Use a compelling single hero image
3. Add text overlay if needed
4. Much faster LCP

**If Slideshow is Essential**:
- Limit to 3 slides maximum
- Optimize each image < 150KB
- Consider lazy-loading (see Advanced section)

### 2. Weebly App Center Apps

Apps from Weebly App Center can significantly impact LCP.

#### Identify App Impact

**Diagnosis:**
1. Run PageSpeed Insights
2. Look for "Reduce JavaScript execution time"
3. Check Network tab in DevTools (F12) for app scripts
4. Note which apps load synchronously

**Common Slow Apps:**
- Social media feed widgets
- Review/testimonial apps
- Live chat widgets
- Email popup apps
- Analytics/tracking apps (if multiple)
- Marketing automation tools

#### Optimize App Usage

**Strategy 1: Audit and Remove**
1. In Weebly editor, go to **Apps** → **Manage Apps**
2. Review each installed app
3. Ask: "Do I really need this?"
4. Uninstall unused or redundant apps

**Strategy 2: Consolidate Tracking**
Instead of individual apps for each tracking tool:
- Use Google Tag Manager to manage all tracking
- Remove individual GA4, Meta Pixel, etc. apps
- Single GTM app/code instead of many scripts

See [GTM Setup for Weebly](doc:google-tag-manager/setup/install).

**Strategy 3: Defer Non-Critical Apps**
For apps that add JavaScript, defer loading:
1. Check if app has settings for delayed loading
2. For custom app embeds, use code in Footer (not Header)
3. Consider manual integration with defer attribute

### 3. Custom Code in Header/Footer

Custom tracking codes and scripts in Weebly's Header Code section can block rendering.

#### Impact of Header Code

**Problem**: Scripts in Header Code block page rendering until loaded.

**Common Issues:**
- Multiple tracking pixels (GA4, Meta, LinkedIn, etc.)
- Synchronous script loading
- Heavy JavaScript libraries
- Custom functionality loading too early

#### Optimize Header Code Placement

**Access Header/Footer Code:**
1. In Weebly editor: **Settings** → **SEO**
2. Scroll to **Header Code** and **Footer Code** sections

**Bad** (Blocks Rendering):
```html
<!-- In Header Code -->
<script src="https://example.com/heavy-library.js"></script>
<script>
  // Lots of inline JavaScript
  // Blocks LCP
</script>

<!-- GA4 without async -->
<script src="https://www.googletagmanager.com/gtag/js?id=G-XXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXX');
</script>
```

**Good** (Optimized):
```html
<!-- In Header Code - ONLY GTM -->
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->

<!-- Move everything else to Footer Code -->
```

**Better** (Deferred Loading):
```html
<!-- In Footer Code -->
<script>
  // Load non-critical scripts after page load
  window.addEventListener('load', function() {
    // Load chat widget after page loads
    setTimeout(function() {
      var chatScript = document.createElement('script');
      chatScript.src = 'https://chat-provider.com/widget.js';
      document.body.appendChild(chatScript);
    }, 3000); // Wait 3 seconds
  });
</script>
```

#### Header Code Best Practices

**Priority Order:**
1. **Header Code**: ONLY GTM (if using) or essential scripts
2. **Footer Code**: Everything else - tracking, widgets, custom functionality

**Rules:**
- Always use `async` or `defer` when possible
- Consolidate multiple tracking codes into GTM
- Move non-critical JavaScript to Footer Code
- Minimize inline JavaScript

### 4. Weebly Theme Performance

Different Weebly themes have different performance characteristics.

#### Modern vs Legacy Themes

**Modern Themes** (Recommended):
- Built with performance in mind
- Optimized code structure
- Better mobile optimization
- Faster LCP scores

**Legacy/Older Themes**:
- May have outdated code
- Less optimized
- Heavier JavaScript
- Consider switching

#### Test Your Theme Performance

**Baseline Test:**
1. Create a new test page with minimal content
2. Use same theme
3. Add only hero image (no apps, no custom code)
4. Run PageSpeed Insights
5. Note baseline LCP score

**Compare to Your Site:**
- If baseline is fast but your site is slow → Issue is content/apps/code
- If baseline is slow → Issue may be theme itself

**If Theme is Slow:**
1. Try different modern Weebly theme
2. Compare LCP scores
3. Switch to faster theme if significant improvement
4. Contact Weebly support about theme performance

#### Theme-Specific Elements

Some theme elements impact LCP more than others:

**Slow Elements:**
- Parallax scrolling effects
- Video backgrounds in header
- Complex mega menus
- Slideshow/carousel in header
- Social media feeds

**Optimization:**
1. **Settings** for each element
2. Disable unnecessary animations
3. Reduce parallax intensity
4. Use static image instead of video background

### 5. Square Integration (E-commerce)

Weebly e-commerce uses Square, which can impact LCP on store pages.

#### Square Script Loading

**Problem**: Square scripts load on all e-commerce pages, adding overhead.

**What Loads:**
- Square payment processing scripts
- Shopping cart functionality
- Product display code
- Checkout iframe preparation

**Optimization Options:**

**Limited** - Square integration is required and automatic:
- Can't disable Square scripts on store pages
- Focus on image optimization for products
- Minimize additional apps on product pages
- Use simple product page layouts

#### Product Image Optimization

For Weebly stores:

**Product Images:**
1. Resize to 800px × 800px (or your aspect ratio)
2. Compress to < 100KB per image
3. Upload through Weebly (not external)
4. Use JPG format (unless transparency needed)

**Product Page LCP:**
- Main product image is often LCP element
- Optimize this image first
- Minimize other content above product image
- Avoid large banners on product pages

### 6. Third-Party Embeds and Widgets

Social media widgets, maps, and other embeds impact LCP.

#### Common Embeds in Weebly

**Slow Embeds:**
- Facebook page plugins
- Instagram feed widgets
- Twitter timelines
- YouTube videos above fold
- Google Maps
- Form builders (if external)
- Review/rating widgets

#### Optimize Embeds

**Strategy 1: Use Weebly Built-in Elements**

**Instead of Embed Code:**
- Use Weebly's native **Video** element (not iframe)
- Use Weebly's **Map** element (not Google Maps embed)
- Use Weebly's **Contact Form** (not external form)
- Use Weebly's **Social Icons** (not widgets)

**Strategy 2: Defer Third-Party Widgets**

For widgets that must be embedded:

```html
<!-- Add to Footer Code -->
<script>
  // Load widget after page loads
  window.addEventListener('load', function() {
    setTimeout(function() {
      // Replace with your widget code
      var widget = document.createElement('div');
      widget.innerHTML = '<!-- Widget embed code -->';
      document.getElementById('widget-container').appendChild(widget);
    }, 2000);
  });
</script>
```

**Strategy 3: Lazy Load Iframes**

For iframe embeds:
```html
<iframe src="..." loading="lazy" width="..." height="..."></iframe>
```

**Note**: Only use `loading="lazy"` for content below the fold, NOT for above-fold content.

### 7. Web Fonts

Custom fonts can delay LCP if not optimized properly.

#### Weebly Font System

Weebly provides built-in fonts that are pre-optimized:

**Using Built-in Fonts** (Recommended):
1. In Weebly editor: **Theme** → **Fonts**
2. Choose from Weebly's font library
3. These fonts are optimized automatically
4. Fastest option

**Custom Fonts** (Requires Optimization):

If you must use custom fonts via CSS:

**Bad** (Blocks Rendering):
```html
<!-- In Header Code -->
<style>
  @import url('https://fonts.googleapis.com/css2?family=CustomFont');
</style>
```

**Good** (Optimized Loading):
```html
<!-- In Header Code -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

**Better** (With font-display):
```html
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('custom-font.woff2') format('woff2');
    font-display: swap; /* Show fallback text immediately */
    font-weight: 400;
    font-style: normal;
  }
</style>
```

#### Font Loading Best Practices

**Recommendations:**
1. Use Weebly's built-in fonts when possible
2. Limit to 2 font families maximum
3. Only load font weights you actually use (e.g., 400 and 700, not all 9 weights)
4. Always include `font-display: swap` for custom fonts
5. Preload critical fonts (see Advanced section)

### 8. Mobile Performance

Mobile devices often show significantly worse LCP than desktop.

#### Weebly Mobile Optimization

**Weebly's Automatic Mobile Features:**
- Responsive design
- Mobile-specific layouts
- Image scaling for mobile

**But You Must:**
- Test specifically on mobile devices
- Optimize images for mobile sizes
- Minimize mobile header height
- Reduce mobile content complexity

#### Test Mobile LCP

**Tools:**
1. **PageSpeed Insights** - Mobile tab
2. **Chrome DevTools** - Mobile simulation (Ctrl+Shift+M)
3. **Real device testing** - Best for accuracy

**Mobile-Specific Issues:**
- Slower network (3G/4G vs WiFi)
- Less processing power
- Larger hero images on small screens (inefficient)
- More apps/widgets on mobile

#### Mobile Optimization Strategies

**1. Use Weebly's Mobile Editor:**
- Edit **mobile version** separately if needed
- Reduce header height on mobile
- Hide unnecessary elements on mobile
- Simplify mobile layouts

**2. Mobile-Specific Image Optimization:**
- Upload smaller images for mobile-only sections
- Use Weebly's responsive image features
- Test file sizes on mobile networks

**3. Reduce Mobile Complexity:**
- Fewer apps/widgets on mobile
- Simpler animations
- Minimal custom code
- Smaller headers

## Testing LCP on Weebly

### Testing Tools

**1. [PageSpeed Insights](https://pagespeed.web.dev/)**
- Enter your Weebly URL
- Shows both Lab and Field data
- Identifies LCP element
- Provides specific recommendations

**2. [WebPageTest](https://www.webpagetest.org/)**
- Detailed waterfall analysis
- Multiple test locations
- Filmstrip view
- Before/after comparison

**3. Chrome DevTools**
- Press F12 on your Weebly site
- Go to **Performance** tab
- Click **Record**
- Refresh page
- Stop recording
- Find LCP marker in timeline

**4. Web Vitals Extension**
- [Chrome Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/)
- Real-time LCP score overlay
- Quick testing while editing

### Identify LCP Element

**In PageSpeed Insights:**
1. Scroll to "Diagnostics" section
2. Look for "Largest Contentful Paint element"
3. Shows screenshot and details
4. Usually hero image, heading, or text block

**In Chrome DevTools:**
1. Performance tab recording
2. Look for "LCP" marker
3. Click marker to see element
4. Inspect in Elements tab

### Test Workflow

**Before Making Changes:**
1. Run baseline PageSpeed Insights test
2. Document current LCP score
3. Screenshot LCP element
4. Note all issues flagged

**After Each Optimization:**
1. Save changes in Weebly editor
2. **Publish** site (changes don't take effect until published)
3. Wait 5-10 minutes (for caching)
4. Clear your browser cache
5. Run PageSpeed Insights again
6. Compare results
7. Document improvement

**Test Multiple Pages:**
- Homepage (usually slowest)
- Store pages (if e-commerce)
- Blog posts
- Landing pages
- Contact page

## Quick Wins Checklist

Start here for immediate Weebly LCP improvements:

- [ ] Compress hero image to < 200KB before uploading
- [ ] Use "Medium" header height instead of "Full Screen"
- [ ] Remove unused App Center apps
- [ ] Move custom code from Header to Footer
- [ ] Consolidate tracking through GTM (remove individual apps)
- [ ] Replace slideshow with static hero image
- [ ] Use Weebly's built-in fonts (not custom fonts)
- [ ] Defer chat widgets to load after page
- [ ] Remove social media feed widgets above fold
- [ ] Test on mobile device and optimize
- [ ] Upload images to Weebly (not external hosting)
- [ ] Disable parallax effects if present

## Performance Monitoring Over Time

### Chrome User Experience Report (CrUX)

**Real User Data** in PageSpeed Insights:
- Shows actual user experiences
- 28-day rolling average
- Mobile and desktop separate
- p75 percentile (75% of users)

**Note**: New Weebly sites won't have CrUX data immediately. Takes 28+ days to accumulate.

### Google Search Console

**Core Web Vitals Report:**
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Select your Weebly site
3. Go to **Experience** → **Core Web Vitals**
4. See which pages pass/fail LCP
5. Monitor over time

**SEO Impact:**
- Pages with poor LCP may rank lower
- Fix failing pages first
- Prioritize high-traffic pages

### Manual Monitoring

**Create a Tracking Sheet:**
| Date | Page | LCP Score | Changes Made | Notes |
|------|------|-----------|--------------|-------|
| 1/15 | Home | 3.2s | Baseline | - |
| 1/16 | Home | 2.1s | Compressed hero | 34% improvement |

**Test Schedule:**
- Weekly after making changes
- Monthly for routine checks
- After Weebly updates or theme changes

## Common Weebly LCP Elements

Different page types have different typical LCP elements:

| Page Type | Common LCP Element | Optimization Priority |
|-----------|-------------------|----------------------|
| Homepage | Hero banner image | Highest |
| Store | Product image | High |
| Blog Post | Featured image | High |
| About | Header section | Medium |
| Contact | Map embed or header | Medium |

Focus optimization efforts on highest-priority pages first (usually homepage).

## Advanced Optimizations

### Preload Critical Resources

Add to Header Code to hint browser to load critical resources early:

```html
<!-- Preload hero image -->
<link
  rel="preload"
  as="image"
  href="https://cdn2.editmysite.com/...your-hero-image.jpg"
  imagesrcset="...image.jpg?width=640 640w, ...image.jpg?width=1280 1280w"
  imagesizes="100vw"
>

<!-- Preconnect to external domains -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://www.googletagmanager.com">
```

**Caution**: Only preload the LCP element (usually 1 image). Don't overuse preload.

### Lazy Loading Below-Fold Images

For images below the fold, add lazy loading:

```html
<!-- In Footer Code -->
<script>
  document.addEventListener('DOMContentLoaded', function() {
    // Find images below fold
    var images = document.querySelectorAll('img[data-src]');

    var imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          img.src = img.dataset.src;
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(function(img) {
      imageObserver.observe(img);
    });
  });
</script>
```

**Note**: Modern browsers support native lazy loading: `<img loading="lazy">`, but requires modifying Weebly's HTML output (advanced).

### Critical CSS Inlining

For advanced users with CSS knowledge:

```html
<!-- In Header Code -->
<style>
  /* Inline critical CSS for above-fold content */
  .wsite-header-section {
    /* Header styles */
  }
  .hero-text {
    /* Hero text styles */
  }
  /* Keep under 14KB */
</style>
```

Extract critical CSS using tools like [Critical](https://github.com/addyosmani/critical).

### Resource Hints

Help browser prepare for external resources:

```html
<!-- In Header Code -->
<!-- DNS prefetch (early DNS lookup) -->
<link rel="dns-prefetch" href="https://cdn2.editmysite.com">
<link rel="dns-prefetch" href="https://www.googletagmanager.com">

<!-- Preconnect (DNS + TCP + TLS) -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

## Troubleshooting Poor LCP

### LCP Still Above 4 Seconds After Optimization

**Check:**
1. **Hero image size**: Should be < 200KB
   - Re-compress and re-upload if needed
2. **Custom code**: Minimize Header Code
   - Move everything possible to Footer Code
3. **Apps**: Remove all non-essential apps
   - Audit App Center apps again
4. **Theme**: Test with different theme
   - Try modern Weebly theme
5. **Third-party widgets**: Defer or remove
   - Chat widgets, social feeds, etc.

**If Still Slow:**
- Contact Weebly support
- Consider platform migration if essential
- Simplify design/content

### LCP Good in Lab, Poor in Field (CrUX)

**Possible Causes:**
- Real users on slower devices/networks
- Mobile users dominate traffic
- Geographic distribution (far from CDN)
- Real-world conditions vs. lab

**Solutions:**
- Focus on mobile optimization
- Test on 3G network simulation
- Consider target audience's devices
- Wait 28 days for CrUX to reflect changes

### LCP Varies Between Tests

**Normal Variation Causes:**
- Network fluctuations
- Server response time variability
- Cache status (cold vs. warm cache)
- Time of day / server load

**Get Consistent Results:**
- Run multiple tests (3-5)
- Use WebPageTest (median of 3 runs)
- Test at same time of day
- Focus on trends, not single tests

### Mobile LCP Much Worse Than Desktop

**Common Cause**: Images too large for mobile devices.

**Solutions:**
1. Optimize images for mobile sizes
2. Use smaller header heights on mobile
3. Test mobile-specific layouts
4. Reduce mobile page complexity
5. Remove mobile-only apps if possible

## Weebly Platform Limitations

**Inherent Constraints:**
- Cannot modify Weebly's core JavaScript
- Limited control over asset loading order
- No server-side configuration access
- CDN settings automatic (can't customize)
- Square integration scripts required (e-commerce)

**Workarounds:**
- Work within Weebly's constraints
- Optimize what you CAN control (images, apps, custom code)
- Use GTM for better script management
- Choose performant themes

**When LCP Can't Be Improved Enough:**
Consider:
- Upgrading to Weebly Professional (priority support, more features)
- Migrating to faster platform (WordPress, Webflow, Shopify)
- Simplifying site design
- Hiring Weebly expert for optimization

## When to Contact Weebly Support

Reach out to Weebly support if:
- LCP consistently > 4 seconds after all optimizations
- Theme appears to have inherent performance issues
- Images not loading/optimizing properly
- CDN appears slow in specific regions
- Technical errors or platform issues

**Weebly Support:**
- **Help Center**: [weebly.com/app/help](https://www.weebly.com/app/help)
- **Email Support**: Via help center
- **Phone Support**: Professional/Performance plans
- **Community Forum**: [Square Seller Community](https://www.sellercommunity.com/s/) (Weebly community forum has been retired)

## Next Steps

- [Fix CLS Issues](doc:weebly/troubleshoot/layout-shift)
- [Debug Tracking Issues](doc:weebly/troubleshoot/events-not-firing)
- [Install GTM on Weebly](doc:google-tag-manager/setup/install)
- [GA4 Setup](doc:google-analytics/setup/install)
