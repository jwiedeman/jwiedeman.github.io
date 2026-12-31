---
title: Debugging
summary: Debug Adobe Analytics with the free Adobe Experience Platform Debugger for Chrome or the network panel. Find the /b/ss/ or /ee/ request, read its parameters, then check processing.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
    quotes:
      - "Capture network requests](https://experienceleague.adobe.com/en/docs/experience-platform/collection/debugging/inspect-requests#web) and filter for `/b/ss/`"
      - "identify and decode these requests for you"
      - "eVar1 appears as `v1` and prop1 appears as `c1`"
      - "The path segment after `/b/ss/` lists the report suite IDs that receive the hit"
      - "When a request is too long, AppMeasurement sends it with HTTP `POST`"
      - "include the `pe` parameter and do not increment page views"
      - "With the default response type, a request can return success even when the hit is dropped"
      - "A `302` response on a new visitor's first request is expected"
      - "Developer tools can label these requests as canceled even when the browser sent them"
      - "confirm that the tag embed code is inside the page's `<head>` element"
      - "open the library's URL directly to confirm that the file loads"
      - "Debugger does not recognize requests sent from within an iframe"
      - "so you do not see a `/b/ss/` request"
      - "then expand `mappedQueryParams` and the report suite ID beneath it"
      - "appear as context data with the `c.a.x.` prefix"
      - "These events use the vendor `com.adobe.analytics.hitdebugger`"
      - "The Analytics Events view in Assurance"
      - "Complete data typically appears in reports about two hours after collection. Some data, such as timestamped hits, can take longer"
      - "Processing rules, VISTA rules, bot rules, and other processing steps can change or exclude values after collection"
  - url: https://developer.adobe.com/analytics-collection-apis/methods/data-insertion/variable-reference
    quotes:
      - "The shorthand query parameter gn is also valid"
      - "The type of link. Defaults to a custom link when a link name is present"
      - "lnk_o: Custom link"
      - "AQE=1 marks the end, confirming that the request was not truncated"
  - url: https://developer.adobe.com/analytics-collection-apis/methods/data-insertion/troubleshooting
    quotes:
      - "With the default /1/ response type, a GET request returns 200 OK and a GIF even when the hit is dropped"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/debugging/logging.md
    quotes:
      - "Add `alloy_debug=true` to the page URL, then load the page"
      - "alloy(\"setDebug\", { enabled: true });"
      - "_satellite.setDebug(true)"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/debugging/inspect-requests.md
    quotes:
      - "if your implementation changes [`edgeBasePath`]"
      - "The datastream ID that the request used"
      - "Used when Web SDK sends an event with `sendBeacon`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
    quotes:
      - "no `xdm.web.webInteraction.type` and no `xdm.web.webPageDetails.name` and no `xdm.web.webPageDetails.URL` | drops the payload and ignores the data"
      - "`xdm.eventType = web.webpagedetails.pageViews` | considers payload a **page view**"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/debugger/edge-trace.md
    quotes:
      - "In the left navigation, select **[!UICONTROL Logs]**, then select the **[!UICONTROL Edge]** tab"
      - "You are signed in to Debugger with an Adobe account in the organization that owns the datastream"
      - "select the outgoing link icon at the top of the **[!UICONTROL Edge]** tab while Edge Trace is connected"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/hash-collisions.md
    quotes:
      - "If you view a report over time and see an unexpected spike, it is possible that multiple unique values for that variable use the same hash"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/troubleshooting.md
    quotes:
      - "Curly quotes cannot be used in JavaScript"
      - "`s.eVar1 = 'Value'` is valid, while `eVar1 = 'Value'` is not"
      - "`s.eVar1 = 'Value'` is valid, while `s.evar1 = 'Value'` is not"
      - "If you define a variable more than once in your implementation, only the latest value is used"
      - "Make sure that variable values do not contain whitespace before or after the desired value"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/debugger/home.md
    quotes:
      - 'The Adobe Experience Platform Debugger extension for [Chrome]'
      - 'examines your web pages and helps you find problems'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/debugger/solutions/overview.md
    quotes:
      - 'When you are signed in, the Debugger loads report suite details and the configured names of your eVars, props, and list variables'
      - 'provides a list of **Solutions** in the left navigation'
      - 'This toggle requires a valid sign-in session and consent to personal data collection'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/debugger/release-notes.md
    quotes:
      - '## Version 1.8.0 - October 29, 2026'
      - 'did not load after the retirement of Analytics API 1.4. The Debugger now uses Analytics API 2.0'
      - 'Intended to replace the Experience Cloud Debugger'
      - '## Version 1.0.0 May 5, 2021'
  - url: https://blog.adobe.com/en/publish/2010/11/17/meet-the-new-digitalpulse-debugger
    quotes:
      - 'the latest version of this nifty little utility: the DigitalPulse Debugger'
      - 'one of the first basic tools I got to know was the JavaScript Debugger'
      - 'You should see a small pop-up window'
      - 'https://www.adobetag.com/d1/digitalpulsedebugger/live/DPD.js'
order: 1
---

