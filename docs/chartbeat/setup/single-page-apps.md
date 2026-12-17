---
title: Single-page apps and infinite scroll
summary: chartbeat.js counts only the first page load; call pSUPERFLY.virtualPage() with the new path, title, sections and authors on every later in-app page change.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/single-page-apps
  - https://help.chartbeat.com/hc/en-us/articles/210271287-FAQ-Does-Chartbeat-work-with-Single-Page-Apps-and-or-infinite-scroll-virtual-page-change
order: 3
---

On a site where pages change without a full reload, such as a single-page app, infinite scroll of articles, or content swapped in place, call `virtualPage` each time a new page appears:

```js
pSUPERFLY.virtualPage({
  sections: "Politics,Elections",
  authors: "Jane Doe",
  path: "/politics/new-article",
  title: "New article title"
});
```

From Chartbeat's docs; not run.

## Rules

- **Not on the first page.** `chartbeat.js` counts the landing page itself. Calling `virtualPage` there counts it twice.
- **Always pass all four values.** Anything left out is copied from the previous page, so an article with no author inherits the last author. Send `""` instead.
- **Use the same path format as the snippet**, so a story read by reload and by navigation is one page, not two.
- `virtualReferrer` overrides the referring page for these internal page views, if needed.

## Pages you do not want tracked

Call `pSUPERFLY.endTracking()` when the reader reaches such a page in-app, and do not load the snippet there. Call `virtualPage` again when they move on to a tracked page.
