---
title: AppMeasurement methods
summary: The functions on the s object, what each does and the Web SDK equivalent. s.t() sends a page view, s.tl() a link, and s.clearVars() resets most variables between calls.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/s-gi.md
    quotes:
      - "returns the existing instance for a report suite if one exists"
      - "Its only argument contains a comma-delimited string of report suite IDs"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/t-method.md
    quotes:
      - "It takes all Analytics variables defined on the page, compiles them into an image request"
      - "Use the `sendEvent` command to send data to Adobe"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/tl-method.md
    quotes:
      - "this method does not increment page views"
      - "Link type: mapped to `xdm.web.webInteraction.type`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/clearvars.md
    quotes:
      - "This method sets the following elements to `undefined`"
      - "all XDM data is cleared automatically"
      - "require multiple hits sent on the same page load"
      - "[!UICONTROL Action Type] to [!UICONTROL Clear Variables]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/sa-method.md
    quotes:
      - "lets you dynamically change a report suite at any time on the page"
      - "The Web SDK operates by sending data to a specific Datastream"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
    quotes:
      - "it automatically runs just before any type of image request is compiled and sent to Adobe"
      - "the Web SDK uses `onBeforeEventSend` with similar functionality"
      - "only the most recent code is used"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/registerpretrackcallback.md
    quotes:
      - "hook a JavaScript function after an image request URL is compiled but before it is sent"
      - "do **not** impact the image request sent shortly after this function call"
      - "cause an infinite loop of image requests"
      - "you can use `onBeforeEventSend` to register a function to execute just before data is sent"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/registerposttrackcallback.md
    quotes:
      - "immediately after a hit is successfully sent to Adobe"
      - "You can use a JavaScript Promise when sending an event"
      - "s.registerPostTrackCallback(function(){s.clearVars();});"
      - "cause an infinite loop of image requests"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/bufferrequests.md
    quotes:
      - "cache image requests on the current page instead of sending them to Adobe"
      - "is available on all versions of AppMeasurement v2.25.0 or later"
      - "The destination link must reside on the same domain and subdomain"
      - "The Web SDK currently does not offer the ability to buffer requests"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/forceonline.md
    quotes:
      - "force AppMeasurement to treat hits as if the device was online"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/forceoffline.md
    quotes:
      - "force AppMeasurement to treat hits as if the device was offline"
      - "The Web SDK does not support offline tracking"
      - "Using this function outside of offline tracking can cause data loss"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-cookieread.md
    quotes:
      - "If the cookies does not exist, an empty string is returned"
      - "[!UICONTROL Data Element Type] to **[!UICONTROL Cookie]**"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-cookiewrite.md
    quotes:
      - "expire at the end of the browser session by default"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-getqueryparam.md
    quotes:
      - "By default, the utility looks at the browser URL"
      - "[!UICONTROL Data Element Type] to **[!UICONTROL Query String Parameter]**"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/activitymap-link.md
    quotes:
      - "allows you to override the logic that Activity Map uses to set link values"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/activitymap-region.md
    quotes:
      - "allows you to override the logic that Activity Map uses to set region values"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/overrides.md
    quotes:
      - "Variables already defined in your existing Analytics object are not affected"
      - "let you change Analytics values for a single hit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pageurl.md
    quotes:
      - "AppMeasurement automatically collects the page URL in each hit"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/onbeforelinkclicksend.md
    quotes:
      - "This callback is deprecated. Use [`clickCollection.filterClickDetails`](clickcollection.md) instead"
order: 2
---

| Method | Does | Web SDK equivalent |
|---|---|---|
| `s_gi("rsid1,rsid2")` | Creates the tracking object for one or more report suites, or returns the existing one[^1] | The `alloy` instance |
| `s.t(overrides)` | Sends a page view with every variable currently set[^2] | `sendEvent` with page details |
| `s.tl(linkObject, type, name, overrides)` | Sends a link hit (`o`, `d`, `e`); no page view. See [link tracking](doc:adobe-analytics/setup/link-tracking) | `sendEvent` with `web.webInteraction`[^3] |
| `s.clearVars()` | Clears props, eVars, list variables, `events`, `products`, `channel`, `campaign`, `purchaseID`, `transactionID`, `zip` and the retired `hier` and `state` | Not needed; XDM data is cleared after each event[^4] |
| `s.sa("rsid")` | Changes the report suites for later calls | Report suites are set in the datastream[^5] |
| `s.doPlugins = function(s){…}` | Runs before every request when `usePlugins` is on. Set it once; a second assignment replaces the first | `onBeforeEventSend`[^6] |
| `s.registerPreTrackCallback(fn)` | Runs after the request URL is built, before it is sent. It gets the URL but cannot change the hit | None exactly; `onBeforeEventSend` is the nearest[^7] |
| `s.registerPostTrackCallback(fn)` | Runs after a request succeeds, not when it fails | The promise returned by `sendEvent`[^8] |
| `s.bufferRequests()` | Holds this page's requests and sends them from the next page on the same subdomain. For browsers that cancel requests on unload; needs version 2.25.0 or later | None[^9] |
| `s.forceOffline()`, `s.forceOnline()` | Override the detected network state.[^10] Use only with `trackOffline`, or you can lose data | None[^11] |
| `s.Util.cookieRead(name)` | Returns a cookie's value, or an empty string | A **Cookie** data element in Tags[^12] |
| `s.Util.cookieWrite(name, value, expires)` | Sets a cookie. Without `expires` (a date), it lasts for the browser session[^13] | Your own code |
| `s.Util.getQueryParam(name, url)` | Returns a query parameter from the page or a given URL | A **Query String Parameter** data element in Tags[^14] |
| `s.ActivityMap.link`, `s.ActivityMap.region` | Your function replaces Activity Map's own naming of links[^15] and regions[^16] | `clickCollection.filterClickDetails`, which replaces the deprecated `onBeforeLinkClickSend`[^19] |

Never call `s.t()` or `s.tl()` inside either track callback. Adobe warns that it creates an endless loop of requests.[^7][^8]

## Overrides

`s.t()` and `s.tl()` accept an object whose values apply to that hit only and leave `s` unchanged:[^17]

```js
s.tl(true, "o", "Video start", { eVar20: "Intro video", linkTrackVars: "eVar20" });
```

## clearVars does not clear everything

`pageName`, `pageURL`, `referrer`, `currencyCode` and `linkTrackVars` are not on Adobe's list of what `s.clearVars()` clears.[^4] In a single-page app, set `pageName` on every virtual page view, or the previous page's name is sent again. In Tags the same reset is the Analytics extension's **Clear Variables** action.[^4]

## Single-page apps

One page load sends many hits here, which is what `s.clearVars()` is for.[^4] On each route change, clear the variables so the last view's eVars and events do not repeat, set the new values including `pageName`, and call `s.t()`. To clear after every hit without thinking about it, Adobe suggests a callback:[^8]

```js
s.registerPostTrackCallback(function(){ s.clearVars(); });
```

AppMeasurement reads the page URL on each hit.[^18] If the hit fires before your router updates the address bar, set `s.pageURL` yourself.
