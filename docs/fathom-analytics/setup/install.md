---
title: Install
summary: Add a site in Fathom to get its Site ID, then put one deferred script tag with data-site in the head of every page; your visit should show in the dashboard's realtime count straight away.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/start/install
  - https://usefathom.com/docs/script/script-advanced
  - https://usefathom.com/docs/script/eu-isolation
  - https://usefathom.com/docs/troubleshooting/not-working
  - https://usefathom.com/docs/integrations/spas
  - https://usefathom.com/docs/start/trials
order: 1
---

## 1. Add the site

Sign up (a [[fact:fathom-analytics#trial]] trial; Fathom emails before the first charge) and add your website. Fathom gives the site an ID of letters such as `ABCDEFG`.

## 2. Add the script

Put this in the `<head>` of every page, with your own Site ID:

```html
<script src="https://cdn.usefathom.com/script.js" data-site="ABCDEFG" defer></script>
```

`defer` loads it after the HTML, so it does not slow the page. Fathom advises against swapping it for `async`. For WordPress, Fathom's plugin adds the tag for you; there are guides for most site builders and frameworks.

## 3. Check it

Visit your site in a browser without blockers. The dashboard is real time: your visit should appear in the **Realtime** count at once. If not, view the page source and search for `script.js`. Zero results means the tag is missing; a wrong `data-site` value sends data nowhere you can see.

## Script options

All options are attributes on the same tag:

| Attribute | Default | Effect |
|---|---|---|
| `data-auto="false"` | On | Stop the automatic page view; send them yourself with `fathom.trackPageview()` |
| `data-spa="auto"`, `"history"` or `"hash"` | Off | Count route changes in single-page apps |
| `data-canonical="false"` | Canonical used | Record the current URL instead of the page's canonical URL |
| `data-honor-dnt="true"` | Ignored | Respect the browser's Do Not Track setting |

The canonical default surprises people: if every page has the homepage as its canonical, every page view is recorded as the homepage.

Manual page views can carry your own URL and referrer:

```js
fathom.trackPageview({ url: 'https://example.com/about', referrer: 'https://partner.example/link' });
```

## EU-only processing

By default, visitors from the EU, the UK and nearby countries are processed in the EU and everyone else in the US. To route every visitor through the EU, load the script from `https://cdn-eu.usefathom.com/script.js` instead.

## Content Security Policy

Allow Fathom's script domain (`cdn.usefathom.com`, or `cdn-eu.usefathom.com`) in `script-src`, and its collection endpoint in `connect-src`. Fathom's docs say to add the script to the allowed domains but do not list every host; check the browser console for blocked requests after deploying.

## Caching and optimization plugins

On WordPress, exclude the Fathom script from caching, minifying and JavaScript-combining plugins. Fathom names WP Rocket and SiteGround Optimizer as plugins that break the script until it is excluded, and calls this the most common fault.

Next: [track events](doc:fathom-analytics/setup/track-events).
