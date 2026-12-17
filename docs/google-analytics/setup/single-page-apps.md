---
title: Single-page apps
summary: GA4 counts route changes automatically when they use the browser's History API. Either rely on that or send page_view yourself, never both.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
  - https://developers.google.com/analytics/devguides/collection/ga4/views
  - https://support.google.com/analytics/answer/9216061
order: 11
---

In React, Vue and similar apps the page loads once and the address changes without a reload. GA4 needs to be told about each new view.

## Option 1: automatic

Routers that call `pushState` or `replaceState` are handled by enhanced measurement.

1. Open [[fact:google-analytics#streams_path]] and choose your web stream.
2. Under **Enhanced measurement**, click the gear, then **Show advanced settings** under **Page views**.
3. Keep **Page changes based on browser history events** on.

Two things to check. If the app updates the page title after changing the address, views can be filed under the previous title. If it calls `replaceState` for filters or scroll position, you get page views that are not pages. In either case, use option 2.

## Option 2: send it yourself

1. Turn off **Page changes based on browser history events**.
2. Add this function:

```javascript
let lastUrl = location.href;

function trackPage() {
  gtag('event', 'page_view', {
    page_title: document.title,
    page_location: location.href,
    page_referrer: lastUrl
  });
  lastUrl = location.href;
}
```

3. Call it after each route change, once the new view has rendered and the title is set. Do not call it on the first load, which the tag already counts.

Setting `send_page_view: false` does not stop history-based page views. That misunderstanding is a common cause of double counting.

If you use Google Tag Manager with a History Change trigger, turn off the automatic option too.

## Check it

With [DebugView](doc:google-analytics/troubleshoot/debugging) open, click through five routes. You should see five new `page_view` events, each with the right title and address, and the previous address as referrer.
