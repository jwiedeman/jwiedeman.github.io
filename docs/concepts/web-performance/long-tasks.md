---
title: "Long tasks"
group: "Running"
order: 2
summary: "How to find work that blocks the page for more than 50 milliseconds, on your machine and on visitors' devices, and how to break it up."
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
---

A long task is any piece of work that keeps the browser's main thread busy for more than 50 milliseconds. Everything past 50 ms counts as blocking time: a 120 ms task blocks for 70.[^1] A click that lands during one has to wait, which is how long tasks turn into a poor [INP](doc:concepts/web-performance/inp).

## Find them on your machine

Record the slow action in the DevTools Performance panel, with the CPU slowed down in its settings. Long tasks have a red triangle in the corner.[^1] Click one and read downwards to the function that took the time. If the time went to style and layout and not to a function of yours, see [main thread work](doc:concepts/web-performance/main-thread-work).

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

If breaking the work up is not enough, there is too much of it. [Send less JavaScript](doc:concepts/web-performance/javascript-execution) or [move it to a worker](doc:concepts/web-performance/main-thread-work#move-calculation-to-a-worker).
