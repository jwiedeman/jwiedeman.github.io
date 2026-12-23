---
title: "Memory leaks"
group: "Running"
order: 6
summary: "How to tell whether a page keeps memory it no longer needs, find what is holding on to it, and let go."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/devtools/memory-problems
    quotes:
      - "If a site is progressively using more and more memory, then you've"
      - "During collections, all script execution is paused."
      - "A node is said to be \"detached\" when it's removed from the DOM tree but"
      - "Type Detached in the Class filter input box"
      - "Right-click on the table header of the Task Manager and enable JavaScript memory."
      - "DOM nodes are stored in OS memory. If this value is increasing, DOM nodes are getting created."
      - "represents how much memory the reachable objects on your page are using"
      - "It's a good practice to start and end your recording with a forced garbage collection."
  - url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management
    quotes:
      - "This algorithm reduces the definition of \"an object is no longer needed\" to \"an object is unreachable\"."
      - "the mark-and-sweep algorithm won't consider x as reachable if nothing else strongly holds to it"
  - url: https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots
    quotes:
      - "For example, doing an action and reversing it, like opening a document and closing it, shouldn't leave extra objects behind."
      - "Taking a snapshot always starts with garbage collection."
  - url: https://web.dev/articles/monitor-total-page-memory-usage
    quotes:
      - "It is easy to introduce one by forgetting to unregister an event listener, by"
      - "it is still reachable via object.b in the callback"
      - "accumulating objects in arrays, and so on."
      - "Currently the API is supported only in Chromium-based browsers, starting in Chrome 89."
      - "is only available in cross-origin-isolated pages"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
    quotes:
      - "The listener will be removed when the abort() method of the AbortController which owns the AbortSignal is called."
---

A page leaks if its memory use keeps growing while someone uses it.[^1] The browser frees an object only when nothing can reach it any more,[^2] so a leak is always a forgotten reference. The page grows slow and may stutter, because all scripts pause while the browser cleans up.[^1]

It matters most on pages that stay open: single-page apps, dashboards, chat, maps and infinite lists. On an ordinary site, where each click loads a new page, look elsewhere first.

## Confirm it

1. Open Chrome's Task Manager with Shift+Esc, right-click the header and turn on "JavaScript memory".
2. Repeat one action ten times, such as opening and closing the same dialog.
3. Watch the number in parentheses, which counts only memory still in use.[^1] If it climbs with every round, there is probably a leak. Watch the "Memory footprint" column too: elements are counted there, not in the JavaScript figure.[^1]

Some rise and fall is normal, as the browser cleans up now and then. What counts is whether the low points rise.

## Find what is holding on

In the DevTools Memory panel, take a heap snapshot, do the action and undo it a few times, then take another. Choose the Comparison view. An action that has been undone should leave nothing extra behind.[^3]

Then type `Detached` in the class filter. This lists elements that were removed from the page but are still held by a script, a common kind of leak.[^1] Select one, and the lower pane shows which variable holds it.

## Usual causes

| Cause | Fix |
|---|---|
| Listeners on `window` or `document`, added each time a component opens[^4] | Remove them when it closes |
| `setInterval` that is never stopped, which keeps everything its function uses[^4] | `clearInterval` |
| Arrays or maps that only ever grow, such as a log or cache[^4] | Set a maximum size |
| Data about elements kept in a `Map` | Use a `WeakMap`, which does not keep its keys alive[^2] |
| A chart, map or video player from a library | Call its own `destroy` or `dispose` method before removing the element |

One `AbortController` can remove every listener a component added:[^5]

```js
// position() and onKey() stand for your own functions
function openPanel(panel) {
  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener('resize', () => position(panel), { signal });
  document.addEventListener('keydown', onKey, { signal });
  return () => { controller.abort(); panel.remove(); };
}
```

If the leak comes from a third-party script, block that script in DevTools and repeat the test to be sure before you contact the vendor.

## Measuring on visitors' devices

`performance.measureUserAgentSpecificMemory()` reports a page's memory use. It works only in Chromium browsers, and only on cross-origin isolated pages.[^4] If yours is not isolated, leave a page open for an hour of realistic use and compare snapshots yourself.
