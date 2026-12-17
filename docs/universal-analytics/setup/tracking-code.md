---
title: Tracking code, all generations
summary: The five snippets Google Analytics used before GA4, how to tell them apart, and how the same call was written in each. For reading old code, not for installing.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20051202015436/http://www.google-analytics.com/urchin.js
  - https://analytics.googleblog.com/2007/12/announcing-new-graphing-tools-gajs.html
  - https://analytics.googleblog.com/2009/12/google-analytics-launches-asynchronous.html
  - https://web.archive.org/web/20100227103508/http://www.google.com/support/analytics/bin/answer.py?answer=55488
  - https://web.archive.org/web/20220626224015/https://developers.google.com/analytics/devguides/collection/gajs
  - https://web.archive.org/web/20170228220230/https://developers.google.com/analytics/devguides/collection/upgrade/reference/gajs-analyticsjs
  - https://web.archive.org/web/20230101141726/https://developers.google.com/analytics/devguides/collection/analyticsjs
  - https://web.archive.org/web/20221214173729/https://developers.google.com/analytics/devguides/collection/analyticsjs/creating-trackers
  - https://web.archive.org/web/20181216222701/https://developers.google.com/analytics/devguides/collection/gtagjs/
  - https://web.archive.org/web/20230117123640/https://developers.google.com/analytics/devguides/migration/ua/analyticsjs-to-gtagjs
  - https://support.google.com/tagmanager/answer/6107124
order: 1
---

None of this code records anything in Universal Analytics now. To take it off a site, follow [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code).

| If you see | It is | Introduced |
|---|---|---|
| `urchin.js`, `_uacct`, `urchinTracker()` | First generation | November 2005 |
| `ga.js`, `_gat._getTracker`, `pageTracker` | Classic, synchronous | December 2007 |
| `ga.js`, `_gaq.push` | Classic, asynchronous | December 2009 |
| `dc.js` with `_gaq` | Classic with advertising features | Date not confirmed |
| `analytics.js`, `ga('create', ...)` | Universal Analytics | October 2012 (limited), March 2013 (everyone) |
| `gtag/js?id=UA-...`, `gtag('config', 'UA-...')` | Universal Analytics through the shared Google tag | 2017 |

## urchin.js

```html
<script src="http://www.google-analytics.com/urchin.js" type="text/javascript"></script>
<script type="text/javascript">
  _uacct = "UA-XXXXX-X";
  urchinTracker();
</script>
```

This was [Urchin's own script](doc:urchin/history/what-survives#urchinjs) with a new name. Everything was a global variable or function, so it could clash with other scripts. `urchinTracker('/some/path')` recorded a page view for an address that did not exist, which is how people counted clicks before events.

## ga.js, synchronous

```html
<script type="text/javascript">
  var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
  document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>
<script type="text/javascript">
  var pageTracker = _gat._getTracker("UA-XXXXX-X");
  pageTracker._trackPageview();
</script>
```

The page waited for the file to load, so Google said to place it just before `</body>`. People who left before it ran were not counted. Google warned against running `urchin.js` and `ga.js` on the same page.

## ga.js, asynchronous

```html
<script type="text/javascript">
  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-XXXXX-X']);
  _gaq.push(['_trackPageview']);
  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();
</script>
```

`_gaq` began as an ordinary array. Commands waited in it until the file arrived and ran them. Every later Google tag copied this idea. Method names were case-sensitive and a wrong one failed silently.

## analytics.js

```html
<script>
(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
(i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
})(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

ga('create', 'UA-XXXXX-Y', 'auto');
ga('send', 'pageview');
</script>
```

- `create` made a **tracker** for a property. `'auto'` set the cookie on the widest domain allowed, so subdomains worked without extra code.
- Several trackers could run on one page. All but one needed a name: `ga('create', 'UA-XXXXX-Z', 'auto', 'client')`, then `ga('client.send', 'pageview')`. A command without a name went only to the default tracker.
- `ga('set', ...)` applied to every later hit. Values passed to `send` applied to that hit only.
- `ga('require', ...)` loaded a plugin such as `ec`, `linker` or `displayfeatures`. If a plugin failed to load, every command after it stopped.
- The global name could be changed, so a site may call it something other than `ga`. `window.GoogleAnalyticsObject` holds the name.

## gtag.js with a UA ID

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-XXXXX-Y"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'UA-XXXXX-Y');
</script>
```

The same file serves Google Ads and GA4. Only the ID tells you which product a `config` line belongs to: `UA-` is Universal Analytics, `G-` is GA4, `AW-` is Google Ads. An event without `send_to` went to the UA and GA4 properties configured on the page.

## Google Tag Manager

Universal Analytics had one tag type, **Google Analytics: Universal Analytics**, with a track type such as Page View, Event or Transaction. Shared options lived in a variable called **Google Analytics Settings**. No code appears in the page source, so you have to look inside the container.

## The same call in each

| Task | ga.js | analytics.js | gtag.js |
|---|---|---|---|
| Page view | `_gaq.push(['_trackPageview'])` | `ga('send', 'pageview')` | Sent by `config` |
| Virtual page view | `_gaq.push(['_trackPageview', '/step-2'])` | `ga('send', 'pageview', '/step-2')` | `gtag('config', 'UA-XXXXX-Y', {page_path: '/step-2'})` |
| [Event](doc:universal-analytics/setup/track-events) | `_gaq.push(['_trackEvent', 'Video', 'play', 'Intro'])` | `ga('send', 'event', 'Video', 'play', 'Intro')` | `gtag('event', 'play', {event_category: 'Video', event_label: 'Intro'})` |
| [Custom data](doc:universal-analytics/setup/custom-dimensions) | `_setCustomVar` | `dimension1`, `metric1` | `custom_map` |
| Social click | `_trackSocial` | `ga('send', 'social', ...)` | An event |
| Timing | `_trackTiming` | `ga('send', 'timing', ...)` | `gtag('event', 'timing_complete', ...)` |
