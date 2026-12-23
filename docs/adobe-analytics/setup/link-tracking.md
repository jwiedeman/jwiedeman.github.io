---
title: Link tracking
summary: Track clicks that do not load a page with s.tl() or a Web SDK link payload, sending only the variables you list in linkTrackVars and linkTrackEvents.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/tl-method.md
    quotes:
      - 'this method does not increment page views'
      - 'Wait up to 500ms to give AppMeasurement time to send an image request.'
      - 'AppMeasurement automatically enables the [`useBeacon`]'
      - 'If this argument is not set, the [linkURL]'
      - 'Lets you change variable values for a single call.'
      - 'Custom links can only be manually tracked.'
      - 'If you also manually call `s.tl()` for these link clicks, you can send duplicate data to Adobe.'
      - 'only sends a manual link tracking call if the link object is an empty string'
      - 'When the `tl()` method is not called directly from the HTML element''s on-click event, Activity Map can only display an overlay once that element has been clicked.'
      - 'However, Activity Map dimensions in Workspace are tracked the same.'
      - 'The Web SDK does not differentiate between page view calls and link tracking calls'
      - 'Link type: mapped to `xdm.web.webInteraction.type`.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
    quotes:
      - '*all* variables are included in link tracking image requests'
      - '*no* variables are included in link tracking image requests'
      - 'However, Adobe provided AppMeasurement code in the Code Manager where this variable is set to `"None"`.'
      - 'The Web SDK does not exclude certain fields for link tracking calls.'
      - 'If you set variables using the custom code editor, you must include the variable(s) in `linkTrackVars` using custom code as well.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
    quotes:
      - 'The following three criteria must be met to include metrics in link tracking hits'
      - 'If this variable is not defined, all events are included in link tracking image requests.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/clearvars.md
    quotes:
      - 'to clear variable values so they don''t persist to subsequent hits'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackdownloadlinks.md
    quotes:
      - 'a download link tracking call automatically fires'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkdownloadfiletypes.md
    quotes:
      - 'If this variable is not defined, automatic download link tracking does not work'
      - 'If a clicked link matches both exit link and download link criteria, the download link type takes priority.'
      - 'Right-clicking and selecting ''Save Target As...'''
      - 'Downloads that trigger after a redirect'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackexternallinks.md
    quotes:
      - 'an exit link tracking call automatically fires'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkinternalfilters.md
    quotes:
      - 'If a link click does not match any `linkInternalFilters` values, it is considered an exit link.'
      - 'Separate multiple filters using a comma without spaces.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkexternalfilters.md
    quotes:
      - 'automatic exit link tracking behaves like an allow list'
      - 'Many organizations find that using `linkInternalFilters` is sufficient for their exit link tracking needs'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkleavequerystring.md
    quotes:
      - 'AppMeasurement strips query strings from link tracking URLs by default.'
      - 'the important portion of the URL can be in the query string'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
    quotes:
      - 'Also sets `xdm.web.webPageDetails.name` and `xdm.web.webPageDetails.URL` to `null` if present'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/clickcollectionenabled.md
    quotes:
      - 'Internal links, download links, and exit links are all automatically tracked by default when this boolean is enabled.'
      - 'if they don''t have an `onClick` attribute'
      - 'If the link target domain differs from the current `window.location.hostname`'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/downloadlinkqualifier.md
    quotes:
      - 'If the clicked URL matches this regex, `xdm.web.webInteraction.type` is set to `"download"`.'
      - 'Links are also immediately classified as download links if they include a `download` HTML attribute.'
order: 7
---

A link-tracking hit records an interaction without counting a page view. It fills one of three dimensions, **Custom Link**, **Download Link** or **Exit Link**, and can carry eVars and events like any hit.[^1] Use it for button clicks, form submissions, video plays and anything else that does not load a page.

## AppMeasurement: s.tl()

```js
s.tl(linkObject, linkType, linkName, overrides);
```

Adobe documents four arguments:[^1]

| Argument | Values |
|---|---|
| Link object | `this` waits up to 500 ms so the request can leave before navigation; `true` does not wait. AppMeasurement turns on `useBeacon` for exit links, so modern browsers no longer need the wait |
| Link type | `"o"` custom, `"d"` download, `"e"` exit |
| Link name | The value reports show. If omitted, the link URL is used |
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

Not run against a real report suite. The two `linkTrack` lines are the part people miss:

- `linkTrackVars` lists the variables a link hit may carry. Empty means every variable set on `s` goes along, including the page's props and eVars, which then count again on the click. `"None"` means no variables at all, and that is how Adobe's Code Manager file ships.[^2]
- `linkTrackEvents` lists the events. When it is set, an event is sent only if it is in `s.events`, `events` is in `linkTrackVars`, and the event itself is in `linkTrackEvents`.[^3]

The Analytics extension fills both lists for what you set in its interface, but not for variables set in custom code.[^2][^3]

On pages that send several hits, call `s.clearVars()` between them; otherwise values on `s` ride along on the next one.[^4]

## Automatic downloads and exits

AppMeasurement sends download and exit links on its own when these are set:

| Variable | Does |
|---|---|
| `trackDownloadLinks = true` | Clicks on files whose extension is in `linkDownloadFileTypes` (for example `"pdf,zip,docx"`) become download links.[^5] Without that list it does nothing[^6] |
| `trackExternalLinks = true` | Clicks leaving the site become exit links[^7] |
| `linkInternalFilters` | Your own domains, comma-separated without spaces. Anything not matching is an exit[^8] |
| `linkExternalFilters` | Optional allow list: only matching links count as exits. Most sites do not need it[^9] |
| `linkLeaveQueryString` | Keeps query strings in link URLs. Off by default, which hides the file name in links like `download.asp?filename=a.pdf`[^10] |

A link matching both rules counts as a download. Right-click saves and downloads that start after a redirect are not caught.[^6]

If you also call `s.tl()` by hand on the same links, each click can be counted twice. Check first with `s.lt(url)`, which returns an empty string when no automatic hit will be sent.[^1]

## Web SDK

There is no separate method. Send a link payload:[^1]

```js
alloy("sendEvent", {
  xdm: {
    web: { webInteraction: { type: "other", name: "Header: Pricing", URL: "https://www.example.com/pricing" } }
  }
});
```

`type` is `other`, `download` or `exit`.[^1] Adobe documents this shape; it was not run here. Any page name or URL in the same payload is cleared,[^11] so do not try to send a page view and a link at once.

Automatic click collection is **on** by default (`clickCollectionEnabled`), and unlike AppMeasurement it records internal links as well as downloads and exits. It covers `<a>` and `<area>` elements that have no `onclick` attribute. A link to any other hostname, including your own subdomains, is an exit.[^12] A link counts as a download if its URL matches the `downloadLinkQualifier` pattern or it has a `download` attribute.[^13]

The Web SDK sends every field you put on the event; there is no `linkTrackVars`. Use `onBeforeEventSend` if you need to strip fields from link events.[^2]

## Activity Map

Activity Map, Adobe's in-page overlay of click data, reads link names from `s.tl()` too. It works best when `s.tl()` is called directly in the element's click handler; called indirectly, the overlay only appears after someone clicks the element. The Activity Map dimensions in Workspace are unaffected either way.[^1]
