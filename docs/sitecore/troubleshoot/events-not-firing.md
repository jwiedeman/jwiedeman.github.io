---
title: Events not firing
summary: "Tracking faults that come from Sitecore itself: cached components, editor sessions, single-page navigation, and the conditions its own analytics needs before it records a visit."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/cookies-used-by-sitecore.html
    quotes:
      - 'Used by Experience Editor to indicate Edit, Preview, or Normal mode.'
      - 'The privacy component only sets a cookie - it does not disable tracking'
      - 'Only issued if tracking is enabled.'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/configure-html-caching.html
    quotes:
      - 'The HTML cache is an output cache that caches renderings, not whole pages.'
      - 'Sitecore caches output based on the item accessed.'
      - 'Sitecore stores the final rendered markup and reuses it for subsequent requests'
      - 'Sitecore caches output for each authenticated user.'
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - 'Next.js will ensure the script will only load once, even if a user navigates between multiple pages.'
  - url: https://github.com/Sitecore/xmcloud-starter-js/blob/97a710e5015fd304571372c0fff8a8b7b83d6c20/examples/basic-nextjs/src/components/content-sdk/CdpPageView.tsx
    quotes:
      - '}, [mode, route, context.variantId, siteName]);'
      - 'if (!mode.isNormal || !route?.itemId) {'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/limitations-and-restrictions-of-experience-edge.html
    quotes:
      - "Experience Edge doesn't support contextual or dynamic output from the Layout Service based on user, query strings, and so on."
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/enable-disable-the-xdb-and-the-tracker.html
    quotes:
      - 'You must also include the VisitorIdentification tag or helper in your layout in order to track visitors.'
      - 'If the Xdb.Tracking.Enabled is set to false, tracking is disabled for all sites - even if enableTracking is set to true on an individual site node.'
      - 'any data gathered from the contact is discarded at the end of the session'
      - 'The XM Scaled packages only contain CMS-specific components'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-platform/enable-the-web-analytics-tracking-feature.html
    quotes:
      - '@Html.Sitecore().VisitorIdentification()'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-platform/robot-detection-overview.html
    quotes:
      - 'It classifies all visitors on their first visit as robots, using classification code 925.'
      - 'detecting computer mouse movements, or touch screen actions on a mobile phone or tablet'
      - 'This ensures that only genuine contacts are registered in the xDB.'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-platform/walkthrough--configuring-a-website-to-require-explicit-consent-for-tracking.html
    quotes:
      - 'Contacts that do not provide explicit consent are not tracked.'
      - 'Set the explicitConsentForTrackingIsRequired attribute on the <site> element to true'
      - 'Sitecore does not provide a default cookie consent banner rendering.'
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/add-a-cookie-warning-message-to-your-site.html
    quotes:
      - 'It does not affect tracking functionality, and is merely a warning for visitors that tracking is enabled on the site.'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/troubleshooting-personalization-and-tracking-events.html
    quotes:
      - 'Starter applications disable personalization and browser page view tracking in development mode. They also skip browser tracking in editing and preview modes.'
      - "Adding a language doesn't automatically assign an analytics identifier."
      - 'Rebuild and redeploy the Next.js application after changing public environment variables.'
      - 'Assign an analytics identifier to the site and each language you want to track or personalize.'
      - 'Use the Live context when testing published content on the public site.'
      - "If analytics_core is missing, check the following causes"
      - 'window.scContentSDK?.analytics_core?.options'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/configure-consent-for-tracking-and-personalization.html
    quotes:
      - 'Setting enableCookie: false in SDK initialization does not prevent this event API from sending requests.'
      - 'Content SDK does not provide a cookie-consent UI or a direct integration with consent-management platforms.'
      - 'You must also conditionally enable or disable the personalization middleware/proxy and page-view tracking through CdpPageView.'
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-platform/visitor-identification-using-the-robot-detection-component.html
    quotes:
      - 'Adds a reference to the layouts/system/VisitorIdentification.js file to load the visitor identification JavaScript file.'
order: 2
---

