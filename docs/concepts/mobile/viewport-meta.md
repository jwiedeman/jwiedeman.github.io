---
title: "Viewport tag"
group: "Pages on phones"
order: 1
summary: "The one line of HTML that makes a phone lay a page out at its own width, what each setting in it does, and which ones cause trouble."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport
    quotes:
      - "pages might be rendered with a virtual viewport of 980px, and then it will be shrunk down"
      - "The recommended setting is the following, which sets the viewport to match the device's width"
      - "This example omits initial-scale=1, a common practice that's usually unnecessary."
      - "Add initial-scale=1 if overflowing content causes unwanted shrinking"
      - "This can cause problems when the browser renders a page at a larger size."
      - "Browser settings can ignore this rule, and iOS10+ ignores it by default."
      - "prevents people experiencing low vision conditions from being able to read and understand page content"
      - "cover: The viewport is scaled to fill the device display."
      - "It's highly recommended to use the safe area inset variables"
      - "By default, the virtual keyboard only resizes the visual viewport, which doesn't affect the layout of the page."
  - url: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/UsingtheViewport/UsingtheViewport.html
    quotes:
      - "The default width is 980 pixels."
  - url: https://developer.chrome.com/docs/lighthouse/pwa/viewport
    quotes:
      - "This audit has moved into the Optimize viewport for mobile insight as of Lighthouse 13."
      - "This adds a 300 millisecond delay to any tap interactions"
      - "The audit therefore also fails when the initial-scale is set to less than 1."
  - url: https://developer.chrome.com/blog/viewport-resize-behavior
    quotes:
      - "Chrome on Android will no longer resize the Layout Viewport, and instead resize only the Visual Viewport"
      - "This will bring Chrome on Android’s behavior up to par with that of Chrome on iOS and Safari on iOS."
      - "Elements that use position: fixed remain in place and can be obscured by the OSK."
      - "Also shipping in Chrome 108 is an extension to the viewport meta tag."
      - "resizes-content: Resize both the Visual Viewport and Layout Viewport."
---

Put this in the `<head>` of every page:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Without it, a phone lays the page out on a virtual screen much wider than the real one, then shrinks the result to fit.[^1] Safari on iOS uses 980 pixels.[^2] The text comes out tiny, and media queries for narrow screens never match, because as far as the CSS knows the screen is wide.

## What each setting does

The settings come from MDN's reference:[^1]

| Setting | Use it? |
|---|---|
| `width=device-width` | Yes. This is the part that does the work |
| `initial-scale=1` | Usually not needed, but harmless. It stops a browser from zooming out when something on the page is too wide |
| `width=600` or another fixed number | No. It causes problems on screens of other sizes |
| `maximum-scale=1`, `user-scalable=no` | No. They stop people with low vision from enlarging the text. iOS has ignored them by default since version 10 |
| `viewport-fit=cover` | Only for designs that run to the edge of a screen with a notch. Pair it with the `safe-area-inset` variables so nothing important sits under the notch |

See [zoom restrictions](doc:concepts/accessibility/viewport-zoom) for the accessibility side.

An `initial-scale` below 1 can turn double-tap zoom back on. The browser then waits 300 milliseconds after each tap to see whether a second one follows.[^3]

## When the page still scrolls sideways

The tag tells the browser how wide the screen is. It does not make the content fit. If a page with a correct tag scrolls sideways or appears slightly zoomed out, some element is wider than the screen: often a table, a fixed-width embed, a long unbroken word or an image without `max-width: 100%`. Fix that element. Hiding the overflow on `body` only cuts the content off.

## When the keyboard covers a button

Since version 108, Chrome on Android leaves the page layout alone when the on-screen keyboard opens, as browsers on iOS already did. An element with `position: fixed` at the bottom, such as a chat bar or a checkout button, can end up behind the keyboard.[^4]

Chrome accepts an extra setting that shrinks the layout with the keyboard, as it did before:[^4]

```html
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">
```

Test in the other browsers your visitors use before relying on it.

## Check it

View the page source and look for exactly one viewport tag. A theme and a plugin can each add their own. In Lighthouse 13 and later the check is called "Optimize viewport for mobile". The older version of the check also failed on an `initial-scale` below 1.[^3] Then open the page on a real phone. A narrow desktop window is not a test of this tag.
