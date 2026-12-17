---
title: Install
summary: Put Chartbeat's snippet, with your numeric uid and your site ID as domain, in the head of every page after the canonical link; it loads chartbeat.js asynchronously and starts pinging.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/our-javascript
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/qa-web-integration
  - https://help.chartbeat.com/hc/en-us/articles/360017557814-How-to-Integrate-Chartbeat-on-your-website
order: 1
---

## Before you start

You need two values from Chartbeat:

- **`uid`**: your organization's account ID, three to six digits. One per organization, used on all its sites. Ask your account team or support@chartbeat.com.
- **`domain`**: the site ID as it appears in your Chartbeat account, usually the root domain without `www.`. Each site in your account has its own.

Data appears only if `domain` matches a site in your account exactly.

## Add the snippet

Place it in the global header, before `</head>` and after the `<link rel="canonical">` element:

```html
<script type='text/javascript'>
(function() {
  /** CONFIGURATION START **/
  var _sf_async_config = window._sf_async_config = (window._sf_async_config || {});
  _sf_async_config.uid = 00000; // your account ID
  _sf_async_config.domain = 'example.com'; // your site ID
  _sf_async_config.useCanonical = true;
  _sf_async_config.useCanonicalDomain = true;
  _sf_async_config.flickerControl = false;
  _sf_async_config.sections = ''; // page section(s)
  _sf_async_config.authors = ''; // page author(s)
  /** CONFIGURATION END **/
  function loadChartbeat() {
    var e = document.createElement('script');
    var n = document.getElementsByTagName('script')[0];
    e.type = 'text/javascript';
    e.async = true;
    e.src = '//static.chartbeat.com/js/chartbeat.js';
    n.parentNode.insertBefore(e, n);
  }
  loadChartbeat();
})();
</script>
```

Chartbeat's published snippet with placeholder values; not run. Fill `sections` and `authors` from your CMS or data layer, comma-separated. Without them the section and author filters are empty. Every setting is described in [configuration variables](doc:chartbeat/reference/config-variables).

Loading early matters: Chartbeat moved its recommended placement from the end of `<body>` to the head so that short visits that end before the page finishes loading are still counted.

## Tag managers

Chartbeat has no tag manager template. Use a custom HTML tag with the same code and fire it as early as possible. Loading it later in `<body>` is acceptable unless you use headline testing, which needs part of the code in the page head itself; see the two-snippet setup in Chartbeat's [alternative integrations](https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web) guide.

## Single-page apps and infinite scroll

Call `pSUPERFLY.virtualPage()` on each in-app page change. See [single-page apps](doc:chartbeat/setup/single-page-apps).

## Test it

1. Point a staging site at a separate site ID, such as `staging.example.com`, added to your account, so tests do not pollute production numbers.
2. Load a page and watch the network panel for `chartbeat.js` from `static.chartbeat.com` and pings to `ping.chartbeat.net` every 15 seconds.
3. Open the Real-Time dashboard for the site; your visit should show up in the live counts.
4. After a full day, admins can check **Settings → Implementation Review** for platform and traffic audits.

Other platforms: Google AMP, iOS, Android and React Native have their own integrations in Chartbeat's developer docs.