Work through [Events not firing](doc:concepts/tracking/events-not-firing) for causes that any site can have. The first part of this page covers tags from other companies on a Sitecore site. The second covers [Sitecore's own analytics](#xp-records-no-visits).

## Test as a visitor, not as an editor

Open the public address in a private window. Your normal browser may still be in an editing session: on XM and XP the cookie `{website}#sc_mode` records whether it is in Edit, Preview or Normal mode.[^1] A tag that is [limited to normal mode](doc:sitecore/setup/add-scripts) is meant to stay silent in the other two.

If the tag is missing in the private window as well, check that the item is published, and on SXA that the page's design includes the metadata partial with the script.

## XM and XP: every page sends the same values

**Symptom:** the page title or ID in the data layer belongs to another page, often the first one opened after a publish.

Sitecore does not cache whole pages. It caches the HTML of single components and reuses it.[^2] If a component that prints the data layer is marked **Cacheable** with nothing else selected, all pages get the same copy. Tick **Vary by Data** to store one copy per item,[^2] or print the data layer in the layout view, which that cache does not cover.

Leave the visitor's name, login state and cart out of any cached component. **Vary by User** separates logged-in users, but at the price of one copy for each of them.[^2] Read such values in the browser instead.

## SitecoreAI: only the first page is counted

Where the front end changes pages without reloading the document, as Next.js links do, a script placed for all pages loads only once.[^3] A tag that counts a page view when it loads will count one per visit.

Send later page views from a component that watches the route. Sitecore's own `CdpPageView` is a working example: it sends an event whenever the route changes, and none outside normal mode.[^4] Turn off automatic page views in the tag, or in its settings for browser history changes, so that nothing is counted twice. [Single-page apps](doc:concepts/tracking/spa-tracking) covers the choices.

Do not expect visitor details in the page data that Sitecore delivers. Experience Edge cannot vary its answer by user or query string.[^5]

## XP records no visits

The rest of this page is about Sitecore's own analytics. On XP, all of these must be true:

1. The servers were installed from the XP packages. The XM packages do not include the tracker's configuration.[^6]
2. `Xdb.Tracking.Enabled` is true. If it is false, `enableTracking="true"` on a site has no effect.[^6]
3. `Xdb.Enabled` is true. With tracking on and xDB off, visits seem to work but are thrown away when the session ends.[^6]
4. Every layout contains `@Html.Sitecore().VisitorIdentification()`.[^6][^7]

The cookie `SC_ANALYTICS_GLOBAL_COOKIE` is set only when tracking is enabled,[^1] so if it is missing, check items 1 and 2, then [consent](#xp-counts-fewer-visits-than-other-tools). It can be present when item 3 is the fault.

## XP counts fewer visits than other tools

XP treats every new visitor as a robot until a script sees the mouse move or the screen being touched.[^8] That script comes from the `VisitorIdentification` line,[^13] so a layout without it can leave real people classed as robots. Automated tests that never move a mouse can be missed too, which makes them a poor way to prove that tracking works. Move the mouse on a real page.

Consent is the other common reason. If the site has `explicitConsentForTrackingIsRequired="true"`, nobody is tracked until your code records their consent, and Sitecore supplies no banner to do it.[^9]

**SXA's Privacy Warning is not a consent tool.** It shows a message and sets a cookie, but tracking carries on whatever the visitor clicks.[^1][^10] If your banner is this component, XP tracks visitors before they agree.

## SitecoreAI analytics shows no data

Check these in order:

- **Where you are testing.** The starter sends nothing in development, editing or preview.[^11] Use a production build of the published site.
- **The analytics identifier.** Each site needs one, and so does each language you want to track. Adding a language does not assign it.[^11]
- **The context ID.** `NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID` must be the Live one when you test the public site. After changing it, rebuild and redeploy.[^11]
- **The browser.** Type `window.scContentSDK?.analytics_core?.options` in the console. No result means that the SDK did not start, failed to get a visitor ID or has its cookie turned off.[^11]

Consent works the other way round from what the setting suggests. `enableCookie: false` stops the cookie but not the page view requests. The Content SDK has no consent banner and no link to one, so your code must also hold back `CdpPageView` and the personalization proxy.[^12]
