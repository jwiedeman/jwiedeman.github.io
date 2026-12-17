---
title: Automatic events and properties
summary: The events Amplitude's Browser SDK sends by itself, the Autocapture option that controls each, and the properties added to every event.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
  - https://amplitude.com/docs/data/autocapture-events-and-properties
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/identity-and-sessions
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/track-events
  - https://amplitude.com/docs/admin/billing-use/mtu-guide
  - https://amplitude.com/docs/apis/analytics/http-v2
order: 1
---

Amplitude has no list of recommended business events. You name your own. These are the ones the SDK or Amplitude creates.

## Browser SDK 2 Autocapture

| Event | `autocapture` option | Default |
|---|---|---|
| `[Amplitude] Page Viewed` | `pageViews` | On |
| `[Amplitude] Start Session`, `[Amplitude] End Session` (sent as `session_start`, `session_end`) | `sessions` | On |
| `$identify` with campaign user properties; optional `[Amplitude] Attribution` | `attribution` | On |
| `[Amplitude] Form Started`, `[Amplitude] Form Submitted` | `formInteractions` | On |
| `[Amplitude] File Downloaded` | `fileDownloads` | On |
| `[Amplitude] Element Clicked`, `[Amplitude] Element Changed` | `elementInteractions` | Off |
| `[Amplitude] Rage Click`, `[Amplitude] Dead Click`, `[Amplitude] Error Click`, `[Amplitude] Thrashed Cursor` | `frustrationInteractions` | Off |
| `[Amplitude] Network Request` | `networkTracking` | Off |
| `[Amplitude] Web Vitals` | `webVitals` | Off |
| `[Amplitude] Main Thread Block` | `performanceTracking` | Off |

`autocapture: true` turns on everything except performance tracking. Remote configuration in Amplitude can override the code.

## Page view properties

| Property | Value |
|---|---|
| `[Amplitude] Page Domain` | Host name |
| `[Amplitude] Page Location` | Full address with query string |
| `[Amplitude] Page Path` | Path only |
| `[Amplitude] Page Title` | Document title |
| `[Amplitude] Page URL` | Address without query string |
| `[Amplitude] Page Counter` | Page views so far in the session |
| `[Amplitude] Page View ID` | Shared with click events on that page |

Click events carry the element's ID, class, tag and visible text.

## Other events Amplitude creates

| Event | Sent when |
|---|---|
| `revenue_amount` | `amplitude.revenue()` |
| `$identify`, `$groupidentify` | User or group properties change; not billed |
| `[Experiment] Exposure`, `[Experiment] Assignment` | A user sees or is assigned a variant; not counted as MTUs |

## Fields on every event

| Field | Holds |
|---|---|
| `device_id`, `user_id`, `session_id` | Identity and session |
| `insert_id` | Deduplication key |
| `platform`, `language` | From the browser; either can be switched off in `trackingOptions` |
| `os_name`, `os_version`, `device_model`, `country`, `region`, `city` | Device and location fields, filled from the browser and the IP address |
| `ip` | `$remote` by default, meaning the request's address; off with `trackingOptions.ipAddress: false` |
| Campaign properties | UTM tags, referrer and click IDs; see [track events](doc:amplitude/setup/track-events#campaigns-and-click-ids) |

Amplitude's field list, including mobile SDKs, is in the [Browser SDK 2 reference](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference).
