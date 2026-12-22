---
title: Layout shift
summary: Most Squarespace sites pass Google's layout shift test. When one fails, look first at what you added, such as embeds in code blocks, extra fonts and late banners.
status: proven
checked: 2026-12-22
sources:
  - url: https://almanac.httparchive.org/en/2025/cms
    quotes:
      - "Duda and Squarespace also maintain strong lead positions with scores of 93% and 89% respectively"
      - "CLS outcomes seem to depend heavily on implementation discipline, not just platform choice"
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "One approach is to add a min-height CSS rule to reserve space"
      - "Both approaches can cause layout shifts."
      - "Dynamically injected content closer to the top of the viewport usually causes greater layout shifts"
      - "Composited animations using translate can't impact other elements, and so don't count toward CLS."
      - "Clicking the diamonds shows an animation of the shift"
      - "Changing the top and left properties also cause layout shifts"
  - url: https://support.squarespace.com/hc/en-us/articles/206543167-Add-custom-code-to-a-page-with-code-blocks
    quotes:
      - "To add JavaScript or an iframe to a code block, your site needs to be on the Core, Plus, or Advanced plan."
      - "your code sometimes doesn't appear while you're logged in"
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "On version 7.0, Ajax loading may prevent CSS added to code injection from loading correctly. Add CSS to the CSS Editor instead."
  - url: https://support.squarespace.com/hc/en-us/articles/206545657-My-site-is-loading-slowly
    quotes:
      - "consider using no more than two fonts throughout your site"
      - "These fonts are web-safe:"
  - url: https://support.squarespace.com/hc/en-us/articles/206545727-Providing-cookie-consent-options-with-a-banner
    quotes:
      - "The banner doesn’t display when you’re logged in."
  - url: https://support.squarespace.com/hc/en-us/articles/360040839591-Site-wide-animations
    quotes:
      - "Slide - Content slides upward into place"
      - "always have subtle animations when the page loads, even when site-wide animations are disabled"
      - "Choose None."
order: 4
---

In the 2025 Web Almanac, 89% of Squarespace sites had a good [layout shift](doc:concepts/web-performance/cls) score on mobile. The authors add that results seem to depend heavily on how a site is built, not only on the platform.[^1] So if yours is among the rest, start with what you added.

Measure in a private window. While you are logged in, the cookie banner is hidden and some code blocks do not show, so two likely causes are missing from your view.[^3][^6]

## Embeds in code blocks

A widget that loads through a script often has no height until it arrives, and then pushes everything below it down.[^2] Squarespace cannot know how tall your widget will be. Reserve the space around it in the code block:

```html
<div style="min-height: 420px">
  <script async src="https://example.com/widget.js"></script>
</div>
```

Set the height to what the widget measures once loaded. If it is taller on phones, use a class and set both heights in the CSS editor. Scripts and iframes in code blocks need Core, Plus or Advanced.[^3]

Put such rules in the CSS editor, not in Code Injection. On version 7.0, Ajax loading can keep injected CSS from loading correctly.[^4]

## Banners from your own code

Something inserted at the top of the page moves more than something inserted lower down.[^2] If a script adds a promotion bar or a consent notice, have it lie over the page instead of pushing it down, or reserve its height. Check Squarespace's own cookie banner and announcement bar in the same private window. We have not measured either.

## Fonts

When a downloaded font replaces the fallback, lines can wrap differently and move what is below them.[^2] Use no more than two fonts, as Squarespace advises, or a web-safe one such as Georgia or Arial, which most devices already have.[^5]

## Animations

Movement is not always layout shift. An element moved with a CSS `transform` does not count, while one moved by changing `top` or `left` does.[^2] Squarespace does not say which method its site-wide animations use, so test instead of guessing: open the **Animations** panel, choose **None**, save and measure again. Some pages, such as blog, store and portfolio pages, keep a subtle animation even then.[^7]

## Find the element that moves

In Chrome's developer tools, record the page load in the **Performance** panel. The **Layout Shifts** track marks each shift; click one for an animation of what moved.[^2] The block it belongs to tells you which section above applies.
