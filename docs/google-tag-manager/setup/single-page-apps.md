---
title: "Single-page apps"
summary: "Count views when the site changes screens without loading a page, without double counting."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/7679410
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
  - https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
  - https://support.google.com/tagmanager/answer/7679322
  - https://support.google.com/tagmanager/answer/7679218
  - https://support.google.com/tagmanager/answer/4620708
  - https://developers.google.com/tag-platform/tag-manager/datalayer
order: 8
---

A single-page app (React, Vue, Angular and similar) loads the container once. Page View triggers fire once and never again, so each screen change needs its own signal.

Pick **one** of these. Google warns that using two together counts page views twice.

## Let GA4 do it

GA4's "Page changes based on browser history events" sends a page view whenever the app uses the History API. It needs no work in GTM. Check the recorded titles: an app that changes the address before the title could report the previous one. Also check that filters and other non-page address changes do not count as views.

## Push it from the router

The app knows when a screen is ready and what it is called, so the address and title are right. In the router's after-navigation hook:

```javascript
dataLayer.push({
  event: 'virtual_page_view',
  page_location: location.href,
  page_title: document.title
});
```

1. Turn off GA4's history option: [[fact:google-analytics#streams_path]] → your stream → Enhanced measurement settings → Page views → Show advanced settings. With destination tags, also check automatic events on GTM's Settings page.
2. Create Data Layer Variables for `page_location` and `page_title`.
3. Create a GA4 Event tag named `page_view` with those two parameters, on a Custom Event trigger for `virtual_page_view`.
4. Do not push it for the first screen: the base tag already sent that view.

Google's tutorial also keeps the base tag's address up to date for later events. It adds a second Google tag with the same ID and the parameters `page_location`, `page_title` and `update: true`, gives it no trigger, and attaches it to the page view tag as a setup tag under **Tag Sequencing**.

## Use a History Change trigger

When you cannot change the app, use the **History Change** trigger in place of the Custom Event above. It also fires for `replaceState` and hash changes, so expect extra events and filter with the History Source variable.

## Other effects

- **Data layer values persist** between screens. Clear what belongs to the old one.
- **Once per page** tags fire once until the browser really loads a page.
- **Scroll Depth** thresholds and "once per page" visibility triggers also reset only on a real page load.
- **Back/forward cache.** Since November 2026, Google tags that count history changes also count a page restored from this cache.
