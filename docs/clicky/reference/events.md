---
title: Tracking options
summary: "Every clicky_custom option, the JavaScript functions, and the utm_custom and CSS class methods that change what Clicky's tracking code records."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/custom
    quotes:
      - "we do recommend the \"one at a time\" method"
      - "If the same key is set in both places, the Javscript one will take precedence."
      - "Disables logging the default pageview upon load."
      - "screen resolution, browser language, and external referrer won't get logged"
      - "Set this if you are using multiple site_id's on a single website, but you only want track one site_id at a time."
      - "The properties we'll attempt to access are platformVersion (needed to detect Windows 11), and model"
      - "this API is only available in HTTPS context"
      - "we'll track the parent URL, page title, and referrer automatically"
      - "Items can be specified as \"tags\", \".classes\", or \"#ids\"."
      - "Minimum value is 5 (minutes), maximum value is 240 (4 hours). Set to 0 to disable pinging"
      - "this can lead to a very large and unexpected traffic spike if you have any videos that automatically play"
      - "Any link that ends with a period followed by one of these extensions will be tracked as a download"
      - "http, https, mailto, ftp, telnet, tel"
      - "When this property is enabled, you can still use CSS tagging to manually log specific links."
      - "You just need to add the class \"clicky_ignore\" to the links you want ignored."
      - "Otherwise, use clicky_log_download or clicky_log_outbound if you want it to be marked like that."
      - "utm_custom can be declared at any time"
      - "don't pass it any parameters"
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "clicky.log( href, title, type )"
      - "clicky.goal( id, revenue )"
  - url: https://clicky.com/blog/cookie-free-privacy-friendly-tracking-web-analytics
    quotes:
      - "which are under the new \"advanced\" area of site preferences"
  - url: https://clicky.com/help/faq/features/time-on-site
    quotes:
      - "a paid account is required for this to work"
order: 1
---

Set options on a `clicky_custom` object **before** the tracking code. Add them one at a time (`var clicky_custom = clicky_custom || {}; clicky_custom.timeout = 20;`), as Clicky recommends, so that a later script does not wipe out earlier ones.[^1]

## Options set only in code

All from Clicky's custom tracking page:[^1]

| Option | Effect |
|---|---|
| `visitor` | [Custom data](doc:clicky/setup/identify-users) for the session, such as `{ username: 'jkim' }` |
| `visitor_consent` | `1` marks a [consenting visitor](doc:clicky/setup/consent#consent-per-visitor): full IP and cookies despite the privacy setting |
| `href`, `title` | Override the address and title of the page view. Other action types are not affected |
| `goal` | `{ id: '10', revenue: '49.95' }`, or `{ name: 'Signup' }` for a dynamic goal |
| `split` | `{ name: 'Test', version: 'B' }` for split tests |
| `pageview_disable` | `1` stops the automatic page view. If you then never call `clicky.pageview()`, screen size, language and referrer are lost |
| `ping_disable` | `1` stops the pings that measure time on page |
| `osa_disable` | `1` hides the on-site analytics widget on this page |
| `heatmap_disable` | `1` stops heatmap logging on this page |
| `history_disable` | `1` stops counting `history.pushState()` navigation as page views |
| `track_iframe` | `1` tracks the frame itself, not its parent page. Matters only when the code sits in a frame on the same domain. Rarely wanted |
| `site_id_replace` | `1` lets a newly declared site ID replace the old one. Without it, every site ID on the page gets every event |
| `getHighEntropyValues` | `1` asks Chromium browsers for the platform version and phone model, which is how Windows 11 is told from Windows 10. HTTPS only |
| `heatmap_objects` | A selector or an array of them (`'#menu'`, `'.carousel'`) for elements whose clicks your scripts stop from propagating |
| `cookie_domain` | Cookie scope, such as `.example.com`. See [Subdomains](doc:clicky/setup/cross-domain) |

## Options also in site preferences

These are under **Advanced** in site preferences.[^3] A value set in code wins over the preference, so you can make exceptions for single pages.[^1]

| Option | Default | Effect |
|---|---|---|
| `timeout` | 10 minutes | How long pings continue on one page: 5 to 240 minutes, or 0 for none. Pings work only on paid accounts[^4] |
| `outbound_pattern` | None | Redirect paths to count as outbound links: `'/go/'`, or an array |
| `html_media_track` | Off | Tracks HTML5 video and audio. Autoplaying media can cause a large traffic spike |
| `outbound_disable` | Off | Stops automatic outbound and download tracking. CSS classes still work |
| `sticky_data_disable` | Off | No 30-day cookies for campaigns, referrers or custom data |
| `cookies_disable` | On with visitor privacy | No tracking cookies |

## Functions

| Function | Does |
|---|---|
| `clicky.pageview()` | Logs the current page when automatic page views are off. Takes no arguments[^1] |
| `clicky.log(href, title, type)` | Logs a click, page view, download or outbound action[^2] |
| `clicky.goal(id, revenue)` | Marks a goal from a JavaScript event[^2] |

[Track events and goals](doc:clicky/setup/track-events) explains the last two.

## CSS classes

Paid plans track a link as a download when its address ends in a known file extension, and as outbound when it leads off the site with `http`, `https`, `mailto`, `ftp`, `telnet` or `tel`. A class on the link overrides that:[^1]

| Class | Effect |
|---|---|
| `clicky_log_download` | Log as a download |
| `clicky_log_outbound` | Log as an outbound link |
| `clicky_log` | Log as a click |
| `clicky_ignore` | Do not log as a download or outbound link |

## In links

`utm_custom[key]=value` in a link attaches custom data to the visitor who follows it. Unlike the other `utm_` tags it works on any page of the visit, not only the landing page.[^1]
