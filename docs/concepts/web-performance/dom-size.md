---
title: "DOM size"
group: "Running"
order: 5
summary: "When a large number of page elements really slows a page, how Lighthouse now judges it, and how to skip the cost."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/dom-size-and-interactivity
    quotes:
      - "DOM size is excessive when it exceeds 1,400 nodes"
      - "interactions that modify or update the DOM trigger expensive layout work"
      - "shows the number of affected elements"
      - "omitting those parts of the DOM on startup"
  - url: https://developer.chrome.com/docs/lighthouse/performance/dom-size
    quotes:
      - "This audit has moved into the Optimize DOM size insight as of Lighthouse 13."
  - url: https://developer.chrome.com/docs/performance/insights/dom-size
    quotes:
      - "This insight only fails if there is a large layout or style recalculation exceeding a duration of 40ms."
      - "A large layout update involves over 100 layout objects (which are roughly elements)."
      - "A large style recalculation affects more than 300 elements."
      - "This insight considers the entire DOM, including within shadow roots."
      - "It also ignores <iframe> contents."
      - "A deep DOM tree is not a performance issue on its own"
      - "use virtual scrolling with the Component Dev Kit (CDK)"
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility
    quotes:
      - "the skipped contents must still be available as normal to user-agent features such as find-in-page"
      - "elements intentionally hidden with display: none or visibility: hidden will still appear in the accessibility tree"
  - url: https://web.dev/articles/content-visibility
    quotes:
      - "will lay out as if it was empty. If the element does not have a height specified"
      - "it will retain the rendered intrinsic size"
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/properties/content-visibility.json
    quotes:
      - "#valdef-content-visibility-auto\", \"tags\": [ \"web-features:content-visibility\" ], \"support\": { \"chrome\": { \"version_added\": \"85\" }"
      - "\"firefox\": { \"version_added\": \"125\" }"
      - "\"safari\": [ { \"version_added\": \"26\" }, { \"version_added\": \"18\", \"version_removed\": \"26\""
      - "\"notes\": \"Skipped content is not findable via find-in-page.\""
  - url: https://www.w3.org/TR/css-contain-2/
    quotes:
      - "if its principal box is an internal table box"
      - "Giving an element size containment has no effect if any of the following are true"
---

The number of elements on a page is not a problem in itself. It becomes one when something changes and the browser has to recalculate styles and positions for many of them at once, often in answer to a click.[^1] So measure the recalculation, not only the count.

## Lighthouse no longer fails you for the count

Older advice names fixed limits, such as 1,400 nodes.[^1] In Lighthouse 13 that audit became the "Optimize DOM size" insight.[^2] The insight fails only if a large layout or style update took more than 40 ms. "Large" means over 100 layout objects or over 300 restyled elements. It ignores what is inside iframes, and depth alone does not count against you.[^3]

For a quick count, run this in the browser console:

```js
document.querySelectorAll('*').length
```

It misses elements inside shadow roots, which the insight does count.[^3]

To see whether it hurts, record the slow interaction in the DevTools Performance panel and select a "Recalculate Style" event. The details show how many elements were affected.[^1]

## Usual sources

- Menus written out twice, once for desktop and once for mobile, with every submenu
- Product grids and filters that print hundreds of options
- Page builders that wrap each item in several `<div>`s
- Long tables and comment threads

## Reduce the work

**Leave it out until needed.** Add a closed dialog, a mega menu or old comments to the page when someone opens them.[^1] Keep anything search engines must read in the HTML.

**Show long lists in pages, or only the visible rows.** The second approach is called virtual scrolling; Angular's component kit includes it, for example.[^3] The browser's own find command cannot find rows that are not there, so pagination is often the better choice for content.

**Skip what is off screen.** This leaves the elements in place but does not lay them out until they come near:

```css
.comment, .product-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 300px;
}
```

Find-in-page and keyboard focus still work.[^4] The second line gives a placeholder height. Without it, skipped elements collapse as if they were empty and the scrollbar jumps. With `auto`, the browser remembers the real height after showing the element once.[^5] MDN's data lists the `auto` value in Chrome from version 85, Firefox from 125 and Safari from 18. In Safari before version 26, find-in-page misses the skipped content.[^6] Older browsers simply lay everything out as before. Table rows gain nothing, because the size containment it depends on has no effect on them.[^7]

One accessibility trap: inside skipped sections, items hidden with `display: none` can still be exposed to screen readers. Add `aria-hidden="true"` to them.[^4]
