---
title: Layout shift (CLS)
summary: Stabilize Snipcart layouts by reserving cart drawer and buy-button containers, preloading fonts, and sizing product image attributes.
status: imported
order: 4
---

## What is CLS?

Cumulative Layout Shift measures visual stability. Google recommends CLS under 0.1. Snipcart generates CLS when its JavaScript SDK initializes and injects the cart UI, buy buttons transform from plain HTML to styled Snipcart buttons, the cart summary counter appears in the header, and the cart drawer slides open and pushes page content.

## Snipcart-Specific CLS Causes

- **Cart UI injection** -- Snipcart's Vue.js-based cart overlay and header cart button inject into the DOM after the SDK loads
- **Buy button styling swap** -- `.snipcart-add-item` buttons change appearance when Snipcart's CSS loads, potentially changing button dimensions
- **Cart item count badge** -- the cart counter badge appears in the header after SDK initialization, shifting navigation elements
- **Cart drawer opening** -- the slide-out cart drawer can push page content if not configured as an overlay
- **Price formatting** -- Snipcart reformats prices after initialization, which can change text width

## Fixes

### 1. Reserve Space for the Cart Button

Pre-style the cart button area before Snipcart loads:

```css
/* Pre-reserve space for Snipcart cart button in header */
.snipcart-checkout {
  display: inline-flex;
  align-items: center;
  min-width: 80px;
  min-height: 40px;
  position: relative;
}

/* Cart item count badge -- reserve space even when empty */
.snipcart-items-count {
  display: inline-block;
  min-width: 20px;
  min-height: 20px;
  text-align: center;
}
```

### 2. Pre-Style Buy Buttons

Match your Snipcart button styles before the SDK loads to prevent dimension changes:

```css
/* Style buy buttons BEFORE Snipcart CSS loads */
.snipcart-add-item {
  display: inline-block;
  padding: 12px 24px;
  min-height: 44px;
  min-width: 140px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  /* Match your Snipcart theme colors */
  background: #1a1a2e;
  color: #fff;
}
```

### 3. Ensure Cart Drawer is an Overlay

```css
/* Force cart drawer to overlay, not push content */
#snipcart {
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  z-index: 99999;
}

/* Prevent body scroll when cart is open */
body.snipcart-sidecart--opened {
  overflow: hidden;
}
```

### 4. Size Product Images

Since product images are on your site (not Snipcart-managed):

```html
<!-- Always include width/height on product images -->
<div class="product-grid">
  <div class="product-card">
    <div class="product-image" style="aspect-ratio: 1/1; overflow: hidden; background: #f5f5f5;">
      <img src="/images/products/widget-400.jpg"
           width="400" height="400"
           alt="Widget Pro"
           loading="lazy"
           style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <h3>Widget Pro</h3>
    <p class="price">$29.99</p>
    <button class="snipcart-add-item" data-item-id="widget-pro"
            data-item-price="29.99" data-item-name="Widget Pro">
      Add to Cart
    </button>
  </div>
</div>
```

```css
/* Consistent product card heights */
.product-card {
  min-height: 400px;
  contain: layout;
}

.product-image {
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #f5f5f5;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### 5. Handle Price Formatting

Snipcart may reformat prices after initialization. Prevent width shifts:

```css
/* Fixed-width price display */
.price, .snipcart-item-price {
  min-width: 60px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
```

## Measuring CLS on Snipcart Sites

1. **Chrome DevTools Performance tab** -- record page load and look for layout shifts during Snipcart initialization (usually 1-3 seconds after page load)
2. **Test with Snipcart disabled** -- comment out the Snipcart script to see baseline CLS vs. Snipcart-added CLS
3. **Test cart interactions** -- open and close the cart drawer to check for content shifts
4. **Mobile testing** -- Snipcart's mobile cart drawer behavior may differ from desktop

## Analytics Script Impact

- Snipcart's own tracking is lightweight and injects no visible elements
- If combining Snipcart with analytics, ensure analytics scripts don't inject visible widgets before Snipcart initializes
- Cookie consent banners should use `position: fixed` to avoid shifting product listings
- Avoid chat widgets that anchor near the cart button area
