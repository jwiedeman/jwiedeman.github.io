---
title: Link tracking
summary: Track clicks that are not page loads with s.tl() or a Web SDK link payload. Downloads and exit links can be automatic; custom links are always manual, and only listed variables travel with them.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/tl-method.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackdownloadlinks.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkdownloadfiletypes.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackexternallinks.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkinternalfilters.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkexternalfilters.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkleavequerystring.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/usebeacon.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
order: 7
---

A link-tracking hit records an interaction without counting a page view. It fills one of three dimensions, **Custom Link**, **Download Link** or **Exit Link**, and can carry eVars and events like any hit. Use it for button clicks, form submissions, video plays and anything else that does not load a page.

## AppMeasurement: s.tl()

```js
s.tl(linkObject, linkType, linkName, overrides);
```

| Argument | Values |
|---|---|
| Link object | `this` waits up to 500 ms so the request can leave before navigation; `true` does not wait. With `useBeacon`, which AppMeasurement turns on for exit links, `true` is fine |
| Link type | `"o"` custom, `"d"` download, `"e"` exit |
| Link name | The value reports show. If omitted, the URL is used |
| Overrides | Optional object of variables for this call only |

```js
function trackClick(name) {
  s.linkTrackVars   = "eVar10,events";
  s.linkTrackEvents = "event20";
  s.eVar10 = name;
  s.events = "event20";
  s.tl(true, "o", name);
}
```

Not run against a real report suite. The two `linkTrack` lines are the part people miss. When either is set, only variables named in `linkTrackVars` are sent, and only events named in both `linkTrackVars` (as `events`) and `linkTrackEvents`. Leave both empty and every variable currently set on `s` goes with the click, including the page's props and eVars, which then count again on the click. Adobe's Code Manager file ships with `linkTrackVars = "None"`.

Set variables back to empty after a click if the page stays open, or use `s.clearVars()`; values on `s` otherwise ride along on the next call.

## Automatic downloads and exits

AppMeasurement sends download and exit links on its own when these are set:

| Variable | Does |
|---|---|
| `trackDownloadLinks = true` | Clicks on files whose extension is in `linkDownloadFileTypes` (for example `"pdf,zip,docx"`) become download links |
| `trackExternalLinks = true` | Clicks leaving the site become exit links |
| `linkInternalFilters` | Your own domains, comma-separated. Anything not matching is an exit. Usually all you need |
| `linkExternalFilters` | Optional allow list: only matching links count as exits |
| `linkLeaveQueryString` | Keep query strings in link URLs. Off by default, which can make different downloads look identical |

A link matching both rules counts as a download. If you also call `s.tl()` by hand on the same links, each click is counted twice. Check first with `s.lt(url)`, which returns the automatic link type, if any.

## Web SDK

There is no separate method. Send a link payload:

```js
alloy("sendEvent", {
  xdm: {
    web: { webInteraction: { type: "other", name: "Header: Pricing", URL: "https://www.example.com/pricing" } }
  }
});
```

`type` is `other`, `download` or `exit`. Adobe documents this shape; it was not run here. Any page details in the same payload are cleared, so do not try to send a page view and a link at once. Automatic click collection is configured with `clickCollectionEnabled` and `downloadLinkQualifier` in `configure`, or the **Enable click data collection** box in the tag extension.

The Web SDK sends every field you put on the event; there is no `linkTrackVars`. Use `onBeforeEventSend` if you need to strip fields from link events.

## Activity Map

Activity Map, Adobe's in-page overlay of click data, reads link names from `s.tl()` too. It works best when `s.tl()` is called directly in the element's click handler; called indirectly, the overlay only appears after someone clicks the element. The Activity Map dimensions in Workspace are unaffected either way.
