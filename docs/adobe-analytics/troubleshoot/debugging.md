---
title: Debugging
summary: Find the request (/b/ss/ for AppMeasurement, the Edge Network interact call for the Web SDK), read its parameters, then use Edge Trace or Assurance to see what Analytics did with it.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/troubleshooting.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://developer.adobe.com/analytics-collection-apis/methods/data-insertion/variable-reference
order: 1
---

The tools: the browser's network panel, the **Adobe Experience Platform Debugger** browser extension (decodes Adobe requests and can switch a site's tag library), **Edge Trace** in that Debugger for Web SDK traffic, and **Assurance** for apps and for seeing processed values.

## AppMeasurement and the Analytics extension

1. In the network panel, filter for `/b/ss/`. One request is one hit.
2. Read the path: the part after `/b/ss/` is the report suite list. Make sure a development page is not sending to production.
3. Read the parameters. Variables use short names: `v1` is eVar1, `c1` prop1, `pageName` or `gn` the page name, `events`, `products`, `pe` and `pev2` the link type and name. A request with `pe` is a link hit and does not count a page view. Long requests are sent as `POST`, with the variables in the body.
4. Check the response. A `2xx` only means the server received it; a dropped hit can still return success. A `302` on a new visitor's first hit is normal. Requests sent by `sendBeacon` (exit links, or everything when `useBeacon` is on) may show as canceled in developer tools even though they were sent.

No `/b/ss/` request at all? Look for JavaScript errors, check that the tag embed code is in the `<head>` and its library is published to the environment you are on, open the AppMeasurement file URL directly, and disable ad blockers. The Debugger does not see requests from inside iframes; use developer tools there.

## Web SDK

1. There is no `/b/ss/` call. Find the Edge Network request (path contains `/ee/` and `interact` or `collect`) and check that its `configId` is the datastream with the Analytics service and the report suites you expect.
2. Check the payload is a page view or a link: it needs `web.webPageDetails.name` or `URL`, or a `web.webInteraction.type` with a name or URL. Anything else is silently dropped by Analytics.
3. Start **Edge Trace** in the Debugger and repeat the action. Find the **Analytics Automatic Mapping** row and expand `mappedQueryParams`: these are the same parameter names as above. Unmapped XDM fields show as context data with a `c.a.x.` prefix.
4. In the Assurance session Edge Trace opens, search for `hitdebugger` events. They show values after Analytics processing, such as the ECID (`mcvisId`) and the final `pageName`.

Turn on Web SDK logging with `alloy("setDebug", { enabled: true })`, or by adding `alloy_debug=true` to the page URL.

## Mobile apps

Connect a device to an **Assurance** session and open the **Adobe Analytics Events** view. With the Edge Network extension, also turn on **Analytics Edge View**.

## The request is right, the report is not

- **Wait.** Reports are complete about two hours after collection, longer for timestamped hits.
- **Check processing.** Processing rules, VISTA rules, bot rules and IP exclusions can change or remove a hit after it arrives. The [processing order](doc:adobe-analytics/setup/processing-rules#where-they-run) shows where.
- **Check the report suite** in the project panel.
- **Check allocation and expiration.** A value you sent may be credited to an earlier one, or expire before the event. See [props and eVars](doc:adobe-analytics/setup/props-and-evars).
- **Strange one-off values** in a dimension can be hash collisions, which Adobe documents for very high-cardinality variables.

## Code mistakes Adobe sees most

Mismatched or curly quotes, a missing `s.` prefix (`eVar1 = "x"` sets nothing), wrong capitalization (`s.eVar1` works, `s.evar1` does not; `event1` and `Event1` differ), the same variable set twice with different values, and stray white space in values.
