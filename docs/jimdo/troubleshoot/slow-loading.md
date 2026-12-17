---
title: Slow loading (LCP)
summary: Speed up Jimdo LCP by compressing header images, reducing Creator widget count, and deferring Dolphin tracking code injection.
status: imported
order: 3
---

Largest Contentful Paint (LCP) measures how quickly the main content of your Jimdo website loads. Poor LCP directly impacts SEO rankings and conversion rates.

## Jimdo-Specific LCP Issues

### 1. Unoptimized Header Images

The most common LCP issue on Jimdo sites is large, unoptimized header and hero images.

**Problem**: Large homepage banner or header images loading slowly.

**Diagnosis**:
- Run [PageSpeed Insights](https://pagespeed.web.dev/)
- Check if header image is flagged as LCP element
- Look for "Properly size images" warning
- Check image file size (should be < 200KB for headers)

#### A. Compress Images Before Upload

**Before uploading to Jimdo:**
1. Use image compression tools:
   - [TinyPNG](https://tinypng.com/) - Free compression
   - [Squoosh](https://squoosh.app/) - Google's image optimizer
   - [ImageOptim](https://imageoptim.com/) (Mac)
   - Photoshop "Save for Web"

2. **Target file sizes:**
   - Header images: < 200KB
   - Background images: < 150KB
   - Content images: < 100KB

3. **Recommended formats:**
   - WebP (best compression, modern browsers)
   - JPEG (photos, complex images)
   - PNG (logos, simple graphics with transparency)

**Note**: Jimdo may apply additional compression, but uploading pre-optimized images yields best results.

#### B. Use Appropriate Image Dimensions

Don't upload unnecessarily large images:

**Jimdo Creator:**
- Full-width headers: 1920px width maximum
- Content images: 1200px width maximum
- Thumbnails: 600px width maximum

**Jimdo Dolphin:**
- Follows similar guidelines
- Jimdo automatically resizes but smaller uploads = faster initial load

**Best practice**: Upload images at exactly the size they'll display (or 2x for retina).

#### C. Optimize in Jimdo Settings

**Jimdo Creator:**
1. **Edit image** in Jimdo editor
2. **Check Display Settings**
3. **Set appropriate width** (don't display full-size unnecessarily)
4. **Use "Optimize for web"** if available

**Jimdo Dolphin:**
- Jimdo handles optimization automatically
- Ensure uploaded images aren't excessively large
- Use Jimdo's image cropping tools

### 2. Jimdo Template Performance

Template choice significantly impacts LCP.

**Problem**: Heavy template with animations, complex styling, or large CSS/JavaScript files.

**Diagnosis**:
- Test site with PageSpeed Insights
- Check "Reduce unused CSS" and "Reduce unused JavaScript" warnings
- Compare LCP across different Jimdo templates (if possible)

#### A. Choose Lightweight Templates

**Jimdo Creator:**
- Test multiple templates before committing
- Avoid templates with heavy animations
- Choose simple, clean designs
- Minimize video backgrounds

**Jimdo Dolphin:**
- Dolphin templates generally lighter
- Limited customization = less bloat
- AI-generated sites often well-optimized

#### B. Minimize Template Customizations (Creator)

**Heavy customizations add weight:**
- Excessive custom CSS
- Multiple custom fonts
- Complex JavaScript features
- Third-party widgets

**Optimization:**
- Use Jimdo's built-in features when possible
- Minimize custom code
- Remove unused customizations
- Consolidate CSS rules

#### C. Remove Unused Elements

**In Jimdo editor:**
1. **Identify unused sections** (contact forms, galleries, etc.)
2. **Delete completely** (don't just hide)
3. **Reduce page complexity**
4. **Test LCP after removals**

### 3. Tracking Scripts Impact

Tracking scripts in Head section can delay LCP.

**Problem**: Multiple tracking pixels and analytics scripts blocking page render.

**Diagnosis**:
- PageSpeed Insights shows "Reduce JavaScript execution time"
- Check Network tab for slow-loading tracking scripts
- Count number of tracking scripts in Head section

#### A. Consolidate Through GTM

Instead of multiple tracking scripts:

**Before (Multiple Scripts):**
```html
<!-- GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXX"></script>
<!-- Meta Pixel -->
<script>!function(f,b,e,v,n,t,s){...}()</script>
<!-- TikTok Pixel -->
<script>!function(w,d,t){...}()</script>
```

**After (Single GTM):**
```html
<!-- Only GTM -->
<script>(function(w,d,s,l,i){...})()</script>
```

Then manage all pixels through GTM interface.

**Benefits:**
- Single script load instead of multiple
- Better performance
- Easier management
- See [GTM Setup](doc:google-tag-manager/setup/install)

#### B. Use Async Loading

Ensure tracking scripts load asynchronously:

```html
<!-- Good: Async loading -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXX"></script>

<!-- Bad: Synchronous (blocks render) -->
<script src="https://www.googletagmanager.com/gtag/js?id=G-XXX"></script>
```

**Check your Jimdo Head code** and add `async` attribute if missing.

#### C. Delay Non-Critical Tracking

Load non-essential tracking after page load:

```html
<script>
// Load after 3 seconds or user interaction
setTimeout(function() {
  // Load chat widget or other non-critical scripts
  var script = document.createElement('script');
  script.src = 'https://widget.example.com/script.js';
  document.body.appendChild(script);
}, 3000);
</script>
```

**Use for:**
- Chat widgets
- Social proof widgets
- Non-conversion tracking pixels

### 4. Font Loading Issues

**Problem**: Font loading blocks content render or causes FOIT (Flash of Invisible Text).

**Diagnosis**:
- PageSpeed Insights flags "Ensure text remains visible during webfont load"
- Text appears late or flashes when loaded
- Multiple custom fonts loading

#### A. Use System Fonts

**Fastest option** - no font download needed:

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

**Jimdo Creator:**
- Use built-in font picker with system fonts
- Avoid custom font uploads when possible

**Jimdo Dolphin:**
- Limited font options
- Pre-optimized fonts

#### B. Optimize Google Fonts (if used)

If using Google Fonts:

**Preconnect to Google Fonts:**
```html
<!-- Add to Head section -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

**Use font-display: swap:**
```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

**Benefits:**
- Shows fallback font immediately
- Custom font appears when loaded
- No invisible text flash

#### C. Limit Font Weights and Styles

**Don't load:**
```html
<!-- Too many weights (slow) -->
family=Roboto:wght@100;200;300;400;500;600;700;800;900
```

**Load only what you use:**
```html
<!-- Only regular and bold (fast) -->
family=Roboto:wght@400;700
```

### 5. Third-Party Widgets and Embeds

External widgets can significantly delay LCP.

**Common culprits on Jimdo:**
- Social media feeds (Facebook, Instagram, Twitter)
- YouTube video embeds
- Contact form integrations
- Live chat widgets
- Review widgets
- Map embeds

#### A. Remove Unnecessary Widgets

Audit and remove non-essential widgets:
1. **Identify all third-party embeds**
2. **Assess necessity** for each
3. **Remove or replace** heavy widgets
4. **Test LCP impact**

#### B. Lazy Load Below-Fold Widgets

For widgets not immediately visible:

**YouTube embeds:**
Use `loading="lazy"` attribute:
```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID"
        loading="lazy"
        width="560"
        height="315">
</iframe>
```

**Social media embeds:**
- Load after user interaction
- Use static images with click-to-load
- Delay initialization until scroll

#### C. Use Lightweight Alternatives

**Instead of:**
- Heavy chat widgets → Email contact form
- Instagram feed embed → Link to Instagram
- Google Maps embed → Link to Google Maps
- Facebook page plugin → Simple social icons

### 6. Jimdo Platform-Specific Optimizations

#### Jimdo Creator Optimizations

**A. Minimize Custom Code:**
```html
<!-- Avoid heavy custom JavaScript -->
<script>
// Keep custom code minimal and efficient
// Optimize or remove slow-running scripts
</script>
```

**B. Optimize Page Structure:**
- Use fewer content blocks
- Combine similar sections
- Remove empty blocks
- Simplify navigation menus

**C. Leverage Jimdo's Built-in Features:**
- Use Jimdo image galleries (optimized)
- Use Jimdo contact forms (lighter than third-party)
- Use Jimdo blog (optimized for performance)

#### Jimdo Dolphin Optimizations

**A. Limited Customization = Better Performance:**
- Dolphin's restrictions help performance
- AI-generated structure usually optimized
- Fewer customization options = less bloat

**B. Image Optimization:**
- Upload compressed images
- Use Jimdo's cropping tools
- Let Jimdo handle responsive images

**C. Content Simplification:**
- Fewer sections per page
- Minimize widget usage
- Keep content concise

### 7. Mobile-Specific LCP Issues

Mobile devices often have worse LCP due to slower connections.

**Problem**: Good LCP on desktop, poor on mobile.

**Diagnosis**:
- Test with PageSpeed Insights Mobile
- Check "Use mobile device" in DevTools
- Test on actual mobile devices

#### A. Mobile-Optimized Images

**Serve smaller images to mobile:**
- Jimdo handles responsive images automatically
- Ensure uploaded images aren't excessively large
- Test mobile loading in incognito

#### B. Reduce Mobile Content

**Jimdo Creator:**
- Hide non-essential content on mobile
- Use Jimdo's responsive design tools
- Test mobile view in editor

**Jimdo Dolphin:**
- Automatically mobile-optimized
- Minimal customization needed
- Test on actual devices

#### C. Prioritize Mobile Testing

Always test mobile performance:
- Use real devices (not just DevTools)
- Test on slow connections (throttling)
- Monitor Core Web Vitals for mobile users

## Testing & Monitoring

### Test LCP

**Tools:**
1. **[PageSpeed Insights](https://pagespeed.web.dev/)** - Lab and field data
2. **[WebPageTest](https://www.webpagetest.org/)** - Detailed analysis
3. **Chrome DevTools** - Local testing (F12 → Lighthouse)
4. **GTmetrix** - Additional metrics

**Test Multiple Pages:**
- Homepage (usually highest traffic)
- About/Services pages
- Blog posts
- Contact page
- Store pages (if applicable)

**Test Different Devices:**
- Desktop
- Mobile
- Tablet

### Monitor LCP Over Time

**Chrome User Experience Report (CrUX):**
- Real user data in PageSpeed Insights
- Track trends over 28 days
- Available after sufficient traffic

**Google Search Console:**
- Core Web Vitals report
- Shows pages failing LCP
- Impact on SEO visibility

**Regular Monitoring:**
- Test weekly or monthly
- After any site changes
- After Jimdo platform updates
- Before and after template changes

## Common LCP Elements in Jimdo

Different page types have different LCP elements:

| Page Type | Common LCP Element | Optimization Priority |
|-----------|-------------------|----------------------|
| Homepage | Header/Hero image | Highest |
| About | Header image or first content image | High |
| Services | Service section image | Medium |
| Blog | Featured image | Medium |
| Contact | Header or map embed | Low |
| Store | Product image | High |

**Optimize LCP element for your highest-traffic pages first.**

## Jimdo Template Comparisons

### Template Performance Factors

**Lightweight templates:**
- Minimal animations
- Simple navigation
- Clean design
- Few default sections

**Heavy templates:**
- Complex animations
- Video backgrounds
- Multiple sliders/carousels
- Heavy font usage

**Recommendation**: Test template LCP before committing, or choose simpler templates.

## Quick Wins Checklist

- [ ] Compress header images to < 200KB
- [ ] Remove unused third-party widgets
- [ ] Consolidate tracking scripts through GTM
- [ ] Use `async` attribute on all scripts
- [ ] Optimize custom fonts (limit weights, use font-display: swap)
- [ ] Remove or lazy-load below-fold embeds
- [ ] Test and remove unused template sections
- [ ] Use Jimdo's image optimization features
- [ ] Test LCP on mobile devices
- [ ] Monitor PageSpeed Insights weekly

## Platform-Specific Recommendations

### Jimdo Creator

**Focus areas:**
1. Image compression before upload
2. Minimize custom code
3. Consolidate tracking scripts
4. Remove unused template sections
5. Optimize fonts

**Advantages:**
- More control over optimization
- Can implement advanced techniques
- Access to custom code

### Jimdo Dolphin

**Focus areas:**
1. Upload pre-compressed images
2. Limit widget usage
3. Simplify content
4. Use GTM for tracking consolidation

**Limitations:**
- Cannot customize tracking code or add custom event parameters without editing plugin source
- Cannot edit template structure
- Fewer optimization levers

**Advantage:**
- AI-generated sites often well-optimized by default

## When to Consider Migration

If LCP consistently over 4 seconds despite optimizations:

**Consider:**
- Different Jimdo template (Creator)
- Migration to Jimdo Dolphin (simpler = faster)
- Migration to different platform (WordPress, Webflow)
- Hire performance optimization specialist

**Before migrating:**
- Exhaust optimization options
- Consult Jimdo support
- Test multiple templates
- Consider traffic/conversion impact

## Next Steps

- [Fix CLS Issues](doc:jimdo/troubleshoot/layout-shift)
- [Debug Tracking Issues](doc:jimdo/troubleshoot/events-not-firing)
- [Optimize Images](https://tinypng.com/)
- [Install GTM](doc:google-tag-manager/setup/install)
