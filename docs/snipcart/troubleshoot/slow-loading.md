---
title: Slow loading (LCP)
summary: Reduce Snipcart LCP by deferring the cart JS SDK, optimizing product images on your static host, and preloading above-fold content.
status: imported
order: 3
---

## What is LCP?

Largest Contentful Paint measures when the largest content element becomes visible. Google recommends LCP under 2.5 seconds. Snipcart is a JavaScript shopping cart that adds e-commerce to any website via HTML data attributes and a JS SDK. Since Snipcart is an overlay on your existing site (static, Jekyll, Hugo, Astro, etc.), LCP depends primarily on your host platform's performance, but Snipcart's SDK and CSS add overhead.

## Snipcart-Specific LCP Causes

- **Snipcart SDK blocks rendering** -- the `snipcart.js` script (~200KB) and `snipcart.css` (~50KB) load in the `<head>` by default and block rendering
- **Product images on your host** -- since Snipcart relies on your site to render product pages, unoptimized product images are your responsibility
- **Cart initialization overhead** -- Snipcart initializes its Vue.js-based cart UI on every page, even if no cart interaction occurs
- **Multiple third-party scripts** -- Snipcart sites often combine the SDK with analytics, payment processors, and other scripts
- **No CDN on static hosts** -- if hosting on a basic server without CDN, both your content and Snipcart assets load slowly

## Fixes

### 1. Defer Snipcart SDK Loading

Move Snipcart scripts to load after LCP:

```html
<!-- BEFORE: Blocking load in <head> -->
<link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3/default/snipcart.css" />
<script src="https://cdn.snipcart.com/themes/v3/default/snipcart.js"></script>

<!-- AFTER: Deferred loading -->
<head>
  <!-- Preconnect to Snipcart CDN -->
  <link rel="preconnect" href="https://cdn.snipcart.com">

  <!-- Defer Snipcart CSS -->
  <link rel="preload" href="https://cdn.snipcart.com/themes/v3/default/snipcart.css"
        as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript>
    <link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3/default/snipcart.css">
  </noscript>
</head>
<body>
  <!-- ... your content ... -->

  <!-- Load Snipcart JS at the bottom with defer -->
  <script async src="https://cdn.snipcart.com/themes/v3/default/snipcart.js"></script>
  <div hidden id="snipcart" data-api-key="YOUR_API_KEY"></div>
</body>
```

### 2. Optimize Product Images

Since you control the product images on your static site:

```html
<!-- Product card with optimized image -->
<div class="product-card">
  <picture>
    <source srcset="/images/products/widget-400.webp" type="image/webp">
    <img
      src="/images/products/widget-400.jpg"
      width="400" height="400"
      alt="Widget Pro"
      loading="lazy"
      style="aspect-ratio: 1/1; width: 100%; height: auto; object-fit: cover;"
    >
  </picture>
  <h3>Widget Pro</h3>
  <p>$29.99</p>
  <button class="snipcart-add-item"
    data-item-id="widget-pro"
    data-item-price="29.99"
    data-item-url="/products/widget-pro"
    data-item-name="Widget Pro"
    data-item-image="/images/products/widget-pro-400.jpg">
    Add to Cart
  </button>
</div>
```

```bash
# Generate optimized product images
for img in images/products/*.jpg; do
  # Create 400px thumbnail for listings
  convert "$img" -strip -quality 80 -resize 400x400 "${img%.jpg}-400.jpg"
  cwebp -q 80 "${img%.jpg}-400.jpg" -o "${img%.jpg}-400.webp"
done
```

### 3. Preload LCP Image

```html
<!-- Preload the hero/product image that will be the LCP element -->
<head>
  <link rel="preload" as="image" href="/images/hero-product.webp" type="image/webp">
</head>
```

### 4. Optimize Your Static Site Build

For common Snipcart host frameworks:

```javascript
// Hugo: In config.toml
[imaging]
  quality = 80
  resampleFilter = "Lanczos"
  anchor = "Smart"

// Astro: Use astro:assets
import { Image } from 'astro:assets';
<Image src={productImage} width={400} height={400} format="webp" quality={80} />

// Next.js: Use next/image
import Image from 'next/image';
<Image src="/products/widget.jpg" width={400} height={400} quality={80} />
```

### 5. Lazy-Load Snipcart on Interaction

Only load Snipcart when a user interacts with a buy button:

```javascript
// Lazy-load Snipcart on first cart interaction
let snipcartLoaded = false;

document.addEventListener('click', (e) => {
  if (e.target.closest('.snipcart-add-item') && !snipcartLoaded) {
    e.preventDefault();
    const script = document.createElement('script');
    script.src = 'https://cdn.snipcart.com/themes/v3/default/snipcart.js';
    script.onload = () => {
      snipcartLoaded = true;
      // Re-trigger the click after Snipcart loads
      e.target.click();
    };
    document.body.appendChild(script);

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.snipcart.com/themes/v3/default/snipcart.css';
    document.head.appendChild(link);
  }
});
```

## Measuring LCP on Snipcart Sites

1. **PageSpeed Insights** -- test with and without Snipcart scripts to isolate its impact
2. **Chrome DevTools Network tab** -- check `snipcart.js` and `snipcart.css` sizes and load timing
3. **Lighthouse** -- run with "Simulated Throttling" to see Snipcart's impact on slower connections
4. **Compare pages** -- test a product listing page vs. a non-commerce page to measure Snipcart overhead

## Analytics Script Impact

- Snipcart loads its own analytics for order tracking -- this is lightweight
- Avoid loading GA + Snipcart + a heatmap tool + a chat widget all in the `<head>`
- Sequence scripts: critical content first, then Snipcart, then analytics, then non-essential tools
- Use GTM's trigger sequencing to load analytics after Snipcart initializes
