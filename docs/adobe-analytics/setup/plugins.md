---
title: Plugins and doPlugins
summary: Adobe's JavaScript plugins compute values such as previous page name and scroll depth. They run from doPlugins with AppMeasurement, and with the Web SDK only through a Tags extension.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/impl-plugins.md
    quotes:
      - 'Plug-ins are snippets of code that perform several advanced functions'
      - 'more functionality that is not available with a basic implementation'
      - 'Instantiate the Analytics tracking object'
      - 'Include plug-in code second.'
      - 'Call the plug-in third.'
      - 'Use the ''Common Analytics Plugins'' extension'
      - 'you can paste plug-in code into `AppMeasurement.js` anywhere after you instantiate the tracking object'
      - 'It is no longer supported because its code relies on the'
      - 'There is no direct replacement'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
    quotes:
      - 'it automatically runs just before any type of image request is compiled and sent to Adobe'
      - 'including automatic download links and exit links'
      - 'If you set the `doPlugins` variable more than once, only the most recent code is used.'
      - 'Instead of `doPlugins`, the Web SDK uses `onBeforeEventSend` with similar functionality.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/onbeforeeventsend.md
    quotes:
      - 'including the ability to add, edit, or remove elements'
      - 'processing for the event halts and **data is not sent to Adobe.**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpreviousvalue.md
    quotes:
      - 'allows you to set a variable to a value set on a previous hit'
      - 's.prop7 = getPreviousValue(s.pageName,"gpv_Page");'
      - 'If this argument is not set, it defaults to `"s_gpv"`.'
      - 'Locate and install the **[!UICONTROL Common Web SDK Plugins]** extension.'
      - 'This plug-in is not yet supported for use within a manual implementation of the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpercentpageviewed.md
    quotes:
      - 'measures a visitor''s scroll activity to see how much of a page they view before moving on to another page'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getvalonce.md
    quotes:
      - 'prevents a variable from being set equal to the same value more than once'
      - 's.campaign = getValOnce(s.campaign,"s_campaign",30);'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getqueryparam.md
    quotes:
      - 'including hashes and URLs containing multiple query string parameters'
      - 'If you only have simple query string parameter needs, Adobe recommends using the URL parameter features'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/gettimeparting.md
    quotes:
      - 'allows you to capture the details of the time when any measurable activity takes place on your site'
      - 'Analysis Workspace provides similar, out-of-the-box dimensions'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getnewrepeat.md
    quotes:
      - 'is a new visitor or a repeat visitor within a desired number of days'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getvisitnum.md
    quotes:
      - 'Analysis Workspace offers a ''Visit Number'' dimension that provides similar functionality.'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/gettimesincelastvisit.md
    quotes:
      - 'how long a visitor has taken to return to your site after their last visit'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getvisitduration.md
    quotes:
      - 'tracks the amount of time in minutes that the visitor has been on the site up to that point'
      - 'not yet supported for use within a manual implementation of the Web SDK'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/apl.md
    quotes:
      - 'allows you to safely add new values to list-delimited variables'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/inlist.md
    quotes:
      - 'allows you to check if a value already exists within either a delimited string or a JavaScript array object'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/addproductevar.md
    quotes:
      - 'allows you to easily add an Adobe Analytics merchandising eVar that uses product syntax to the products variable'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/addproductevent.md
    quotes:
      - 'plug-in adds a numeric or currency event to the'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/cleanstr.md
    quotes:
      - 'removes or replaces all unnecessary characters from a string, including HTML tag characters'
      - 'This plug-in is not yet supported for use within the Web SDK.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/util-getqueryparam.md
    quotes:
      - 's.eVar1 = s.Util.getQueryParam("cid");'
      - 'and the [!UICONTROL Data Element Type] to **[!UICONTROL Query String Parameter]**'
      - 'This plug-in contains more advanced features, but is also more complex and not included in AppMeasurement by default.'
order: 8
---

Adobe publishes plugins: short functions that compute values AppMeasurement does not provide.[^1] They are not part of the library, so you add the code yourself. Some store values in their own cookies, such as `s_gpv` for the previous value.[^4]

## Install

The order matters:[^1]

1. Create the tracking object (`s_gi()`, or let the Analytics extension do it).
2. Add the plugin code: through the **Common Analytics Plugins** tag extension, in the Analytics extension's custom code, or pasted into `AppMeasurement.js` after the object is created.
3. Call the plugin, usually inside `s.doPlugins`.

```js
s.usePlugins = true;
s.doPlugins = function(s) {
  s.prop7 = getPreviousValue(s.pageName, "gpv_Page");
  s.campaign = getValOnce(s.campaign, "s_campaign", 30);
};
```

Not run here; the two calls are from Adobe's plugin pages.[^4][^6] `doPlugins` runs just before every request, page views and link calls alike, including automatic download and exit links. That makes it the place for values that depend on other variables, and it means the code must cope with being called on clicks. Set it once: a second `s.doPlugins` replaces the first.[^2]

## Web SDK

The Web SDK has no `doPlugins`. The equivalent is the `onBeforeEventSend` callback in `configure`,[^2] which can read, change or cancel each event before it is sent. An uncaught error in it stops the event from being sent at all.[^3]

Adobe's **Common Web SDK Plugins** tag extension provides many of the same plugins.[^4] The table shows which. None of the plugins below is supported in a hand-coded Web SDK implementation.

## Plugins worth knowing

| Plugin | Does | Web SDK |
|---|---|---|
| `getPreviousValue` | Returns a value from the previous hit, such as the previous page name | Tags only[^4] |
| `getPercentPageViewed` | Measures how far a visitor scrolled before moving to the next page | No[^5] |
| `getValOnce` | Stops the same value being sent twice in a row, for example on a refresh | Tags only[^6] |
| `getQueryParam` | Reads query parameters, including from hashes and several at once | Tags only[^7] |
| `getTimeParting` | Hour and weekday in a time zone you choose. Workspace has similar dimensions built in | Tags only[^8] |
| `getNewRepeat` | New or repeat visitor, within a number of days you choose | Tags only[^9] |
| `getVisitNum` | Visit number. Workspace has a **Visit Number** dimension | Tags only[^10] |
| `getTimeSinceLastVisit` | Time since the visitor's last visit | Tags only[^11] |
| `getVisitDuration` | Minutes on the site so far | Tags only[^12] |
| `apl` | Adds a value to a list such as `s.events` without duplicates | No[^13] |
| `inList` | Checks whether a list contains a value | No[^14] |
| `addProductEvar`, `addProductEvent` | Add a merchandising eVar or an event to `s.products` | No[^15][^16] |
| `cleanStr` | Strips HTML characters and extra whitespace from a string | No[^17] |

For a simple query parameter you do not need `getQueryParam`. AppMeasurement has `s.Util.getQueryParam("cid")` built in, and in Tags a **Query String Parameter** data element works with both extensions.[^18]

## Retired plugins

`getPageLoadTime` is retired because it relied on `PerformanceTiming`, a deprecated browser interface. Adobe offers no direct replacement.[^1] Older implementations often contain other plugins copied from blogs. Remove those whose output no report uses.
