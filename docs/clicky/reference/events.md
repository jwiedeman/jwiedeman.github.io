---
title: Tracking options
summary: Every clicky_custom option, the JavaScript functions, and the utm_custom and CSS tag methods that change what Clicky's tracking code records.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/custom
  - https://clicky.com/help/custom/manual
order: 1
---

Set options on a `clicky_custom` object **before** the tracking code. Add them one at a time (`var clicky_custom = clicky_custom || {}; clicky_custom.timeout = 20;`) so a later script does not overwrite earlier ones.

## Options set in code

| Option | Effect |
|---|---|
| `visitor` | Custom data for the session, such as `{ username: 'jkim' }` |
| `visitor_consent` | `1` marks a consenting visitor: full IP and cookies despite privacy settings |
| `href`, `title` | Override the page view's address and title |
| `goal` | `{ id: '10', revenue: '49.95' }` or `{ name: 'Signup' }` |
| `split` | `{ name: 'Test', version: 'B' }` for split tests |
| `pageview_disable` | `1` stops the automatic page view; log with `clicky.pageview()` or `clicky.log()` |
| `ping_disable` | `1` stops time-on-page pings |
| `osa_disable` | `1` hides the on-site analytics widget |
| `heatmap_disable` | `1` stops heatmap logging |
| `history_disable` | `1` stops counting `history.pushState()` navigation as page views (it is counted by default; `replaceState` is not) |
| `track_iframe` | `1` tracks the frame itself rather than its same-domain parent page. Rarely needed |
| `site_id_replace` | `1` lets a newly declared site ID replace the old one. By default several site IDs on a page each get every beacon |
| `getHighEntropyValues` | `1` asks Chromium browsers for platform version and device model. HTTPS only |
| `heatmap_objects` | Selectors (`'#menu'`, `'.carousel'`) whose clicks other scripts stop from propagating, so heatmaps still see them |
| `cookie_domain` | Cookie scope, for example `.example.com` |

## Options also in site preferences

| Option | Default | Effect |
|---|---|---|
| `timeout` | 10 minutes | How long pings continue on one page; 5 to 240, or 0 to disable |
| `outbound_pattern` | None | Redirect paths, such as `'/go/'`, to count as outbound links |
| `html_media_track` | Off | Track HTML5 video and audio. Autoplaying media can cause large spikes |
| `outbound_disable` | Off | Stop automatic outbound and download tracking |
| `sticky_data_disable` | Off | No 30-day cookies for campaigns, referrers or custom data |
| `cookies_disable` | Off, or on with visitor privacy | No tracking cookies |

## Functions

| Function | Does |
|---|---|
| `clicky.pageview()` | Logs the current page, when automatic page views are off |
| `clicky.log(href, title, type)` | Logs a click, page view, download or outbound action |
| `clicky.goal(id, revenue)` | Marks a goal from a JavaScript event |

## Other methods

- **`utm_custom[key]=value`** in a link attaches custom data to the visitor who follows it.
- **CSS tags** on elements make the code log clicks it would otherwise skip; the class names are in Clicky's custom tracking page.
