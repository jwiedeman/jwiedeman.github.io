---
title: Layout shift
summary: Stop content from jumping while a Shopify page loads. The usual causes are images without sizes, app content and fonts.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/prevent-image-layout-shift
    quotes:
      - "it reserves no space for it"
      - "use the image_tag Liquid filter, which automatically adds the correct width and height attributes"
      - "Combined with CSS that sets max-width: 100% and height: auto"
      - "Use the Rendering tab and Layout Shift Regions to visually highlight shifting elements"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected
    quotes:
      - "Look for the Layout Shifts track"
      - "adds a second class, shopify-app-block, to blocks that come from an app"
      - "add Custom CSS to the section"
      - "Star ratings and small badges: min-height: 24px to 30px"
      - "Test on mobile too, because many widgets render at different heights on smaller screens"
      - "Shifts below the viewport don't count toward CLS"
      - "Cookie consent banners and chat bubbles come from app embed blocks"
      - "a position: fixed overlay is the fix there rather than reserved space"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/reduce-cls-font-swapping
    quotes:
      - "font_face filter doesn't add a font-display descriptor unless you pass one explicitly"
      - "Text is invisible for up to 3 seconds while the font loads"
      - "A unitless value computes to a multiple of font-size, so the line box height doesn't depend on the font's own metrics"
      - "size-adjust: scales the glyphs of the fallback font"
      - "If your theme uses Shopify system fonts, this technique isn't needed because no font swap occurs"
      - "which means headings shift more than body text does"
  - url: https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance
    quotes:
      - "It reports Core Web Vitals (LCP, INP, and CLS) broken down by page type, device category, and geographic region"
order: 4
---

Content jumps when something arrives late and nothing has kept a place for it. The fix is to reserve the space.

## Find what moves

Shopify's **Web Performance** dashboard shows which page types have the problem for real visitors.[^4] Start with the worst, then:

1. In Chrome, open **DevTools → Performance**, slow the network down, and record a page load.
2. Click an entry in the **Layout Shifts** track to see which element moved.[^2]
3. For a live view, turn on **Layout Shift Regions** in the **Rendering** tab. It highlights whatever shifts.[^1]

The element that moved is rarely the cause. Look at what appeared **above** it.

## Images without a size

Without a width and height, the browser keeps no space for an image. Shopify's `image_tag` filter writes both for you:[^1]

```liquid
{{ product.featured_image | image_url: width: 800 | image_tag: alt: product.title }}
```

Pair it with CSS that keeps the shape:[^1]

```css
img { max-width: 100%; height: auto; }
```

If you or an app write `<img>` by hand, include both attributes.

## App blocks

Review stars, badges and delivery estimates arrive after the page. Shopify wraps every app block in an element with the class `shopify-app-block`. In the theme editor, select the section that holds it and give the block a minimum height under **Custom CSS**:[^2]

```css
.product__info-container .shopify-app-block { min-height: 28px; }
```

The container class here is only an example; use your theme's own. Measure the finished widget on desktop and on a phone, because many wrap to a second line there. Shopify suggests 24 to 30 pixels for a star rating.[^2]

Or move the block. Shifts below the first screen do not count toward the score.[^2]

## Cookie banners and chat bubbles

These usually come from app embeds, which sit outside any section, so the CSS above does not reach them. They only cause a shift if they push the page down. The fix is to lay them over the page with `position: fixed`, not to reserve space.[^2]

## Fonts

Shopify's `font_face` filter sets no `font-display` unless you give one. In Chrome that hides text for up to three seconds while the font loads. Adding `font_display: 'swap'` shows the text at once in a fallback font, then redraws it, which can move everything below.[^3]

- Set a `line-height` without a unit, such as `1.5`, so that line height no longer depends on which font is showing. Headings gain most.[^3]
- For lines that still break differently, adjust the fallback font with `size-adjust` in its `@font-face` rule.[^3]
- Or choose a system font in the theme settings, so that no font swap occurs.[^3] Images and app blocks can still move the content.

### Check a long product title

Compare a short title with one that almost fills two lines at a narrow screen width. Watch the price and Add to cart button while the font loads. If the long title grows from two lines to three, a fixed line height alone cannot keep the button in place. Check the fallback font's width and repeat the test with a translated title.
