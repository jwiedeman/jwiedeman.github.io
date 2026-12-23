---
title: "Interaction to Next Paint (INP)"
group: "Core Web Vitals"
order: 3
terms: ["Interaction to Next Paint", "INP"]
summary: "Which interactions INP counts, how to find the slow one, and how to fix each of its three phases."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/inp?hl=en
    quotes:
      - "observing the latency of all click, tap, and keyboard interactions that occur throughout the lifespan of a user's visit to a page"
      - "An INP below or at 200 milliseconds means a page has good responsiveness."
      - "An INP above 500 milliseconds means a page has poor responsiveness."
      - "we ignore one highest interaction for every 50 interactions"
      - "Users may also interact with the page in other ways, like hovering, zooming, or scrolling. These interactions are not observed for the purposes of INP."
      - "the intent of INP is not to measure all the eventual effects of an interaction"
      - "some lab tools won't report a page's INP because they only observe the loading of a page without any interactions"
      - "it can't tell you what caused the problem"
      - "The page was loaded, but the user never clicked, tapped, or pressed a key on their keyboard."
      - "INP within iframes are needed to measure the user experience for the top level page"
  - url: https://web.dev/articles/optimize-inp?hl=en
    quotes:
      - "The input delay, which starts when the user initiates an interaction with the page, and ends when the event callbacks for the interaction begin to run."
      - "The processing duration, which consists of the time it takes for event callbacks to run to completion."
      - "The presentation delay, which is the time it takes for the browser to present the next frame which contains the visual result of the interaction."
      - "interacting with the page during load—when the main thread is often busiest"
      - "limit what gets run to just the logic required to apply visual updates for the next frame"
      - "large DOMs do require more work to render than small DOMs"
      - "by updating styles and then immediately requesting the values of those styles in JavaScript, the browser is forced to do synchronous layout work"
  - url: https://web.dev/articles/find-slow-interactions-in-the-field?hl=en
    quotes:
      - "The attribution build of the web-vitals library surfaces additional data you can get from users in the field"
      - "including which part of the interaction you should focus on"
  - url: https://web.dev/articles/optimize-long-tasks?hl=en
    quotes:
      - "scheduler.yield() is not yet supported in all browsers, so a fallback is needed."
      - "the continuation of the current task will run before any other similar tasks are started"
  - url: https://web.dev/articles/lab-and-field-data-differences?hl=en
    quotes:
      - "If a site is not optimized for mobile viewing, browsers will add a 300 ms delay after any tap before running event handlers."
      - "To avoid the tab delay issue on a page, always specify a mobile viewport."
  - url: https://web.dev/articles/top-cwv?hl=en
    quotes:
      - "If you're using a tag manager, periodically optimize your tags."
---

INP is the time from a click, tap or key press until the browser can draw the next frame. It covers the whole visit and reports roughly the slowest interaction. Good is 200 ms or less, and over 500 ms is poor.[^1] The [75th percentile rule](doc:concepts/web-performance/core-web-vitals#what-passing-means) applies.

## What counts

Scrolling, hovering and zooming do not count. One slowest interaction is ignored for every 50, so on most pages the worst one is the score. Interactions inside iframes, such as an embedded video player, count toward your page.[^1]

INP measures the next frame, not the finished result.[^1] A search that takes two seconds can still have a good INP if a spinner appears at once. A page where nobody clicks has no INP.[^1]

## Find the slow interaction

Lighthouse's normal page load has no visitor and so no INP.[^1] It shows [Total Blocking Time](doc:concepts/web-performance/tbt) as a stand-in. The public Chrome data tells you that a page is slow but not why.[^1] To learn which element and which phase, collect data from your own visitors with the attribution build of the `web-vitals` library:[^3]

```js
import { onINP } from 'web-vitals/attribution';

onINP(({ value, rating, attribution }) => {
  navigator.sendBeacon('/analytics', JSON.stringify({
    value,
    rating,
    target: attribution.interactionTarget,
    inputDelay: attribution.inputDelay,
    processing: attribution.processingDuration,
    presentation: attribution.presentationDelay,
  }));
});
```

This sample was not run against a live site; `/analytics` stands for your own endpoint.

Then repeat that interaction in the Performance panel of Chrome DevTools. Also try it while the page is still loading, when the browser is busiest.[^2]

## Fix the phase that is slow

Every interaction has three phases.[^2]

| Phase | What it is | Usual fix |
|---|---|---|
| Input delay | Waiting for other work to finish | Less script, and [long tasks](doc:concepts/web-performance/long-tasks) broken up |
| Processing | Your event handlers run | Do only the visible change first |
| Presentation delay | The browser lays out and draws the frame | A smaller [DOM](doc:concepts/web-performance/dom-size), fewer forced layouts |

**Input delay.** Much of it comes from scripts that have nothing to do with the click. Go through the tag manager and remove tags nobody uses, which Google also recommends.[^6] See [third-party scripts](doc:concepts/web-performance/third-party-scripts).

If taps are slow everywhere, check for a mobile viewport tag. Without one, browsers can add 300 ms to each tap.[^5]

**Processing.** Update the screen, give the browser a chance to draw, then do the rest:[^2]

```js
button.addEventListener('click', () => {
  showConfirmation();
  requestAnimationFrame(() => {
    setTimeout(() => {
      saveCart();
      sendAnalytics();
    }, 0);
  });
});
```

The function names are placeholders. Do not defer work this way if the click leaves the page, because it may never run.

For long loops, `await scheduler.yield()` lets waiting clicks in and then resumes ahead of similar work. It is not in every browser, so add a fallback.[^4]

**Presentation delay.** Large DOMs take more work to draw. Changing a style and then reading a size such as `offsetHeight` in the same task forces an extra layout, so read first and write after.[^2]
