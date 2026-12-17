---
title: "Images"
group: "Loading"
order: 5
summary: Understanding and fixing image optimization problems that impact website performance.
status: imported
---

## What This Means

Unoptimized images are one of the most common causes of poor website performance. They contribute to slow page loads, poor Core Web Vitals scores, and excessive bandwidth usage.

**Impact:**
- Slow Largest Contentful Paint (LCP)
- High bandwidth costs
- Poor mobile experience
- Lower search rankings
- Increased bounce rates

## How to Diagnose

### 1. PageSpeed Insights

Run [PageSpeed Insights](https://pagespeed.web.dev/) and check for:
- "Properly size images"
- "Serve images in next-gen formats"
- "Efficiently encode images"
- "Defer offscreen images"

### 2. DevTools Network Analysis

1. Open DevTools > Network tab
2. Filter by "Img"
3. Check Size column for large images (>500KB is concerning)
4. Note format (JPEG, PNG, WebP, AVIF)

### 3. Lighthouse Audit

DevTools > Lighthouse > Performance audit shows:
- Image optimization opportunities
- Potential savings in KB/MB

## General Fixes

### 1. Resize Images Appropriately

**Rule of thumb**: Image dimensions should match display size.

| Display Size | Max Image Width |
|--------------|-----------------|
| Full-width hero | 1920px |
| Content area | 1200px |
| Thumbnail | 400px |
| Icon | 100px |

### 2. Use Modern Formats

| Format | Best For | Browser Support |
|--------|----------|-----------------|
| WebP | Most images | 97%+ |
| AVIF | Next-gen compression | 85%+ |
| JPEG | Photos (fallback) | 100% |
| PNG | Transparency needed | 100% |
| SVG | Icons, logos | 100% |

**HTML with fallback:**
```html
<picture>
  <source srcset="image.avif" type="image/avif">
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description">
</picture>
```

### 3. Compress Images

**Tools:**
- [Squoosh](https://squoosh.app/) - Online, visual comparison
- [TinyPNG](https://tinypng.com/) - Batch compression
- [ImageOptim](https://imageoptim.com/) - Mac app
- [ShortPixel](https://shortpixel.com/) - WordPress plugin

**Target file sizes:**
- Hero images: &lt;200KB
- Content images: &lt;100KB
- Thumbnails: &lt;30KB

### 4. Implement Lazy Loading

```html
<img src="image.jpg" loading="lazy" alt="Description">
```

**Platform implementations:**
- Shopify: Built-in lazy loading
- WordPress: Built-in since 5.5
- Custom: Use Intersection Observer

### 5. Set Explicit Dimensions

Always include width and height to prevent layout shift:

```html
<img src="image.jpg" width="800" height="600" alt="Description">
```

### 6. Use CDN with Image Optimization

Many CDNs offer automatic optimization:
- Cloudflare Polish
- Imgix
- Cloudinary
- Shopify's CDN
- WordPress Jetpack

## Verification

After optimizations:
1. Re-run PageSpeed Insights
2. Check LCP improvement
3. Verify images still look acceptable
4. Test on mobile devices
5. Check bandwidth savings in Network tab

## Automated Solutions

For ongoing optimization:
- **CDN-based**: Cloudinary, Imgix (transform on the fly)
- **CMS plugins**: ShortPixel, Smush (WordPress)
- **Build tools**: imagemin, sharp (development)
