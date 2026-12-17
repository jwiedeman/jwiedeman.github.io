---
title: AppMeasurement methods
summary: The functions on the s object, what each does and the Web SDK equivalent. s.t() sends a page view, s.tl() a link, and s.clearVars() resets most variables between calls.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/s-gi.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/t-method.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/tl-method.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/clearvars.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/sa-method.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/registerpretrackcallback.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/registerposttrackcallback.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/bufferrequests.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/forceoffline.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/forceonline.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-cookieread.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-cookiewrite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-getqueryparam.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/activitymap-link.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/overrides.md
order: 2
---

| Method | Does | Web SDK equivalent |
|---|---|---|
| `s_gi("rsid1,rsid2")` | Creates the tracking object for one or more report suites, or returns the existing one | `alloy("configure", …)` |
| `s.t(overrides)` | Sends a page view with every variable currently set | `sendEvent` with page details |
| `s.tl(linkObject, type, name, overrides)` | Sends a link hit (`o`, `d`, `e`); no page view. See [link tracking](doc:adobe-analytics/setup/link-tracking) | `sendEvent` with `web.webInteraction` |
| `s.clearVars()` | Clears props, eVars, list variables, `events`, `products`, `channel`, `campaign`, `purchaseID`, `transactionID`, `zip` and retired `hier`/`state` | Not needed; each event starts empty |
| `s.sa("rsid")` | Changes the report suites for later calls | Datastream report suite override |
| `s.doPlugins = function(s){…}` | Runs before every request when `usePlugins` is true | `onBeforeEventSend` |
| `s.registerPreTrackCallback(fn)` | Runs after the request URL is built, before it is sent; gets the URL | `onBeforeEventSend` |
| `s.registerPostTrackCallback(fn)` | Runs after a request succeeds | The promise returned by `sendEvent` |
| `s.bufferRequests()` | Holds requests on this page and sends them on the next, for browsers without `sendBeacon` | None |
| `s.forceOffline()`, `s.forceOnline()` | Overrides detected network state when `trackOffline` is on | None |
| `s.Util.cookieRead(name)`, `s.Util.cookieWrite(name, value, expires)` | Read and write cookies on the current domain | Your own code |
| `s.Util.getQueryParam(name, url)` | Returns a query parameter from the page or a given URL | Tag data elements |
| `s.ActivityMap.link`, `s.ActivityMap.region` | Override how Activity Map names links and regions | `clickCollection` options |

## Overrides

`s.t()` and `s.tl()` accept an object whose values apply to that call only, leaving `s` unchanged:

```js
s.tl(true, "o", "Video start", { eVar20: "Intro video", linkTrackVars: "eVar20" });
```

## clearVars does not clear everything

`pageName`, `pageURL`, `referrer`, `currencyCode`, `linkTrackVars` and other configuration variables survive `s.clearVars()`. In a single-page app, set `pageName` explicitly on every virtual page view, or the previous page's name is sent again. The Analytics extension offers the same reset as a **Clear Variables** action in rules.

## Single-page apps

AppMeasurement sends nothing by itself when the route changes. On each route change, call `s.clearVars()` so the last view's eVars and events do not repeat, set the new values including `pageName`, and call `s.t()`. If the hit fires before your router updates the address bar, set `s.pageURL` yourself.
