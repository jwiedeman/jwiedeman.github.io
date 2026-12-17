---
title: Slow loading (LCP)
summary: Reduce Webnode LCP by compressing images before uploading, choosing lightweight templates, and limiting header section background media.
status: imported
order: 3
---

## What is LCP?

Largest Contentful Paint measures when the largest content element becomes visible. Google recommends LCP under 2.5 seconds. Webnode is a hosted website builder with a WYSIWYG editor, built-in templates, and optional e-commerce. Since you cannot modify server configuration, access source code, or add custom JavaScript (outside of the premium plans' code injection), LCP optimization focuses entirely on content choices and editor settings.

## Webnode-Specific LCP Causes

- **Uncompressed uploaded images** -- Webnode applies some compression but large source images still result in slow-loading hero sections
- **Template framework weight** -- Webnode's built-in templates include the builder's responsive framework CSS/JS on every page
- **Header video backgrounds** -- video hero sections download large files before any content is visible
- **Multiple widget sections** -- each WYSIWYG section (contact forms, maps, galleries) adds its own resources
- **Google Fonts from template** -- template font choices load as render-blocking CSS

## Fixes

### 1. Optimize Images Before Upload

```bash
# Resize hero images to max 1920px width
mogrify -strip -quality 80 -resize "1920>" hero.jpg

# Convert to WebP for smaller file sizes
cwebp -q 80 hero.jpg -o hero.webp

# Content images: max 800px width
mogrify -strip -quality 80 -resize "800>" content-photo.jpg

# Target sizes: hero < 200KB, content < 80KB
```

In the Webnode editor:
- Use the image editor's **Resize** tool to match the display area
- Remove EXIF data before uploading (reduces file size by 10-20%)
- Prefer JPEG for photos, SVG for logos, PNG only when transparency is needed
- Avoid uploading images larger than 2000px on any side

### 2. Choose a Lightweight Template

- Select templates with minimal animations and simple header layouts
- Avoid templates with parallax scrolling, full-screen video backgrounds, or complex sliders
- One-column layouts load faster than multi-column layouts with sidebar widgets
- Test several templates with PageSpeed Insights before committing to one

### 3. Simplify Above-the-Fold Content

- Keep the header section to a single image or solid color background + headline + CTA
- Replace video backgrounds with static images
- Move image galleries, testimonial carousels, and maps below the fold
- Remove decorative background patterns from header sections

### 4. Minimize Widget Usage

- Use Webnode's built-in contact form instead of embedded third-party forms
- Embed maps only on the contact page, not the homepage
- Limit social media widgets to a simple icon row rather than embedded feeds
- Remove unused sections from the page (even hidden sections may load resources)

### 5. Optimize E-Commerce Pages

For Webnode online stores:
- Compress product images to consistent dimensions (e.g., 800x800) before uploading
- Limit the number of products displayed on the homepage
- Use product categories to split large catalogs across multiple pages
- Avoid adding promotional banners with large background images above the product grid

## Measuring LCP on Webnode

1. **PageSpeed Insights** -- the primary tool; test homepage, about page, and a product page
2. **Chrome DevTools Network tab** -- identify the largest resource in the waterfall
3. **Compare templates** -- test multiple Webnode templates with the same content to find the fastest
4. **Mobile testing** -- Webnode's responsive rendering may serve the same image sizes on mobile as desktop

## Analytics Script Impact

- On premium plans, add GA/GTM via **Settings > Website settings > Header/Footer code**
- Place scripts in the Footer code section, not Header
- On free plans, Webnode adds its own branding scripts which cannot be removed
- Limit to one analytics platform to minimize script overhead
