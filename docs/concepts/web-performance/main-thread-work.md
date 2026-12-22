---
title: "Main thread work"
group: "Running"
order: 3
summary: "How to read Lighthouse's breakdown of main thread time, and how to cut the part that is layout and drawing, not JavaScript."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/learn/performance/web-worker-overview
    quotes:
      - "in things such as scripting, some types of rendering work, HTML and CSS parsing,"
      - "to perform the work of reading image metadata from a JPEG file off of the main thread"
      - "Web workers are useful when you have computationally expensive work that just"
  - url: https://developer.chrome.com/docs/lighthouse/performance/mainthread-work-breakdown
    quotes:
      - "flags pages that keep the main thread busy for longer than 4 seconds"
      - "Lighthouse shows a breakdown of where CPU time was spent"
  - url: https://developer.chrome.com/docs/performance/insights/forced-reflow
    quotes:
      - "A forced reflow occurs when JavaScript queries geometric properties (such as offsetWidth) after styles have been invalidated by a change to the DOM state."
      - "Multiple forced reflows in quick succession is called \"layout thrashing\"."
  - url: https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing
    quotes:
      - "you should always batch your style reads and do them first"
      - "Layout is almost always scoped to the entire document."
      - "Forced Reflow insight, to help you quickly identify cases of forced synchronous layouts"
      - "Changes to \"geometric properties\", such as width, height, left, or top all require layout."
      - "using the forcedStyleAndLayoutDuration property"
  - url: https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count
    quotes:
      - "Today there are only two properties for which that is true - transforms and opacity"
      - "the element on which you change these properties should be on its own compositor layer"
      - "on devices with limited memory the impact on performance can far outweigh any benefit of creating a layer"
      - "every layer you create requires memory and management"
  - url: https://developer.chrome.com/docs/lighthouse/performance/non-composited-animations
    quotes:
      - "Lighthouse lists DOM nodes which have animations that were not composited along with the failure reason(s) for each animation"
  - url: https://web.dev/articles/off-main-thread
    quotes:
      - "Web workers don't have access to the DOM"
      - "it doesn't make your app faster"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers
    quotes:
      - "Data passed between the main page and workers is copied, not shared (except for certain objects that can be explicitly shared)."
      - "Transferable objects are transferred from one context to another with a zero-copy operation"
---

The browser does most of its work for a page on one thread: running scripts, reading HTML and CSS, and some of the drawing.[^1] Lighthouse flags a page that keeps this thread busy for more than 4 seconds during load, and shows what the time went on.[^2] Use that breakdown to choose where to look.

| Category in Lighthouse[^2] | Go to |
|---|---|
| Script evaluation, script parsing and compilation | [JavaScript execution](doc:concepts/web-performance/javascript-execution) |
| Style and layout | Below, and [DOM size](doc:concepts/web-performance/dom-size) |
| Rendering | [Animations](#animate-transform-and-opacity) below |
| Parsing HTML and CSS | [CSS](doc:concepts/web-performance/css-optimization) |
| Garbage collection | [Memory leaks](doc:concepts/web-performance/memory-leaks) |

## Stop forcing layout

The browser normally waits until your script has finished, then works out positions once. If the script changes a style and then asks for a size, the browser has to do the layout at once to answer.[^3] In a loop, that happens on every pass, and layout usually covers the whole document.[^4]

```js
// Slow: each pass reads after the previous pass wrote
for (const card of cards) card.style.width = box.offsetWidth + 'px';

// Fast: one read, then all the writes
const width = box.offsetWidth;
for (const card of cards) card.style.width = width + 'px';
```

Read first, then write.[^4] Sliders, sticky headers and "equal height" scripts are the usual offenders, and CSS grid, flexbox or `position: sticky` can often replace them outright.

The "Forced reflow" insight in the DevTools Performance panel flags these cases.[^4] On visitors' devices, the Long Animation Frames API reports the same cost per script as `forcedStyleAndLayoutDuration`.[^4] [Long tasks](doc:concepts/web-performance/long-tasks) shows how to collect it.

## Animate transform and opacity

Changing `width`, `top` or `margin` in an animation repeats layout for every frame.[^4] `transform` and `opacity` can skip both layout and paint, if the element has its own layer.[^5] Move a panel with `transform: translateX()` instead of `left`. Lighthouse lists the animations that miss this, with the reason, under "Avoid non-composited animations".[^6]

Do not put `will-change: transform` on everything as a precaution. Each layer takes memory, and on a weak phone the cost can outweigh the gain.[^5]

## Move calculation to a worker

A web worker runs JavaScript on its own thread. It suits heavy work with a small result, such as reading the metadata out of image files.[^1] It cannot touch the page,[^7] so most interface code and most analytics tags cannot move there.

Data is copied on the way in and out, which can cost more than the work itself for large objects. Buffers such as `ArrayBuffer` can be transferred without a copy.[^8] A worker does not make the job finish sooner.[^7] It keeps the page responsive while the job runs.
