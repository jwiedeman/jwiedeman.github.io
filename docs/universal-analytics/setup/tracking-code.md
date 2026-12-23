---
title: Tracking code, all generations
summary: The five snippets Google Analytics used before GA4, how to tell them apart, and how the same call was written in each. For reading old code, not for installing.
status: proven
checked: 2026-12-23
sources:
  - url: https://analytics.googleblog.com/2007/12/announcing-new-graphing-tools-gajs.html
    quotes:
      - "December 13, 2007"
      - "We are also rolling out the new ga.js page tag which we recommend you use for all new accounts"
      - "the old tracking code (which uses urchin.js) and the new tracking code (which uses ga.js) will not work if placed on the same page together"
  - url: https://analytics.googleblog.com/2009/12/google-analytics-launches-asynchronous.html
    quotes:
      - "December 1, 2009"
      - "Google Analytics now provides a new Asynchronous Tracking Code snippet"
  - url: https://analytics.googleblog.com/2012/10/universal-analytics.html
    quotes:
      - "October 29, 2012"
      - "we're now starting to offer \"Universal Analytics.\""
  - url: https://analytics.googleblog.com/2013/03/expanding-universal-analytics-into.html
    quotes:
      - "March 22, 2013"
      - "get the new analytics.js code snippet"
  - url: https://www.cardinalpath.com/blog/google-analytics-new-global-site-tag-offers-unified-google-product-tracking
    quotes:
      - "August 24, 2017"
      - "Google is releasing a new implementation method, called the Global Site Tag (gtag.js)"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "Google Analytics Urchin Module"
      - "function urchinTracker(page)"
      - "var _uacct=\"\";"
  - url: https://github.com/google/closure-compiler/blob/master/contrib/externs/google_analytics_api.js
    quotes:
      - "_gat._getTracker = function(account) {};"
      - "_trackPageview = function(opt_pageUrl) {};"
  - url: https://github.com/googleanalytics/legacy-samples/blob/master/analytics-api-samples/src/tracking/javascript/v5/user-timing/user-timing.html
    quotes:
      - "var _gaq = _gaq || [];"
      - "_gaq.push(['_setAccount', 'UA-XXXXX-X']);"
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "\"_trackSocial\""
      - "\"_trackTiming\""
      - "\"_setCustomVar\""
  - url: https://github.com/googleanalytics/autotrack/blob/master/README.md
    quotes:
      - "ga('create', 'UA-XXXXX-Y', 'auto');"
      - "ga('create', 'UA-XXXXX-Z', 'auto', 'tracker2');"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "window.GoogleAnalyticsObject"
      - "C(\"displayfeatures\",fd)"
  - url: https://support.google.com/tagmanager/answer/9207621
    quotes:
      - "enables Google Analytics to automatically determine the best cookie domain to use"
      - "to centrally configure and share common Google Analytics settings across multiple tags"
  - url: https://support.google.com/tagmanager/answer/6107124
    quotes:
      - "Click Tag Configuration and choose Universal Analytics."
      - "Select the desired Track Type."
  - url: https://support.google.com/analytics/answer/11091026
    quotes:
      - "if your UA property has not specified a 'send_to' command, your site will send events to both your UA and GA4 properties"
  - url: https://support.google.com/analytics/answer/11091422
    quotes:
      - "The default tracking snippet (either gtag.js or analytics.js) automatically sends a pageview hit."
  - url: https://www.googletagmanager.com/gtag/js?id=UA-12345-1
    quotes:
      - "\"timing_complete\""
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "You will not have access to any current or historical Universal Analytics data"
  - url: https://stats.g.doubleclick.net/dc.js
    quotes:
      - "https://stats.g.doubleclick.net/j/__utm.gif"
order: 1
---
None of this code records anything in Universal Analytics now.[^17] To take it off a site, follow [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code).

Where this page says "in our test", we loaded Google's live `ga.js` and `analytics.js` into a simulated page on 23 December 2026 and read the requests they tried to send. For `analytics.js` we set a test address, because the current file sends only the first hit to Google by default.

