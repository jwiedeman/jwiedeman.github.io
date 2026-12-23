---
title: "Zoom restrictions"
group: "Seeing and moving"
order: 6
summary: "Remove user-scalable=no, then check that the page still works at 200% and 400% zoom."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport
    quotes:
      - "Disabling zooming capabilities by setting user-scalable to a value of no prevents people experiencing low vision conditions from being able to read and understand page content."
      - "WCAG requires a minimum of 2× scaling; however, the best practice is to enable a 5× zoom"
      - "Browser settings can ignore this rule, and iOS10+ ignores it by default."
  - url: https://webkit.org/blog/7367/new-interaction-behaviors-in-ios-10/
    quotes:
      - "Now, we ignore the user-scalable, min-scale and max-scale settings."
      - "The default value is false, which means that WKWebView content will allow the content to block zooming."
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "text can be resized without assistive technology up to 200 percent without loss of content or functionality"
      - "Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for"
      - "320 CSS pixels is equivalent to a starting viewport width of 1280 CSS pixels wide at 400% zoom."
      - "Line height (line spacing) to at least 1.5 times the font size;"
      - "Letter spacing (tracking) to at least 0.12 times the font size;"
      - "Word spacing to at least 0.16 times the font size."
      - "Spacing following paragraphs to at least 2 times the font size;"
      - "Except for parts of the content which require two-dimensional layout for usage or meaning."
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/accessibility/meta-viewport.js
    quotes:
      - "element and the `[maximum-scale]` attribute is not less than 5."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F94
    quotes:
      - "Attempts to use browser controls to zoom or adjust text-size will not work."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F69
    quotes:
      - "changing the size of text causes text to be clipped, truncated, or obscured"
---

Delete `user-scalable=no` and `maximum-scale` from the viewport tag. They stop people with low vision from enlarging the page.[^1] This is all a normal page needs:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Lighthouse fails a page that has `user-scalable=no` or a `maximum-scale` below 5.[^4] WCAG itself asks for 200%, so a limit of 2 can pass,[^1] but there is seldom a reason to set one. [The viewport meta tag](doc:concepts/mobile/viewport-meta) covers the other settings.

## Why it looks fine on an iPhone

Safari has ignored these settings since iOS 10.[^2] A tester with an iPhone can pinch and zoom a page that blocks it elsewhere, so check the source and not only the phone. Apps that show your page in their own web view (WKWebView) are different: by default the page can still block zoom there.[^2]

## Zoom has to work, not only be allowed

Two more Level AA rules apply once people do zoom:[^3]

- **1.4.4 Resize Text.** Text can grow to 200% with nothing lost.
- **1.4.10 Reflow.** At a width of 320 CSS pixels the page needs no sideways scrolling. That is a 1280 pixel window at 400% zoom. Data tables, maps and other content that needs two dimensions are exempt.

What usually breaks them:

- **Text sized in `vw` alone.** It follows the window and not the zoom level, so browser zoom does nothing.[^5] Mix in a unit that scales, then test it at 200%: `font-size: clamp(1rem, 0.8rem + 1vw, 1.5rem)`.
- **Fixed heights.** A box with `height: 3rem; overflow: hidden` cuts text off when it wraps.[^6] Use `min-height`.
- **Sticky headers and banners.** At 400% they can fill the screen. Make them scroll away on short windows:

```css
.site-header { position: sticky; top: 0; }
@media (max-height: 30rem) {
  .site-header { position: static; }
}
```

## Test it

1. Make the browser window 1280 pixels wide.
2. Zoom to 200% with Ctrl and + (Cmd and + on a Mac). Look for text that is cut off or overlaps.
3. Zoom to 400%. You should be able to read and use everything by scrolling in one direction. Open the menu, a dialog and the cookie banner.
4. Go back to 100% and run the snippet below. It applies the spacing from 1.4.12 Text Spacing (AA), which people may set for themselves.[^3] Nothing should be cut off.

```js
const s = document.createElement('style');
s.textContent = `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
p { margin-bottom: 2em !important; }`;
document.head.append(s);
```
