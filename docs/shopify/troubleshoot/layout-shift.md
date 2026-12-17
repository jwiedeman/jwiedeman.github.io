---
title: Layout shift
summary: Stop content from jumping while a Shopify page loads. The usual causes are images without sizes, app content and fonts.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/prevent-image-layout-shift
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/reduce-cls-font-swapping
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance
order: 4
---

Content jumps when something arrives late and nothing has kept a place for it. The fix is always to reserve the space.

## Find what moves

1. In Chrome, open **DevTools → Performance** and record a page load.
2. Click an entry in the **Layout Shifts** track to see which element moved.
3. Slow the network down in the same panel. Shifts that are hard to see become obvious.

The element that moved is rarely the cause. Look at what appeared **above** it.

Shopify's **Web Performance** dashboard shows which page types have the problem for real visitors. Start with the worst.

## Images without a size

Use Shopify's filter. It writes `width` and `height` for you:

```liquid
{{ product.featured_image | image_url: width: 800 | image_tag: alt: product.title }}
```

Pair it with CSS that keeps the shape:

```css
img { max-width: 100%; height: auto; }
```

If you write `<img>` by hand, include both attributes.

## Apps

Review stars, badges and upsells arrive after the page. If they are app blocks, Shopify wraps each in an element with the class `shopify-app-block`. Give it a minimum height:

```css
.product__info-container .shopify-app-block { min-height: 48px; }
```

`.product__info-container` is the name in Dawn; use your theme's own. Measure the finished app on a phone as well, where it is often taller. If an app can be moved below the first screen, that also solves it.

Announcement bars and cookie banners should lie over the page or have a fixed height from the start, not push the page down.

## Fonts

Text is drawn in a system font and then again in the web font, and lines break in other places.

- Set a `line-height` without a unit, such as `1.5`, so that line height does not depend on the font.
- Use fewer fonts and weights, or a system font.
- For an exact match, adjust the fallback font with `size-adjust` in its `@font-face` rule.

Shopify's `font_face` filter sets no `font-display` value unless you give one. `font_display: 'swap'` shows text sooner and can shift it; leaving it out hides text for up to three seconds in Chrome while the font loads.
