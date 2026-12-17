---
title: Plugins and doPlugins
summary: Adobe's plugins are small JavaScript helpers for common jobs such as previous page name, scroll depth and deduplicating campaign codes. Load them after the tracking object, call them in doPlugins, or in onBeforeEventSend with the Web SDK.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/impl-plugins.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpreviousvalue.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpercentpageviewed.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getvalonce.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/gettimeparting.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getqueryparam.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-getqueryparam.md
order: 8
---

Adobe publishes about 25 plugins: short functions that compute values AppMeasurement does not provide. They are not part of the library. You add the code yourself, and each one may set its own cookie (such as `gpv_Page` or `s_ev2`).

## Install

The order matters:

1. Create the tracking object (`s_gi()`, or let the Analytics extension do it).
2. Add the plugin code: through the **Common Analytics Plugins** tag extension, in the Analytics extension's custom code, or pasted into `AppMeasurement.js` after the object is created.
3. Call the plugin, usually inside `s.doPlugins`.

```js
s.usePlugins = true;
s.doPlugins = function(s) {
  s.prop7  = getPreviousValue(s.pageName, "gpv_Page");
  s.campaign = getValOnce(s.campaign, "s_campaign", 30);
};
```

Not run here; the calls are from Adobe's plugin pages. `doPlugins` runs immediately before every request, page views and link calls alike, including automatic download and exit links. That is why it is the place for values that depend on other variables, and also why code in it must cope with being called on clicks. Do not set configuration variables there.

## Web SDK

The Web SDK has no `doPlugins`. The equivalent is the `onBeforeEventSend` callback in `configure`, which can read and change each event before it is sent. Adobe's **Common Web SDK Plugins** tag extension provides most of the same plugins. Some are not yet supported in a hand-coded Web SDK implementation; each plugin's page says so.

## Plugins worth knowing

| Plugin | Does | Usually feeds |
|---|---|---|
| `getPreviousValue` | Returns a value from the previous hit, such as the previous page name | A prop or eVar, paired with the next one |
| `getPercentPageViewed` | Scroll depth reached on the previous page | eVar or prop, with previous page name |
| `getValOnce` | Blanks a value if it was already sent within a set time, to stop refreshes re-crediting a campaign | `s.campaign`, eVars |
| `getQueryParam` | Reads query parameters, including from hashes and several names at once | `s.campaign` |
| `getTimeParting` | Hour, day and weekday in a chosen time zone | eVar. Workspace now has built-in time parting dimensions |
| `getNewRepeat` | New or repeat visitor | eVar |
| `getVisitNum`, `getTimeSinceLastVisit`, `getVisitDuration` | Visit counts and gaps | eVars |
| `apl`, `inList`, `removeFromList` | Add to, test or edit comma lists, such as `s.events` | Inside other code |
| `addProductEvar`, `addProductEvent` | Append merchandising eVars or events to every product in `s.products` | `s.products` |
| `cleanStr` | Strips whitespace and markup from a string | Any variable |

For a single, simple query parameter you do not need `getQueryParam`: AppMeasurement has `s.Util.getQueryParam("cid")` built in, and both tag extensions can read URL parameters directly.

## Retired plugins

`getPageLoadTime` is retired because it used the deprecated `PerformanceTiming` browser interface. Older implementations also contain plugins Adobe no longer lists, often copied from blogs. Each one adds code and cookies; remove those whose output no report uses.
