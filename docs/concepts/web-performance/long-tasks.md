---
title: "Long tasks and main thread work"
group: "Running"
order: 2
summary: "How to find what keeps the browser's main thread busy, in the lab and on visitors' devices, and how to break up long tasks, stop forced layout and move work to a worker."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimize-long-tasks
    quotes:
      - "Any task that takes longer than 50 milliseconds is a long task. For tasks that exceed 50 milliseconds, the task's total time minus 50 milliseconds is known as the task's blocking period."
      - "Long tasks are indicated by a red triangle in the corner of the task"
      - "This means that all five functions will run as one task."
      - "that task gets added to the end of the queue"
      - "which means that if you yield in the middle of a task, the continuation of the current task will run before any other similar tasks are started"
      - "only yielding between them if it's been long enough since the last yield"
      - "We no longer recommend using this API"
  - url: https://developer.chrome.com/docs/web-platform/long-animation-frames
    quotes:
      - "the LoAF API has shipped from Chrome 123"
      - "which at best only tells you the container the long task happened in"
      - "Script attribution is only provided for scripts running in the main thread of a page, including same-origin iframes."
      - "Script information will also be limited to just the sourceURL (excluding any redirects) for no-cors cross-origin scripts"
      - "This can be resolved by fetching those scripts using CORS by adding crossOrigin = \"anonymous\" to the <script> call."
      - "better attribution data of each script that contributed to a long animation frame"
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/Scheduler.json
    quotes:
      - "\"yield\": { \"__compat\": {"
      - "\"chrome\": { \"version_added\": \"129\" }"
      - "\"firefox\": { \"version_added\": \"142\" }"
      - "\"safari\": { \"version_added\": false }"
  - url: https://web.dev/learn/performance/web-worker-overview
    quotes:
      - "in things such as scripting, some types of rendering work, HTML and CSS parsing,"
      - "to perform the work of reading image metadata from a JPEG file off of the main thread"
      - "Web workers are useful when you have computationally expensive work that just"
  - url: https://developer.chrome.com/docs/lighthouse/performance/mainthread-work-breakdown
    quotes:
      - "flags pages that keep the main thread busy for longer than 4 seconds"
      - "Lighthouse shows a breakdown of where CPU time was spent"
      - "Script parsing and compilation"
      - "Garbage collection"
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

The browser does most of its work for a page on one thread: running scripts, reading HTML and CSS, and some of the drawing.[^4] A long task is any piece of that work that takes more than 50 milliseconds. Everything past 50 ms counts as blocking time: a 120 ms task blocks for 70.[^1] A click that lands during one has to wait, which is how long tasks turn into a poor [INP](doc:concepts/web-performance/inp).

## See what the thread is busy with

Lighthouse flags a page that keeps the main thread busy for more than 4 seconds during load, and shows what the time went on.[^5] Use that breakdown to choose where to look.

| Category in Lighthouse[^5] | Go to |
|---|---|
| Script evaluation, script parsing and compilation | [Break them up](#break-them-up) below, or [send less JavaScript](doc:concepts/web-performance/javascript-execution) |
| Style and layout | [Forced layout](#stop-forcing-layout) below, and [DOM size](doc:concepts/web-performance/dom-size) |
| Rendering | [Animations](#animate-transform-and-opacity) below |
| Parsing HTML and CSS | [CSS](doc:concepts/web-performance/css-optimization) |
| Garbage collection | [Memory leaks](doc:concepts/web-performance/memory-leaks) |

## Find them on your machine

Record the slow action in the DevTools Performance panel, with the CPU slowed down in its settings. Long tasks have a red triangle in the corner.[^1] Click one and read downwards to the function that took the time, or to the style and layout work it set off.

## Find them on visitors' devices

The Long Tasks API reports that something was slow, but at best names the frame it happened in. The Long Animation Frames API, in Chrome since version 123, names the script as well:[^2]

```js
new PerformanceObserver((list) => {
  for (const frame of list.getEntries()) {
    if (frame.blockingDuration < 100) continue;
    for (const script of frame.scripts) {
      console.log(Math.round(script.duration), script.sourceURL, script.invoker);
    }
  }
}).observe({ type: 'long-animation-frame', buffered: true });
```

Replace `console.log` with a call to your analytics. Know the blind spots: iframes from other domains give no script details, and a script from another domain shows only its address unless its tag has `crossorigin="anonymous"`[^2] and its server allows that.

## Break them up

Splitting code into small functions does not help. Functions that call each other still run as one task.[^1] The code has to stop and give the thread back:

```js
const pause = () =>
  globalThis.scheduler?.yield
    ? scheduler.yield()
    : new Promise((resolve) => setTimeout(resolve, 0));

async function processAll(items, handle) {
  let last = performance.now();
  for (const item of items) {
    handle(item);
    if (performance.now() - last > 50) {
      await pause();
      last = performance.now();
    }
  }
}
```

After `scheduler.yield()`, your code continues before other waiting work of the same kind. With `setTimeout` it goes to the back of the queue,[^1] so on a busy page it finishes later. `scheduler.yield()` works in Chrome from version 129 and Firefox from 142. MDN's data lists no Safari support,[^3] so keep the fallback. Pausing after every item wastes time, which is why the code checks the clock.[^1]

In a click handler, change what the visitor sees first, then pause, then do the rest, such as sending analytics.

Older articles recommend `isInputPending()`. Google withdrew that advice, partly because the function can miss real input.[^1]

## Stop forcing layout

The browser normally waits until your script has finished, then works out positions once. If the script changes a style and then asks for a size, the browser has to do the layout at once to answer.[^6] In a loop, that happens on every pass, which is called layout thrashing,[^6] and layout usually covers the whole document.[^7]

```js
// Slow: each pass reads after the previous pass wrote
for (const card of cards) card.style.width = box.offsetWidth + 'px';

// Fast: one read, then all the writes
const width = box.offsetWidth;
for (const card of cards) card.style.width = width + 'px';
```

Read first, then write.[^7] Sliders, sticky headers and "equal height" scripts are the usual offenders, and CSS grid, flexbox or `position: sticky` can often replace them outright.

The "Forced reflow" insight in the Performance panel flags these cases. In the script entries of the code above, `forcedStyleAndLayoutDuration` gives the same cost on visitors' devices.[^7]

## Animate transform and opacity

Changing `width`, `top` or `left` in an animation repeats layout for every frame.[^7] `transform` and `opacity` can skip both layout and paint, if the element has its own layer.[^8] Move a panel with `transform: translateX()` instead of `left`. Lighthouse lists the animations that miss this, with the reason, under "Avoid non-composited animations".[^9]

Do not put `will-change: transform` on everything as a precaution. Each layer takes memory, and on a weak phone the cost can outweigh the gain.[^8]

## Move calculation to a worker

A web worker runs JavaScript on its own thread. It suits heavy work with a small result, such as reading the metadata out of image files.[^4] It cannot touch the page,[^10] so most interface code and most analytics tags cannot move there.

Data is copied on the way in and out, which can cost more than the work itself for large objects. Buffers such as `ArrayBuffer` can be transferred without a copy.[^11] A worker does not make the job finish sooner.[^10] It keeps the page responsive while the job runs.
