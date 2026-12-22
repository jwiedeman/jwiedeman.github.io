---
title: Single-page apps and infinite scroll
summary: chartbeat.js counts only the first page load; call pSUPERFLY.virtualPage() with the new path, title, sections and authors on every later in-app page change.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/single-page-apps
    quotes:
      - "uses infinite scroll, serves up content dynamically, or pages change without the DOM refreshing"
      - "Anytime a visitor internally navigates to a new page via virtual page change, the virtualPage function should be called."
      - "virtualPage should never be called when a user initially arrives on a page from an external source"
      - "The initial pageview event will be captured instead by our tracker, chartbeat.js."
      - "our tracker will attribute the values received from the user's previous page to this new pageview triggered by the virtualPage call"
      - "simply set that variable to an empty string"
      - "must be consistent with those values configured by your team in our JavaScript tag"
      - "This variable can only be used to override the referring page URL for internally-referred pageviews"
      - "please call pSUPERFLY.endTracking() when a user arrives to the non-tracked page"
      - "This non-tracked page should also not load our chartbeat.js snippet"
      - "call virtualPage again for that new dynamic page"
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - 'var hd=new Y,Z={};o.pSUPERFLY=Z;'
      - 'Z.virtualPage=fd(function(){'
order: 3
---

Call `virtualPage` whenever a new page appears without a full reload: a route change, the next article in an infinite scroll, or content swapped in place.[^1]

```js
if (window.pSUPERFLY) {
  pSUPERFLY.virtualPage({
    sections: "Politics,Elections",
    authors: "Jane Doe",
    path: "/politics/new-article",
    title: "New article title"
  });
}
```

Chartbeat's example with a guard added; not run. The guard is there because `chartbeat.js` creates `pSUPERFLY` itself,[^2] so the object does not exist until the script has loaded, and never exists for readers who block it.

## Rules

- **Not on the first page.** `chartbeat.js` counts the page the reader lands on.[^1] Many routers fire a change event on start-up; skip that one.
- **Always pass all four values.** Anything left out keeps the previous page's value, so an article without an author inherits the last one. Send `""` instead.[^1]
- **Keep the values consistent with the snippet.**[^1] If the snippet reports `example.com/story` and the call sends a different form of the path, one story appears as two pages.

`virtualReferrer` overrides the referring page for these in-app views. Few sites need it.[^1]

## Pages you do not want tracked

Call `pSUPERFLY.endTracking()` when the reader reaches such a page in the app, and do not load the snippet there. Call `virtualPage` when they move on to a tracked page.[^1] Without `endTracking`, the previous article keeps collecting time.
