---
title: Single-page apps
summary: GA4 counts route changes automatically when they use the browser's History API. Either rely on that or send page_view yourself, never both.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications?hl=en
    quotes:
      - "If your SPA uses the History API, you can enable enhanced measurement in Google Analytics to automatically track page views based on browser history events."
      - "pushState() and replaceState() method to update screens"
      - "Under Data collection and modification, click Data Streams > Web."
      - "Under Page Views, click Show advanced settings. Make sure to enable both Page loads and Page changes based on browser history events."
      - "When you click to a new virtual screen, you should see a new page_view event in DebugView."
      - "all engagement time is attributed to the initial page load"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "Google Analytics will send page_view events based on browser history changes even if you set send_page_view: false"
      - "The default value excludes the fragment portion of the URL."
      - "If you send manual pageviews without disabling pageview measurement, you may end up with duplicate pageviews."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "you must first disable automatic history-based page views in GA4 to avoid double-counting"
      - "clear Page changes based on browser history events"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "Defaults to the user's document.title value."
order: 11
---

In React, Vue and similar apps the page loads once and the address changes without a reload. GA4 needs to be told about each new view. Otherwise it treats the whole app as one page, and all engagement time goes to the first screen.[^1]

## Option 1: automatic

Routers that call `pushState` or `replaceState` are handled by enhanced measurement.[^1]

1. Open [[fact:google-analytics#streams_path]] and choose your web stream.[^1]
2. Under **Enhanced measurement**, click the gear, then **Show advanced settings** under **Page views**.[^3]
3. Keep **Page loads** and **Page changes based on browser history events** on.[^1]

Three things to check. The title defaults to whatever `document.title` holds,[^4] so if the app updates it after changing the address, look for views filed under the previous title. If it calls `replaceState` for filters or scroll position, look for page views that are not pages. If its routes live after a `#`, the default page address leaves that part out,[^2] so every view looks like the same page. In any of these cases, use option 2.

## Option 2: send it yourself

1. Turn off **Page changes based on browser history events**. If you skip this, you may get duplicate page views.[^2]
2. Add this function:

```javascript
const pageUrl = () => location.href;
let lastUrl = pageUrl();

function trackPage() {
  const url = pageUrl();
  gtag('event', 'page_view', {
    page_title: document.title,
    page_location: url,
    page_referrer: lastUrl
  });
  lastUrl = url;
}
```

3. Call it after each route change, once the new view has rendered and the title is set. Do not call it on the first load, which the tag already counts.

We have not run this sample against a live property. If your routes live after a `#`, make `pageUrl` return an address without one, such as `location.origin + '/' + location.hash.slice(2)` for `#/cart`.

Setting `send_page_view: false` does not stop history-based page views.[^2] It only stops the one sent when the tag loads.

If you use Google Tag Manager with a History Change trigger, turn off the automatic option too.[^3]

## Check it

With [DebugView](doc:google-analytics/troubleshoot/debugging) open, click through five routes. You should see five new `page_view` events,[^1] each with the right title and address, and the previous address as referrer.
