---
title: Layout shift (CLS)
summary: Stabilize 3dcart layouts by sizing product images, reserving space for Shift4Shop modules, and controlling dynamic content injection.
status: imported
order: 4
---

Cumulative Layout Shift (CLS) measures visual stability. Poor CLS creates frustrating user experiences where content jumps around during page load, causing misclicks and poor engagement.

## 3dcart/Shift4Shop-Specific CLS Issues

### 1. Images Without Dimensions

The most common CLS issue on 3dcart/Shift4Shop stores is images loading without explicit dimensions.

**Problem**: Images load without width/height, causing layout shifts as they render.

**Diagnosis**:
- Run [PageSpeed Insights](https://pagespeed.web.dev/)
- Look for "Image elements do not have explicit width and height"
- Use Web Vitals Extension to see shift locations

#### A. Add Width and Height Attributes to All Images

**Product images:**
```html
<!-- Before: Causes shift -->
<img src="/product-image.jpg" alt="Product">

<!-- After: Reserves space -->
<img src="/product-image.jpg" alt="Product" width="800" height="800">
```

**Hero/banner images:**
```html
<img src="/hero-banner.jpg" alt="Banner"
     width="1920" height="600">
```

**Category listing images:**
```html
<img src="/category-thumb.jpg" alt="Category"
     width="400" height="400">
```

#### B. Use CSS Aspect Ratio

For responsive images, use aspect-ratio CSS:

```html
<style>
  .product-image {
    width: 100%;
    aspect-ratio: 1 / 1; /* Square images */
    height: auto;
  }

  .hero-banner {
    width: 100%;
    aspect-ratio: 16 / 9; /* Widescreen */
    height: auto;
  }
</style>

<img src="/product.jpg" alt="Product" class="product-image">
```

#### C. Template-Level Image Optimization

Add to theme template files:

**Product template:**
```html
<div class="product-image-container" style="aspect-ratio: 1/1;">
  <img src="[productimage]" alt="[productname]"
       width="800" height="800" loading="lazy">
</div>
```

**Category template:**
```html
<div class="category-grid">
  <!-- Add dimensions to product listing images -->
  <img src="[productthumb]" alt="[productname]"
       width="400" height="400">
</div>
```

### 2. Dynamic Content Loading

Content that loads after page render causes shifts.

**Common causes on 3dcart/Shift4Shop:**
- Module-injected content
- Review widgets loading
- Social media feeds
- Recommended products
- Recently viewed items
- Promotional banners

#### A. Reserve Space for Dynamic Content

```html
<!-- Reserve space for reviews widget -->
<div class="reviews-container" style="min-height: 200px;">
  <!-- Reviews module loads here -->
</div>

<!-- Reserve space for recommended products -->
<div class="recommended-products" style="min-height: 400px;">
  <!-- Products load via JavaScript -->
</div>
```

#### B. Use Skeleton Screens

```html
<style>
  .skeleton {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
  }

  @keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
</style>

<div class="product-grid">
  <!-- Show skeletons while products load -->
  <div class="skeleton" style="width: 100%; height: 300px;"></div>
  <div class="skeleton" style="width: 100%; height: 300px;"></div>
  <div class="skeleton" style="width: 100%; height: 300px;"></div>
</div>
```

#### C. Lazy Load Below-Fold Content

Only load visible content initially:

```html
<script>
  // Load recommended products only when visible
  var recommendedSection = document.querySelector('.recommended-products');

  if (recommendedSection) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          // Load recommendations
          loadRecommendedProducts();
          observer.unobserve(entry.target);
        }
      });
    });

    observer.observe(recommendedSection);
  }
</script>
```

### 3. Web Fonts Causing Shifts

Font loading can cause layout shifts when text re-renders with custom fonts.

**Problem**: Text renders with system font, then shifts when custom font loads.

**Diagnosis**:
- Watch for text "flash" during page load
- Check Network tab for font loading timing
- Use Web Vitals Extension to identify shifts

#### A. Use font-display: swap

```html
<!-- Global Header -->
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('/fonts/custom-font.woff2') format('woff2');
    font-display: swap; /* Minimize shift */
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

#### C. Use Font Metrics Matching

Ensure fallback fonts match custom font metrics:

```css
body {
  font-family: 'CustomFont', Arial, sans-serif;
  /* Adjust line-height to match custom font */
  line-height: 1.5;
}
```

### 4. Banner and Promotional Content

Promotional banners appearing/disappearing cause shifts.

**Common on 3dcart/Shift4Shop:**
- Announcement bars
- Cookie consent banners
- Promotional popups
- Sale countdown timers
- Email signup overlays

#### A. Fix Banner Position

```html
<style>
  .announcement-bar {
    position: fixed; /* Doesn't push content */
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: #000;
    color: #fff;
    padding: 10px;
    text-align: center;
  }

  /* Add padding to body to prevent overlap */
  body {
    padding-top: 40px; /* Match banner height */
  }
</style>
```

#### B. Reserve Space for Banners

If banner must be in document flow:

```html
<div class="banner-container" style="min-height: 50px;">
  <!-- Banner loads here -->
</div>
```

#### C. Use Transforms for Animations

```css
/* Good: Transform doesn't cause shift */
.popup {
  transform: translateY(-100%);
  transition: transform 0.3s;
}

.popup.show {
  transform: translateY(0);
}

/* Bad: Top causes shift */
.popup {
  top: -100px;
  transition: top 0.3s;
}

.popup.show {
  top: 0;
}
```

### 5. Module-Injected Content

3dcart/Shift4Shop modules can inject content that causes shifts.

**Common problematic modules:**
- Review/rating widgets
- Social proof notifications
- Related products
- Recently viewed
- Live chat widgets
- Trust badges

#### A. Identify Shifting Modules

**Test each module:**
1. Disable module
2. Test CLS with PageSpeed Insights
3. Re-enable and test again
4. Note CLS difference

#### B. Reserve Space for Module Content

```html
<!-- Global Footer -->
<style>
  /* Reserve space for review widget */
  .reviews-module-container {
    min-height: 250px;
  }

  /* Reserve space for live chat button */
  .chat-widget {
    position: fixed; /* Doesn't push content */
    bottom: 20px;
    right: 20px;
  }
</style>
```

#### C. Replace or Remove Problematic Modules

- Find alternative modules with better performance
- Use native 3dcart features instead
- Remove non-essential modules

### 6. Product Image Galleries

Image galleries and zoom features can cause shifts.

**Problem**: Main image loads first, then gallery/thumbnails shift layout.

#### A. Fixed Gallery Container

```html
<div class="product-gallery">
  <!-- Main image with fixed dimensions -->
  <div class="main-image" style="width: 600px; height: 600px;">
    <img src="[productimage]" alt="[productname]"
         width="600" height="600">
  </div>

  <!-- Thumbnails with fixed dimensions -->
  <div class="thumbnails">
    <img src="[thumb1]" alt="View 1" width="100" height="100">
    <img src="[thumb2]" alt="View 2" width="100" height="100">
    <img src="[thumb3]" alt="View 3" width="100" height="100">
  </div>
</div>
```

#### B. Use CSS Grid for Layout

```css
.product-gallery {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 20px;
}

.thumbnails {
  display: grid;
  grid-template-rows: repeat(auto-fill, 100px);
  gap: 10px;
}

.main-image {
  aspect-ratio: 1 / 1;
}
```

### 7. Lazy-Loaded Ads

Advertisement placeholders can cause shifts.

**Problem**: Ad slots reserve no space, then shift content when ads load.

#### A. Fixed Ad Dimensions

```html
<style>
  .ad-container {
    width: 728px;
    height: 90px;
    margin: 20px auto;
    background: #f5f5f5; /* Placeholder background */
  }
</style>

<div class="ad-container">
  <!-- Ad loads here -->
</div>
```

#### B. Use CSS Aspect Ratio

```css
.ad-container {
  width: 100%;
  aspect-ratio: 728 / 90; /* Leaderboard ratio */
}
```

### 8. Mobile-Specific Issues

Mobile devices often have worse CLS than desktop.

**Common mobile CLS issues:**
- Responsive images without aspect ratios
- Mobile menus appearing/disappearing
- Viewport height changes on scroll
- Touch interactions triggering shifts

#### A. Test Mobile Specifically

```bash
# Use PageSpeed Insights mobile view
# Or Chrome DevTools mobile emulation
```

#### B. Mobile-Specific Fixes

```html
<style>
  @media (max-width: 768px) {
    /* Fixed mobile menu */
    .mobile-menu {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    /* Mobile image sizing */
    .product-image {
      width: 100%;
      aspect-ratio: 1 / 1;
      height: auto;
    }
  }
</style>
```

## Testing & Debugging CLS

### Identify Layout Shifts

**Chrome DevTools:**
1. Open DevTools (F12)
2. Performance tab
3. Check "Web Vitals" checkbox
4. Record page load
5. Look for red "Layout Shift" bars

**Web Vitals Extension:**
1. Install [Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/)
2. Visit your store
3. Click extension icon
4. See CLS score
5. Overlay shows shift locations

**PageSpeed Insights:**
- Shows specific elements causing shifts
- Provides screenshots of shifts
- Lab and field data

### Debugging Checklist

- ✓ All images have width/height attributes
- ✓ Dynamic content has reserved space
- ✓ Fonts use font-display: swap
- ✓ Banners don't push content
- ✓ Modules load without shifting
- ✓ Fixed elements don't affect layout
- ✓ Animations use transform
- ✓ Mobile and desktop tested

## Common CLS Patterns in 3dcart/Shift4Shop

### Homepage

**Common issues:**
- Hero banner without dimensions
- Featured products loading
- Promotional banners appearing
- Reviews widget loading

**Priority fixes:**
- Add hero image dimensions
- Reserve space for product grid
- Fix position promotional banners

### Product Pages

**Common issues:**
- Main product image without dimensions
- Reviews loading below description
- Related products shifting in
- "Add to cart" button position changing

**Priority fixes:**
- Product image width/height
- Reviews container min-height
- Fixed product info layout

### Category Pages

**Common issues:**
- Product grid images loading
- Filter sidebar appearing
- Pagination loading
- Sort dropdown shifting

**Priority fixes:**
- All product images with dimensions
- Fixed filter sidebar width
- Reserve pagination space

## Quick Wins Checklist

- [ ] Add width/height to all product images
- [ ] Add width/height to hero/banner images
- [ ] Use font-display: swap for fonts
- [ ] Fix position for announcement bars
- [ ] Reserve space for review widgets
- [ ] Set min-height for dynamic sections
- [ ] Use aspect-ratio for responsive images
- [ ] Test with Web Vitals extension
- [ ] Fix mobile-specific shifts
- [ ] Monitor CLS in Search Console

## Advanced Optimizations

### Use CSS Containment

```css
.product-grid {
  contain: layout; /* Isolate layout calculations */
}

.product-item {
  contain: layout style; /* Prevent outside influence */
}
```

### Optimize Image Loading

```html
<img src="product.jpg" alt="Product"
     width="400" height="400"
     loading="lazy"
     decoding="async"> <!-- Async decode doesn't block */
```

### Prevent Font Swap Shifts

```html
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('/fonts/custom.woff2') format('woff2');
    font-display: optional; /* Don't swap if takes too long */
    /* Use system font if custom font not ready */
  }
</style>
```

## Monitoring CLS

### Google Search Console

- Go to Core Web Vitals report
- See pages failing CLS
- Track improvements over time
- See mobile vs desktop differences

### Chrome User Experience Report

- Real user data
- Field data in PageSpeed Insights
- 28-day rolling average

### Continuous Monitoring

**Setup alerts:**
1. Use monitoring tools (SpeedCurve, Calibre, etc.)
2. Set CLS threshold alerts
3. Monitor after changes
4. Test before deployments

## When to Hire a Developer

Consider hiring a 3dcart specialist if:
- CLS consistently over 0.25 after basic fixes
- Complex theme with many layout issues
- Multiple modules causing conflicts
- Need custom theme development
- Migrating to new theme for performance

## Next Steps

- [Fix LCP Issues](doc:shift4shop/troubleshoot/slow-loading)
- [Debug Tracking Issues](doc:shift4shop/troubleshoot/events-not-firing)
- [3dcart Support Center](https://support.3dcart.com/) for theme optimization guides

## Additional Resources

- [3dcart Support Center](https://support.3dcart.com/)
- [Web.dev CLS Guide](https://web.dev/cls/)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)
- [Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/)
