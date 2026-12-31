---
title: "Automatic events and properties"
summary: "The events Amplitude's Browser SDK 2 sends by itself, the autocapture option that controls each, and the properties added to every event."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "To make local settings final, turn off the fetch"
      - "The default set, plus element interactions, frustration interactions, network tracking, and web vitals. Performance tracking and experimental engaged time tracking stay off."
      - "Amplitude displays them as [Amplitude] Start Session and [Amplitude] End Session."
      - "The SDK sends session_start when a session begins and session_end for the previous session when the next one begins."
      - "frustrationInteractions: true turns on rage clicks and dead clicks. Error clicks and thrashed cursor are off until you turn them on individually."
      - "Remote configuration can turn on a feature even when you set autocapture: false."
      - "You edit remote configuration in Data > Settings > Autocapture."
      - "During the experimental period, engaged time tracking is off by default, and autocapture: true alone doesn't enable it."
      - "Requires Browser SDK 2.22.0 or later, and the default changed to on in 2.29.0."
      - "It doesn't overwrite a property the event already has."
      - "[Amplitude] Form Started on the first change to any field in the form."
      - "when a user clicks an <a> element whose URL path ends in one of these extensions"
      - "The SDK tracks <form> elements"
      - "A UUID for this page view, shared with element interaction events on the page"
      - "location.href without the query string"
      - "In a Chrome extension, the SDK turns off the default set."
  - url: https://amplitude.com/docs/data/autocapture-events-and-properties
    quotes:
      - "By default, Amplitude tracks network requests with a response code in the range 500-599 and excludes requests made to any amplitude.com domain."
      - "Web event types don't carry the [Amplitude] prefix, with the single exception of [Amplitude] Network Request."
      - "The text content (innerText) of the HTML element. Only applies to the Element Clicked event."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/track-events
    quotes:
      - "The SDK sends a revenue_amount event that Amplitude uses for revenue analysis."
      - "It doesn't appear as an event in charts, but it updates the user's properties."
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "Identify and Group Identify calls No"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "Amplitude reserves the following event names for internal use"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/verify-events
    quotes:
      - "The built-in context plugin adds device_id, user_id, session_id, time, event_id, insert_id, library, user_agent, platform, language, and ip."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
    quotes:
      - "Sends ip: \"$remote\", so Amplitude records the request IP."
      - "Not turned on by autocapture: true. Requires 2.41.0 or later."
  - url: https://amplitude.com/docs/data/troubleshooting/missing-data
    quotes:
      - "determines location user properties (such as [Amplitude] City, [Amplitude] DMA, [Amplitude] Region, and [Amplitude] Country) by GeoIP"
order: 1
---

Without extra code, Amplitude's Browser SDK 2 records page views, sessions, campaign attribution, form starts and submits, and file downloads. Clicks are off until you turn them on.[^1]

## Automatic events in Browser SDK 2

| Event | `autocapture` option | On by default |
|---|---|---|
| `[Amplitude] Page Viewed` | `pageViews` | Yes |
| `session_start`, `session_end`, shown as `[Amplitude] Start Session` and `[Amplitude] End Session` | `sessions` | Yes |
| `$identify` with campaign properties; optional `[Amplitude] Attribution` | `attribution` | Yes |
| `[Amplitude] Form Started`, `[Amplitude] Form Submitted` | `formInteractions` | Yes |
| `[Amplitude] File Downloaded` | `fileDownloads` | Yes |
| None. Adds page details to every event | `pageUrlEnrichment` | Yes |
| `[Amplitude] Element Clicked`, `[Amplitude] Element Changed` | `elementInteractions` | No |
| `[Amplitude] Rage Click`, `[Amplitude] Dead Click` | `frustrationInteractions` | No |
| `[Amplitude] Error Click`, `[Amplitude] Thrashed Cursor` | Inside `frustrationInteractions`, each by name | No |
| `[Amplitude] Network Request` | `networkTracking` | No |
| `[Amplitude] Web Vitals` | `webVitals` | No |
| `[Amplitude] Main Thread Block` | `performanceTracking` | No |
| None. Adds engaged time to page views (experimental) | `engagedTimeTracking` | No |

The table follows the SDK 2 guide.[^1] `autocapture: true` adds clicks, frustration clicks, network requests and Web Vitals to the defaults, but not performance or engaged time.[^1] An old copy of the SDK has fewer defaults: page details, for example, are on only from 2.29.0.[^1] In a Chrome extension the defaults are off too.[^1]

What the names do not tell you:

- `session_end` is sent when the next session begins,[^1] so the last session of a visitor who never returns has none.
- Form events need a real `<form>` element, and `Form Started` waits for the first changed field.[^1]
- `File Downloaded` means a click on a link whose path ends in a known extension.[^1] A download behind `/download?id=5` is not seen.
- `Network Request` records only responses from 500 to 599 unless you add rules.[^2]

Amplitude's own list of these events drops the `[Amplitude]` prefix from most of them.[^2] If a chart filter finds nothing, search the name without it.

## Remote settings win

Data → Settings → **Autocapture** can switch each of these on or off without a release, and it beats your code, even `autocapture: false`. To make the code final, set `remoteConfig: { fetchRemoteConfig: false }`.[^1]

## Page properties

With `pageUrlEnrichment` on, these go on every event, your own included, unless the event already has them:[^1]

| Property | Value |
|---|---|
| `[Amplitude] Page Domain` | Host name |
| `[Amplitude] Page Location` | Full address with the query string |
| `[Amplitude] Page Path` | Path only |
| `[Amplitude] Page Title` | Document title |
| `[Amplitude] Page URL` | Address without the query string |
| `[Amplitude] Previous Page Location`, `[Amplitude] Previous Page Type` | Where the visitor was before |

Page views also carry `[Amplitude] Page Counter`, the number of views so far in the session, and `[Amplitude] Page View ID`, which click events on that page share.[^1] Because `Page Location` holds the query string, an email address or token in a link ends up in Amplitude.

Click events include the element's visible text.[^2] See [consent and privacy](doc:amplitude/setup/consent#limit-what-is-sent) before you turn them on.

## Events from other calls

| Event | Sent by |
|---|---|
| `revenue_amount` | `amplitude.revenue()`[^3] |
| `$identify`, `$groupidentify` | Changes to user or group properties. They do not count toward event volume,[^4] and `$identify` does not show in charts[^3] |

Do not use `[Amplitude] Start Session`, `[Amplitude] End Session`, `[Amplitude] Merged User` or `[Amplitude] Revenue` (also with `(Verified)` or `(Unverified)`) for your own events. They are reserved.[^5]

## Fields on every event

The SDK adds `device_id`, `user_id`, `session_id`, `time`, `event_id`, `insert_id`, `library`, `user_agent`, `platform`, `language` and `ip`.[^6] `ip` is the text `$remote`, which tells Amplitude to use the address the request came from.[^7] City, region and country are looked up from that address.[^8]