To debug Adobe Analytics, open the browser's network panel and filter for `/b/ss/` (AppMeasurement)[^1] or `/ee/` (Web SDK),[^5] or install the **Adobe Experience Platform Debugger** extension, which decodes the requests for you.[^1] For Web SDK traffic use its **Edge Trace**, and for apps use **Assurance**.

## Use the Adobe Analytics debugger

The current tool is the [Adobe Experience Platform Debugger](https://chromewebstore.google.com/detail/adobe-experience-platform/bfnnokhpnncpkdmbokanobigaccjkpob), a Chrome extension.[^10]

1. Install it, open your site, and click its icon.
2. Choose **Analytics** in the left menu and reload the page. Each request appears with its variables decoded.[^11]
3. Sign in to see your own names for eVars and props beside their numbers.[^11]
4. Turn on **Show post processed hits** to see values after Adobe's processing. It needs a valid sign-in and your consent to personal data collection.[^11]

**Report suite names do not load?** Update to version 1.8.0, released October 29, 2026. Older versions relied on Analytics API 1.4, which Adobe has retired.[^12]

You may find older names for this tool in guides:

| Name | What it was |
|---|---|
| JavaScript Debugger | The older Omniture bookmarklet[^13] |
| DigitalPulse Debugger | Its 2010 replacement, also a bookmarklet, which opened a pop-up with the decoded request[^13] |
| Experience Cloud Debugger | The tool that the Platform Debugger was made to replace, in May 2021[^12] |

Delete the old bookmarklets. They load a script from an old Adobe address[^13] and were written years before the Web SDK existed.

## AppMeasurement and the Analytics extension

1. In the network panel, filter for `/b/ss/`. The part of the path after it lists the report suites that receive the hit.[^1] Make sure a development page is not sending to production.
2. Read the parameters. They use short names: `v1` is eVar1, `c1` is prop1,[^1] `pageName` or `gn` is the page name, and `pe` and `pev2` are the link type and name.[^2] The [full list](doc:adobe-analytics/reference/variables) is in the reference. Long requests are sent as `POST`, with the variables in the body.[^1]
3. Look for `pe`. A request that has it is a link hit and does not count as a page view.[^1]
4. Do not trust the response. A GET request returns `200` and an image even when Adobe drops the hit.[^3] A `302` on a new visitor's first request is normal. Exit links, and any hit sent with `useBeacon`, may show as canceled although the browser sent them.[^1]

If there is no `/b/ss/` request, check the console for JavaScript errors, check that the embed code is in the `<head>` and the library is published to the environment you are testing, open the AppMeasurement file's URL directly, and turn off ad blockers. The Debugger does not see requests from inside iframes; use developer tools there.[^1] To see whether a tag rule ran at all, type `_satellite.setDebug(true)` in the console.[^4]

## Web SDK

1. There is no `/b/ss/` request.[^1] Filter for `/ee/`, unless your site changes `edgeBasePath`. The `configId` parameter is the datastream; check that it is the one you expect. The path ends in `interact`, or `collect` when the event was sent with `sendBeacon`.[^5]
2. Check that the payload counts as a page view or a link. With no page name, no page URL and no `web.webInteraction.type`, Analytics drops it. An `eventType` of `web.webpagedetails.pageViews` also makes a page view.[^6]
3. Open the Debugger, choose **Logs → Edge**, and repeat the action. You must be signed in with the organization that owns the datastream.[^7] In the row that starts **Analytics Automatic Mapping**, expand `mappedQueryParams`: these are the short names from above. XDM fields that map to no variable appear as context data starting `c.a.x.`.[^1]
4. Open the same trace in Assurance with the link icon at the top of the **Edge** tab,[^7] and search for `hitdebugger`. Those events show values after Analytics processing.[^1]

For console logging, run `alloy("setDebug", { enabled: true })` or add `alloy_debug=true` to the page URL.[^4]

## Mobile apps

Connect the device to an Assurance session and open the Analytics Events view. With the Edge Network or Edge Bridge extension, also turn on **Analytics Edge View**.[^1]

## The request is right, the report is not

- **Wait.** Reports are complete [[fact:adobe-analytics#latency]] after collection, later for timestamped hits.[^1]
- **Check processing.** Processing rules, VISTA rules and bot rules can change or remove a hit after it arrives.[^1] The [processing order](doc:adobe-analytics/setup/processing-rules#where-they-run) shows where.
- **Check the report suite** in the project panel.
- **Check allocation and expiration.** A value you sent may lose credit to an earlier one, or expire before the event. See [props and eVars](doc:adobe-analytics/setup/props-and-evars).
- **Suspect a hash collision** if one value spikes for no reason. In a dimension with many unique values, two values can share an internal ID.[^8]

## Code mistakes Adobe documents

- Curly quotes, usually from pasting code out of a document or email.
- A missing `s.` prefix: `eVar1 = "x"` sets nothing.
- Wrong capitals: `s.eVar1` works, `s.evar1` does not.
- The same variable set twice. Only the last value is sent.
- White space around a value, which creates two rows that look identical in reports.[^9]
