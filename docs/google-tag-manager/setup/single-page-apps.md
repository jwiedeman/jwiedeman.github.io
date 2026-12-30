---
title: "Single-page apps"
summary: "Count views when the site changes screens without loading a page, without double counting."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications
    quotes:
      - "are websites that load an HTML document once and fetch any additional content using JavaScript APIs"
      - "If you configure your tags using Google Tag Manager, don't enable automatic history tracking in Google Analytics, as this can lead to double-counting page views."
      - "you can enable enhanced measurement in Google Analytics to automatically track page views based on browser history events"
  - url: https://www.analyticsmania.com/post/single-page-web-app-with-google-tag-manager/
    quotes:
      - "default pageview trigger is designed to fire only once, when a page initially loads in the browser"
      - "the title of the tracked page always belongs to the previous page"
      - "The developer can trigger the dataLayer.push at the exact moment the new content has finished loading and the page title is updated."
      - "By default, when the Google Tag fires, it sends the page_view to GA4."
      - "Some SPAs fire multiple history events during one navigation."
      - "you should go with Method 3: developer's help + dataLayer.push"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "you must first disable automatic history-based page views in GA4 to avoid double-counting"
      - "In Admin, under Data collection and modification, click Data"
      - "Under Page views > Show advanced settings, clear Page changes based on browser history events."
      - "In Tag Configuration, choose Google Analytics: GA4 Event."
      - "Don't add a trigger in the Triggering section for this Google tag. It is triggered as a setup tag using tag sequencing"
      - "create a Google tag that updates the page_location parameter whenever a history change occurs"
      - "The update parameter merges the configuration values into the existing tag configuration and suppresses an immediate duplicate page_view event."
      - "omitting it allows Google Analytics to automatically populate the previous virtual page URL as the referrer"
      - "captures the initial source that led the user to your site"
      - "Create a trigger that fires whenever a history change event (like pushState or replaceState) occurs in your SPA."
      - "To track the previous virtual page within your SPA as the referrer, you would need to implement a custom GTM variable"
  - url: https://www.analyticsmania.com/post/optimized-tagging-experience-in-gtm/
    quotes:
      - "These include options such as Manage automatic event detection"
      - "After migration, use GTM's Settings section to manage the shared configuration."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "The History Change trigger listens for the following browser history API events: hashchange, pushState, replaceState and popstate."
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "Returns a string denoting the event that triggered the history change event (popstate, pushState, replaceState, or polling)."
  - url: https://www.simoahava.com/gtm-tips/remember-to-flush-unused-data-layer-variables/
    quotes:
      - "Google Tag Manager persists items in its data model until you either manually delete the variable and/or its value from the data model, or until the user browses away from the page."
  - url: https://www.analyticsmania.com/post/fire-once-per-page-vs-once-per-event-vs-unlimited-in-google-tag-manager/
    quotes:
      - "the Once per page option will apply to ALL pageviews until the visitor reloads the browser tab"
  - url: https://www.simoahava.com/analytics/scroll-depth-trigger-google-tag-manager/
    quotes:
      - "the depth tracker would not reset to accommodate scrolling on the new, dynamically loaded content"
  - url: https://ppc.land/google-tag-manager-starts-counting-back-button-visits-it-used-to-miss/
    quotes:
      - "according to an entry dated November 9, 2026 in the release notes for Google Tag Manager"
      - "will be updated to record page views when a page is restored from the browser back/forward cache (bfcache)"
      - "gives no completion date"
      - "no opt-out is named"
order: 8
---

A single-page app (React, Vue, Angular and similar) loads its HTML document once and fetches the rest with JavaScript.[^1] Page View triggers fire once, when the document loads,[^2] so each screen change needs its own signal.

Pick **one** of these. Two together can count page views twice.[^1]

## Let GA4 do it

GA4's "Page changes based on browser history events" sends a page view whenever the app uses the History API, with no work in GTM. Google advises against it if you configure your tags in GTM, because the two can count the same view twice.[^1] It is safe only while no tag in GTM sends page views for screen changes.

Check the recorded titles. An app that changes the address before the title can report the previous one.[^2] Also check that filters and other non-page address changes do not count as views.

## Push it from the router

This is the most reliable way, because the app knows when a screen is ready and its title is set.[^2] In the router's after-navigation hook:

```javascript
dataLayer.push({
  event: 'virtual_page_view',
  page_location: location.href,
  page_title: document.title
});
```

This snippet assumes an initialized data layer. It has not been tested against a live container. If the Google tag handles the first page load, skip the router's initial callback. Start pushing when the shopper moves to the next screen.[^1][^2]

1. Turn off GA4's history option: in Google Analytics, **Admin → Data collection and modification → Data streams** → your stream → Enhanced measurement settings → **Page views → Show advanced settings**.[^3] With [destination tags](doc:google-tag-manager/setup/google-tag), also check automatic event detection in GTM's **Settings**.[^4]
2. Create Data Layer Variables for `page_location` and `page_title`.
3. Create a **Google Analytics: GA4 Event** tag named `page_view` with those two parameters, on a Custom Event trigger for `virtual_page_view`.[^3]
4. Do not push it for the first screen: by default the base tag already sent that view.[^2]

To keep the address current for events sent later, Google's tutorial adds a second Google tag that updates it: the same ID, the parameters `page_location`, `page_title` and `update: true`, and no trigger. Attach it to the page view tag as a setup tag under **Tag Sequencing**. `update` changes the settings without sending another page view.[^3]

Leave `page_referrer` out of these tags: Google says Analytics then fills in the previous screen by itself. The built-in Referrer variable keeps showing where the visitor first came from, so for other tools store the previous address yourself.[^3]

## Use a History Change trigger

When you cannot change the app, use the **History Change** trigger in place of the Custom Event above. This is the method in Google's tutorial.[^3] It fires for `pushState`, `replaceState`, `popstate` and hash changes,[^5] and some apps cause several of these in one navigation.[^2] Filter with the History Source variable, which holds the name of the one that fired.[^6]

## Find the extra page view

Open [Preview](doc:google-tag-manager/use/preview) and start on a product page. Follow an internal link to the cart, open a sorting control, then use the site's navigation to return to the product. If sorting is part of the same screen, expect three page views in total.

| Extra view appears | Check |
|---|---|
| As soon as the product loads | Does the router send a virtual view in addition to the automatic initial one?[^1][^2] |
| Each time the screen changes | Look for both a router push and a History Change trigger, then check GA4's history setting.[^1][^3] |
| Only when sorting | Inspect **History Source** for a URL update that left the screen in place.[^6] |

For an app that uses fragments, also [test a direct visit to a hash route](doc:google-analytics/setup/single-page-apps#if-the-first-screen-is-a-hash-route).

## Other effects

- **Data layer values persist** between screens. Clear what belongs to the old one, for example by pushing it as `undefined`.[^7]
- **Once per page** tags fire once until the browser really loads a page.[^8]
- **Scroll Depth** does not start again on a new screen, as Simo Ahava noted when the trigger came out in 2017.[^9]
- **Back/forward cache.** Google announced on November 9, 2026 that its tags that count history changes will also count a page restored from this cache. It gave no completion date and named no way to turn that off, so page views may rise without any change on your side.[^10]
