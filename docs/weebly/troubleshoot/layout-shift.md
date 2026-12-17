---
title: Layout shift (CLS)
summary: Stabilize Weebly layouts by sizing drag-and-drop element images, preloading theme fonts, and reserving space for App Center widget injection.
status: imported
order: 4
---

Cumulative Layout Shift (CLS) measures visual stability of your Weebly website. Unexpected layout shifts frustrate users, hurt conversion rates, and damage SEO rankings.

## Weebly-Specific CLS Issues

### 1. Images Without Explicit Dimensions

The most common CLS issue on Weebly sites is images loading without width and height attributes.

**Problem**: Images load and browser doesn't know their size initially, causing content to shift when images render.

**Diagnosis**:
- Run [PageSpeed Insights](https://pagespeed.web.dev/)
- Look for "Image elements do not have explicit width and height"
- Check CLS metric in Core Web Vitals section
- Review Layout Shift regions in Chrome DevTools

**How CLS Happens:**
```
1. Page loads, browser lays out content
2. Image placeholder (no dimensions known)
3. Image loads → browser calculates actual size
4. Content below image shifts down → CLS penalty
```

#### Fix: Weebly Drag-and-Drop Images

**Using Weebly Editor** (Automatic):

When uploading images through Weebly's editor:
1. Drag **Image** element onto page
2. Upload or select image
3. Weebly automatically sets dimensions in HTML
4. No code required

**Verification:**
1. Publish your Weebly site
2. Right-click on page → **View Source**
3. Find your image tag (`<img`)
4. Should see `width` and `height` attributes

**If Missing Dimensions:**
- Re-upload image through Weebly editor (not Embed Code)
- Use Weebly's native Image element
- Avoid external image hosting

#### Fix: Images in Custom Embed Code

If adding images via Embed Code element:

**Bad** (Causes CLS):
```html
<!-- In Embed Code element -->
<img src="https://example.com/image.jpg" alt="Product">
```

**Good** (Prevents CLS):
```html
<img
  src="https://example.com/image.jpg"
  alt="Product"
  width="800"
  height="600"
>
```

**Best Practice with Responsive Sizing:**
```html
<img
  src="https://example.com/image.jpg"
  alt="Product"
  width="800"
  height="600"
  style="max-width: 100%; height: auto;"
>
```

**Modern CSS Approach (aspect-ratio):**
```html
<div style="aspect-ratio: 16/9; width: 100%;">
  <img
    src="image.jpg"
    alt="Product"
    style="width: 100%; height: 100%; object-fit: cover;"
  >
</div>
```

#### Background Images in Sections

Weebly sections with background images can cause CLS:

**Set Minimum Height:**
1. Click on section in Weebly editor
2. Go to **Advanced** → **Section Height**
3. Choose fixed height or minimum height
4. Prevents content shifting as image loads

**Via Custom CSS:**
```html
<!-- Add to Footer Code -->
<style>
  .wsite-section-bg-image {
    min-height: 400px; /* Adjust to your needs */
  }
</style>
```

### 2. Weebly Slideshow Elements

Slideshows are a major CLS culprit on Weebly sites.

**Problem**: Slideshow container resizes as images load, shifting content below.

#### Fix: Replace with Static Hero

**Best Solution:**
1. Remove slideshow element
2. Add single **Image** element
3. Use compelling static hero image
4. Much better CLS (and LCP)

**Why This Works:**
- Single image loads faster
- No resizing between slides
- Simpler, more stable layout
- Better performance overall

#### If Slideshow is Essential

**Minimize CLS Impact:**

**1. Set Fixed Height:**
- Click slideshow in editor
- **Settings** → **Height**
- Choose **Fixed** instead of **Auto**
- Set appropriate height (e.g., 500px, 600px)

**2. Optimize All Slide Images:**
- Same dimensions for all images
- Same aspect ratio
- Compress before uploading
- Limit to 3 slides maximum

**3. Preload First Slide:**
```html
<!-- Add to Header Code -->
<link
  rel="preload"
  as="image"
  href="https://cdn2.editmysite.com/...first-slide.jpg"
>
```

### 3. App Center Apps and Widgets

Weebly App Center apps frequently cause CLS by loading content dynamically.

#### Identify App-Caused CLS

**Diagnosis:**
1. Run PageSpeed Insights
2. Click **View Treemap** in CLS section
3. See which elements cause most shift
4. Identify app containers

**Common Problematic Apps:**
- Social media feed widgets (Instagram, Facebook)
- Review/testimonial displays
- Live chat widgets
- Email signup popups
- Dynamic content loaders
- Product recommendation widgets

#### Fix: Reserve Space for Apps

**Strategy 1: Use Fixed-Height Containers**

When placing apps:
1. Create **Embed Code** or **HTML** element
2. Wrap app code in container with fixed dimensions:

```html
<div style="min-height: 500px; width: 100%;">
  <!-- App embed code here -->
</div>
```

**Strategy 2: Test and Remove**
1. In Weebly editor: **Apps** → **Manage Apps**
2. Temporarily disable apps one by one
3. Test CLS after each change
4. Remove apps that significantly hurt CLS
5. Keep only essential apps

**Strategy 3: Place Below Fold**
- Move apps to lower sections
- Above-fold shifts count more toward CLS
- Below-fold content has less impact

#### Fix Specific App Types

**Instagram Feed:**
```html
<div style="width: 100%; min-height: 600px;">
  <!-- Instagram widget code -->
</div>
```

**Reviews Widget:**
```html
<div style="min-height: 400px;">
  <!-- Reviews app code -->
</div>
```

**Chat Widget** (Load After Page):
```html
<!-- Add to Footer Code -->
<script>
  window.addEventListener('load', function() {
    setTimeout(function() {
      // Load chat widget after 3 seconds
      // Add chat widget code here
    }, 3000);
  });
</script>
```

### 4. Font Loading and Swapping

Custom web fonts cause text to reflow when they load, creating CLS.

**Problem**: Text renders in fallback font, then swaps to custom font with different dimensions.

#### Use Weebly's Built-in Fonts (Recommended)

**Best for CLS:**
1. In Weebly editor: **Theme** → **Fonts**
2. Select from Weebly's font library
3. Fonts are pre-optimized
4. No CLS from font loading

**Why This Works:**
- Weebly preloads these fonts
- Properly configured font-display
- Size-matched fallbacks
- No user action needed

#### Optimize Custom Fonts

If you must use custom fonts via Header Code:

**Bad** (Causes CLS):
```html
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair');
</style>
```

**Good** (With font-display):
```html
<link
  rel="preconnect"
  href="https://fonts.googleapis.com"
>
<link
  rel="preconnect"
  href="https://fonts.gstatic.com"
  crossorigin
>
<link
  href="https://fonts.googleapis.com/css2?family=Playfair:wght@400;700&display=swap"
  rel="stylesheet"
>
```

**Better** (Match Fallback Font):
```html
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('custom-font.woff2') format('woff2');
    font-display: swap;
    font-weight: 400;
    font-style: normal;
  }

  body {
    font-family: 'CustomFont', Georgia, serif;
    /* Adjust fallback size to match custom font */
    font-size-adjust: 0.5;
  }
</style>
```

**Best** (System Fonts - No Loading):
```html
<style>
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }
</style>
```

#### Font Loading Best Practices

**Recommendations:**
1. Use Weebly's built-in fonts when possible
2. Limit to 2 font families max
3. Load only weights you use (400, 700 vs. all 9 weights)
4. Always include `font-display: swap`
5. Match fallback font size to custom font
6. Preload critical fonts

### 5. Third-Party Embeds

Social media embeds, videos, and maps cause CLS on Weebly sites.

#### Common Embed Issues

**High-CLS Embeds:**
- Facebook page plugins
- Instagram posts
- Twitter/X embeds
- YouTube videos (without dimensions)
- Google Maps
- Embedded forms (Typeform, etc.)
- Calendar widgets

#### Fix: Reserve Space for Embeds

**YouTube/Vimeo** (16:9):
```html
<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
  <iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    frameborder="0"
    allowfullscreen
  ></iframe>
</div>
```

**Square Embeds** (1:1):
```html
<div style="position: relative; padding-bottom: 100%; height: 0;">
  <iframe
    src="..."
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
  ></iframe>
</div>
```

**Instagram Embed:**
```html
<div style="max-width: 540px; min-height: 600px;">
  <blockquote class="instagram-media">
    <!-- Instagram embed code -->
  </blockquote>
</div>
```

**Facebook Page Plugin:**
```html
<div style="width: 340px; height: 500px;">
  <div
    class="fb-page"
    data-href="https://www.facebook.com/yourpage"
    data-width="340"
    data-height="500"
  ></div>
</div>
```

**Google Maps:**
```html
<div style="position: relative; padding-bottom: 75%; height: 0; overflow: hidden;">
  <iframe
    src="https://www.google.com/maps/embed?pb=..."
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    frameborder="0"
  ></iframe>
</div>
```

#### Use Weebly's Native Elements

**Better Alternative:**
- Use Weebly's **Video** element (not Embed Code) for videos
- Use Weebly's **Map** element (not iframe) for maps
- Use Weebly's **Social Icons** (not widgets) for social links

**Why This Works:**
- Weebly handles dimensions automatically
- Optimized for performance
- No CLS concerns
- Easier to manage

### 6. Popups and Announcement Bars

Popups, banners, and announcement bars cause CLS if not positioned correctly.

#### Cookie Consent Banners

**Bad** (Pushes Content Down):
```html
<div class="cookie-banner">
  We use cookies. <button>Accept</button>
</div>
```
This pushes all content down when it appears → CLS.

**Good** (Fixed Position):
```html
<div
  class="cookie-banner"
  style="position: fixed; bottom: 0; left: 0; right: 0; z-index: 9999; background: #333; color: #fff; padding: 15px;"
>
  We use cookies. <button>Accept</button>
</div>
```
Fixed position overlays content → No CLS.

#### Announcement Bars

**Fixed at Top:**
```html
<!-- Add to Header Code -->
<div
  class="announcement-bar"
  style="position: fixed; top: 0; left: 0; right: 0; background: #ff6b6b; color: #fff; padding: 10px; text-align: center; z-index: 999;"
>
  Sale: 20% off everything!
</div>

<!-- Push content down to prevent hiding -->
<style>
  #main-wrap {
    padding-top: 40px; /* Height of announcement bar */
  }
</style>
```

**Sticky (Scrolls with Page):**
```html
<div style="height: 50px; background: #ff6b6b; text-align: center; line-height: 50px;">
  Special offer!
</div>
```
Reserve exact height to prevent shift.

#### Email Signup Popups

**Delay Until User Interaction:**
```html
<!-- Add to Footer Code -->
<script>
  // Show popup after 30 seconds or on scroll
  let popupShown = false;

  function showPopup() {
    if (!popupShown) {
      // Show popup code here (fixed position overlay)
      popupShown = true;
    }
  }

  setTimeout(showPopup, 30000); // 30 seconds

  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      showPopup();
    }
  }, { once: true });
</script>
```

**Fixed Overlay (No CLS):**
```html
<div
  id="popup"
  style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10000; background: #fff; padding: 30px; box-shadow: 0 5px 25px rgba(0,0,0,0.3);"
>
  <h3>Subscribe to our newsletter!</h3>
  <!-- Form here -->
</div>

<div
  id="popup-backdrop"
  style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 9999;"
></div>
```

### 7. Weebly Gallery Elements

Image galleries can cause CLS if not properly configured.

#### Weebly Built-in Gallery

**Using Weebly's Gallery Element:**
1. Drag **Gallery** element onto page
2. Upload images with consistent dimensions
3. Set gallery to **Grid** layout (more stable than **Masonry**)
4. Weebly handles spacing automatically

**Best Practices:**
- Upload images with same aspect ratio (e.g., all 1:1, or all 16:9)
- Resize images to consistent dimensions before uploading
- Use **Grid** instead of **Masonry** layout
- Set number of columns explicitly

#### Custom Galleries

If using custom gallery code:

**Reserve Space:**
```html
<div class="gallery" style="min-height: 800px;">
  <div class="gallery-item" style="width: 300px; height: 300px;">
    <img src="image1.jpg" width="300" height="300">
  </div>
  <div class="gallery-item" style="width: 300px; height: 300px;">
    <img src="image2.jpg" width="300" height="300">
  </div>
  <!-- More items -->
</div>
```

### 8. Mobile-Specific CLS

Mobile devices often experience worse CLS than desktop.

#### Weebly Mobile Editor

**Use Mobile-Specific Layouts:**
1. In Weebly editor, switch to **Mobile** view
2. Adjust elements for mobile
3. Set mobile-specific heights
4. Simplify mobile layouts

#### Mobile CLS Issues

**Common Mobile Problems:**
- Larger header images on small screens
- Touch-triggered popups shifting content
- Mobile menu transformations
- App widgets resizing on mobile
- Font loading more noticeable on slow connections

#### Mobile Optimization Strategies

**1. Simplify Mobile Layouts:**
- Reduce image sizes on mobile
- Remove non-essential apps on mobile
- Use simpler animations
- Minimize custom code

**2. Test Mobile Specifically:**
- PageSpeed Insights → Mobile tab
- Chrome DevTools → Device simulation (Ctrl+Shift+M)
- Real device testing (iPhone, Android)

**3. Mobile-Specific CSS:**
```html
<style>
  /* Stable mobile layouts */
  @media (max-width: 768px) {
    .header-image {
      height: 300px; /* Fixed height on mobile */
    }

    .mobile-hide {
      display: none; /* Hide CLS-causing elements on mobile */
    }
  }
</style>
```

### 9. Square Checkout (E-commerce)

Weebly uses Square for e-commerce, which can cause CLS on store pages.

**Problem**: Square widgets and cart elements load dynamically.

#### Fix: Reserve Space for Square Elements

**Shopping Cart:**
```html
<style>
  .wsite-com-sidebar {
    min-height: 400px; /* Reserve space for cart */
  }
</style>
```

**Product Options:**
```html
<style>
  .wsite-com-product-options {
    min-height: 100px; /* Space for variants */
  }
</style>
```

**Checkout Button:**
```html
<style>
  .wsite-com-checkout-section {
    height: 60px; /* Fixed button container */
  }
</style>
```

**Limited Control:**
- Square integration is automatic
- Limited ability to modify layouts
- Focus on product image optimization
- Use simpler product page layouts

## Testing CLS on Weebly

### Testing Tools

**1. [PageSpeed Insights](https://pagespeed.web.dev/)**
- Enter your Weebly URL
- Scroll to Core Web Vitals
- Check CLS score
- Review "Avoid large layout shifts" section

**2. Chrome DevTools**
- Press F12 on your Weebly site
- Go to **Performance** tab
- Check **Rendering** → **Layout Shift Regions**
- Record page load
- Red regions show layout shifts

**3. Web Vitals Extension**
- Install [Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/)
- Shows real-time CLS on page
- Quick testing while editing

**4. Chrome User Experience Report (CrUX)**
- Real user data in PageSpeed Insights
- Shows actual CLS from real visitors
- Takes 28 days to accumulate data

### Identify Layout Shifts

**In PageSpeed Insights:**
1. Scroll to "Diagnostics"
2. Look for "Avoid large layout shifts"
3. See which elements cause most shift
4. Screenshots show shift locations

**In Chrome DevTools:**
1. **Performance** tab
2. Record page load
3. Look for **Layout Shift** events in timeline
4. Click to see shifted elements
5. Note causes (image load, font swap, etc.)

**Layout Shift Regions:**
1. DevTools → **More tools** → **Rendering**
2. Check **Layout Shift Regions**
3. Refresh page
4. Blue regions = layout shifts
5. Identify elements

### Test Workflow

**Before Making Changes:**
1. Run baseline PageSpeed Insights
2. Note current CLS score
3. Screenshot problem areas
4. List all issues flagged

**After Each Fix:**
1. Save changes in Weebly
2. **Publish** site
3. Wait 5 minutes (caching)
4. Clear browser cache
5. Run PageSpeed Insights again
6. Compare CLS scores
7. Document improvements

**Test Multiple Pages:**
- Homepage
- Store/product pages
- Blog posts
- Contact page
- Any page with apps/widgets

## Quick Wins Checklist

Start here for immediate Weebly CLS improvements:

- [ ] Replace slideshow with static hero image
- [ ] Remove or disable non-essential App Center apps
- [ ] Use Weebly's built-in fonts (not custom fonts)
- [ ] Upload images through Weebly editor (sets dimensions automatically)
- [ ] Wrap embeds in fixed aspect-ratio containers
- [ ] Use fixed position for popups/banners (not static)
- [ ] Set minimum heights for app widget containers
- [ ] Test on mobile and simplify mobile layouts
- [ ] Use Weebly's native elements (not Embed Code) when possible
- [ ] Add width/height to all custom HTML images
- [ ] Convert Gallery to Grid layout (not Masonry)
- [ ] Load chat widgets after page load (delayed)

## Common Weebly CLS Culprits

Different elements have different CLS impact:

| Element | CLS Impact | Fix Priority |
|---------|------------|--------------|
| Hero slideshow | Very High | Highest - Replace with static image |
| App Center widgets | High | High - Remove or reserve space |
| Custom fonts | Medium-High | High - Use Weebly fonts |
| Images without dimensions | High | High - Re-upload via Weebly |
| Social embeds | Medium | Medium - Add aspect ratio containers |
| Popups | Medium | Medium - Use fixed positioning |
| Announcement bars | Low-Medium | Medium - Load with page |
| Image galleries | Medium | Medium - Use consistent sizes |
| Mobile menu | Low | Low - Usually well-optimized |

Focus on highest-impact items first for best results.

## Advanced CLS Optimization

### Preload Critical Resources

```html
<!-- Add to Header Code -->
<!-- Preload hero image -->
<link
  rel="preload"
  as="image"
  href="https://cdn2.editmysite.com/...hero.jpg"
>

<!-- Preload critical font -->
<link
  rel="preload"
  as="font"
  href="font.woff2"
  type="font/woff2"
  crossorigin
>
```

### CSS Containment

```html
<style>
  /* Limit layout shifts to specific containers */
  .widget-container {
    contain: layout;
    min-height: 400px;
  }
</style>
```

### Intersection Observer for Below-Fold

```html
<script>
  // Load below-fold content only when visible
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Load content
        entry.target.src = entry.target.dataset.src;
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    observer.observe(img);
  });
</script>
```

## Troubleshooting High CLS

### CLS Still Above 0.25 After Optimization

**Check:**
1. **Slideshow**: Replace with static image
2. **Apps**: Remove all non-essential apps
3. **Fonts**: Switch to Weebly's built-in fonts
4. **Images**: Verify all have width/height
5. **Mobile**: Test mobile-specific CLS

**If Still High:**
- Use Chrome DevTools Layout Shift Regions
- Identify specific shifting elements
- Focus on above-fold content first
- Contact Weebly support if needed

### CLS Good in Lab, Poor in Field

**Possible Causes:**
- Real users on slower connections (fonts load slower)
- Mobile users (more CLS than desktop)
- Third-party content slow to load
- Apps behaving differently for real users

**Solutions:**
- Focus on mobile optimization
- Test on 3G network simulation
- Remove problematic apps
- Wait 28 days for CrUX data to reflect changes

### Different CLS on Mobile vs Desktop

**Normal**: Mobile often has worse CLS.

**Causes:**
- Slower network loads fonts/images later
- Different layout breakpoints
- Touch interactions trigger shifts
- Mobile-specific apps/widgets

**Fix:**
- Optimize mobile layouts specifically
- Remove mobile-only apps
- Simplify mobile design
- Test on real mobile devices

### CLS Varies Between Tests

**Normal Variation:**
- Network speed fluctuations
- Cache status (warm vs cold)
- Font loading timing
- Third-party widget responsiveness

**Get Consistent Results:**
- Run 3-5 tests, use median
- Test same time of day
- Clear cache between tests
- Focus on trends, not single scores

## Weebly Platform Limitations

**Inherent Constraints:**
- Limited control over core theme code
- Can't modify how Weebly loads assets
- Square integration adds overhead (e-commerce)
- Some apps don't provide size control
- No server-side rendering options

**Workarounds:**
- Work within constraints
- Choose modern themes
- Use Weebly's native elements
- Minimize third-party apps
- Optimize what you CAN control

**When CLS Can't Be Improved:**
Consider:
- Upgrading to Professional plan (more features)
- Switching to different theme
- Migrating to more flexible platform
- Hiring Weebly expert
- Simplifying design

## When to Contact Weebly Support

Reach out if:
- CLS > 0.25 after all optimizations
- Theme appears to have CLS issues
- Apps causing persistent shifts
- Technical issues with platform
- Need help with specific theme

**Weebly Support:**
- **Help Center**: [weebly.com/app/help](https://www.weebly.com/app/help)
- **Email**: Via help center
- **Phone**: Professional/Performance plans
- **Community**: [Square Seller Community](https://www.sellercommunity.com/s/) (Weebly community forum has been retired)

## Next Steps

- [Fix LCP Issues](doc:weebly/troubleshoot/slow-loading)
- [Debug Tracking Issues](doc:weebly/troubleshoot/events-not-firing)
- [Install GTM on Weebly](doc:google-tag-manager/setup/install)
- [GA4 Setup](doc:google-analytics/setup/install)
