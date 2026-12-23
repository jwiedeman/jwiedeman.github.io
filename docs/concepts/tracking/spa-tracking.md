---
title: "Single-page apps"
group: "Collection methods"
order: 3
terms: ["single-page app", "single-page apps"]
summary: "Why page views go missing or double in React, Vue and similar apps, what each kind of route change does to a tag, and how to test it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event
    quotes:
      - "just calling history.pushState() or history.replaceState() won't trigger a popstate event"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/History/pushState
    quotes:
      - "never causes a hashchange event"
  - url: https://plausible.io/docs/spa-support
    quotes:
      - "Plausible Analytics integrates automatically with modern pushState based frontend routers."
      - "A new pageview is counted when the path changes. If only the query string changes"
      - "The address is replaced with history.replaceState. This doesn't count as a pageview."
      - "you need to take an extra step to install the hash-based tracker instead of the default one"
  - url: https://developer.matomo.org/guides/spa-tracking
    quotes:
      - "Matomo cannot detect automatically when a new page is viewed"
      - "let Matomo know whenever the URL and the page title changes"
      - "you should update the referrer URL by setting it to the previous page URL"
      - "you also need to unset Custom Dimensions when changing the page as they would otherwise be tracked again"
      - "you need to instruct Matomo to scan the DOM for new content"
  - url: https://developers.facebook.com/documentation/meta-pixel/implementation/tag_spa.md
    quotes:
      - "to stop sending `PageView` events on history state changes but it is not recommended"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigation_API
    quotes:
      - "This is fired when any type of navigation is initiated"
      - "This is not the case with the History API, where it is sometimes hard to detect and respond to all navigations."
      - "Baseline 2026"
      - "The current specification doesn't trigger a navigate event on a page's first load."
  - url: https://developer.chrome.com/docs/web-platform/soft-navigations
    quotes:
      - "The soft navigations feature is enabled by default from Chrome 151."
      - "We plan to graduate these experimental metrics to stable metrics in May 2027."
      - "While these new APIs are limited to Chromium-based browsers only"
      - "measuring these across the whole page lifecycle as is the case for the current way"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications?hl=en
    quotes:
      - "If your SPA uses the History API, you can enable enhanced measurement in Google Analytics to automatically track page views based on browser history events."
---

A single-page app loads once and then swaps its content with JavaScript. A tag that counts on page load therefore counts one view per visit. Each further screen has to be reported, either by a tag that watches the address or by your router, and never by both.

## Why a tag can miss a route change

Routers change the address with `history.pushState()` or `history.replaceState()`. Neither call triggers the browser's `popstate` event, which comes from actions such as the back button.[^1] Nor does `pushState()` ever cause a `hashchange` event.[^2] A home-made listener on those events will record people going back and miss them going forward.

Tools get around this in different ways, so check yours before writing code:

| Tool | On a route change |
|---|---|
| GA4 | Automatic when enhanced measurement covers browser history changes:[^8] [GA4 single-page apps](doc:google-analytics/setup/single-page-apps) |
| Google Tag Manager | Needs a trigger or a data layer push: [three ways to do it](doc:google-tag-manager/setup/single-page-apps) |
| Plausible | Counts a new path. Ignores `replaceState` and changes to the query string only. Routing by `#` needs its hash version[^3] |
| Matomo | Not detected by the tracking code. Set the URL and title, then track the view[^4] |
| Meta Pixel | Sends `PageView` on history changes unless `disablePushState` is `true`, which Meta advises against[^5] |

The usual double count comes from a tag that is already automatic plus a view sent by hand.

## What goes wrong even when views are counted

**The old title.** Many apps change the address first and the title a moment later. A tag that fires on the address change files the view under the previous title. Send the view after the new screen has rendered.

**Views that are not pages.** Filters, tabs and map positions often change the address too. Decide which changes deserve a view, and exclude the rest.

**The referrer.** `document.referrer` belongs to the document, and the document never changes. For the second screen onward, supply the previous address yourself if the tool has a field for it. Matomo asks for this.[^4]

**Leftover values.** Page-level data survives from one screen to the next, so a product ID can end up on the contact page. Matomo tells you to unset custom dimensions for this reason.[^4] The [data layer](doc:concepts/tracking/data-layers) has the same problem.

**New elements.** Features that scan the page once, such as form and video tracking, do not see content added later. In Matomo you have to ask for a new scan.[^4]

## Send it from the router

The router knows when a screen is ready, so its after-navigation hook is the most reliable place. This Vue Router example was not run against a live property:

```javascript
let previous = null;

router.afterEach(async (to, from, failure) => {
  if (failure) return;
  await nextTick(); // import { nextTick } from 'vue'
  const url = location.origin + router.resolve(to).href;
  if (previous && to.path !== from.path) trackView({ url, title: document.title, referrer: previous });
  previous = url;
});
```

`trackView` stands for your tool's call. The first screen is skipped because the tag already counted it, and so are changes to the query string alone. If titles arrive with data from a server, call it after that data has loaded.

The browser's newer Navigation API has a `navigate` event that fires for every kind of navigation, something the History API lacks. It became available across current browsers only in 2026, and does not fire on the first load.[^6]

## Speed measurements

Core Web Vitals treat a whole visit to an app as one page: loading is measured once, and layout shifts and slow responses are counted across every screen. Since version 151, Chrome can also report each route change, which it calls a soft navigation. Google plans to move the matching field metrics from experimental to stable in May 2027.[^7] Only Chromium-based browsers support it.[^7] Until your tool does too, do not compare an app's scores with a multi-page site's as if they measured the same thing.

## Test it

1. Open the network panel and filter for your tool's collection address.
2. Load a page, follow four links, then press back twice. Expect seven views, each with the right address and title.
3. Use a filter or open a tab. Expect none, unless you chose to count it.
4. Reload on an inner page. Expect exactly one.