| If you see | It is | Introduced |
|---|---|---|
| `urchin.js`, `_uacct`, `urchinTracker()` | First generation | Before December 2007. See the [timeline](doc:universal-analytics/history/timeline#growth) |
| `ga.js`, `_gat._getTracker`, `pageTracker` | Classic, synchronous | December 2007[^1] |
| `ga.js`, `_gaq.push` | Classic, asynchronous | December 2009[^2] |
| `dc.js` with `_gaq` | Classic, served from Google's advertising domain[^18] | Date not confirmed |
| `analytics.js`, `ga('create', ...)` | Universal Analytics | October 2012 (limited),[^3] March 2013 (everyone)[^4] |
| `gtag/js?id=UA-...`, `gtag('config', 'UA-...')` | Universal Analytics through the shared Google tag | August 2017[^5] |

## urchin.js

```html
<script src="http://www.google-analytics.com/urchin.js" type="text/javascript"></script>
<script type="text/javascript">
  _uacct = "UA-XXXXX-X";
  urchinTracker();
</script>
```

This was [Urchin's own script](doc:urchin/history/what-survives#urchinjs) with a new name. Everything was a global variable or function, so it could clash with other scripts.[^6] `urchinTracker('/some/path')` recorded a page view for an address that did not exist.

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

This version called `_gat` directly.[^7] The page waited for the file to load, and people who left before it ran were not counted. Google warned that `urchin.js` and `ga.js` would not work on the same page.[^1]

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

`_gaq` began as an ordinary array.[^8] Commands waited in it until the file arrived and ran them. `analytics.js` and gtag.js use the same idea. Method names were case-sensitive and a wrong one failed silently: in our test `_trackpageview` sent nothing and gave no error.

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

- `create` made a **tracker** for a property. `'auto'` let Google choose the cookie's domain.[^12] In our test on `www.example.com` it chose `example.com`, so subdomains share the cookie without extra code.
- Several trackers could run on one page. All but one needed a name:[^10] `ga('create', 'UA-XXXXX-Z', 'auto', 'client')`, then `ga('client.send', 'pageview')`. In our test a command without a name went only to the default tracker.
- `ga('set', ...)` applied to every later hit. Values passed to `send` applied to that hit only. Our test showed both.
- `ga('require', ...)` turned on a plugin. `linker` and `displayfeatures` are inside `analytics.js`;[^11] `ec` and `ecommerce` are separate files, and later commands waited for them. In our test, when the plugin file never arrived, no later command ran.
- The global name could be changed, so a site may call it something other than `ga`. `window.GoogleAnalyticsObject` holds the name.[^11]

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

The same file serves Google Ads and GA4. Only the ID tells you which product a `config` line belongs to: `UA-` is Universal Analytics, `G-` is GA4, `AW-` is Google Ads. An event without `send_to` went to the UA and GA4 properties configured on the page.[^14]

## Google Tag Manager

Universal Analytics had one tag type, **Universal Analytics**, with a track type such as Page View or Event.[^13] Shared options lived in a variable called **Google Analytics Settings**.[^12] No code appears in the page source, so you have to look inside the container.

## The same call in each

The names in the `ga.js` column are in Google's published list of its functions[^7] and in the script itself.[^9]

| Task | ga.js | analytics.js | gtag.js |
|---|---|---|---|
| Page view | `_gaq.push(['_trackPageview'])` | `ga('send', 'pageview')` | Sent by `config`[^15] |
| Virtual page view | `_gaq.push(['_trackPageview', '/step-2'])` | `ga('send', 'pageview', '/step-2')` | `gtag('config', 'UA-XXXXX-Y', {page_path: '/step-2'})` |
| [Event](doc:universal-analytics/setup/track-events) | `_gaq.push(['_trackEvent', 'Video', 'play', 'Intro'])` | `ga('send', 'event', 'Video', 'play', 'Intro')` | `gtag('event', 'play', {event_category: 'Video', event_label: 'Intro'})` |
| [Custom data](doc:universal-analytics/setup/custom-dimensions) | `_setCustomVar` | `dimension1`, `metric1` | `custom_map` |
| Social click | `_trackSocial` | `ga('send', 'social', ...)` | An event |
| Timing | `_trackTiming` | `ga('send', 'timing', ...)` | `gtag('event', 'timing_complete', ...)`[^16] |
