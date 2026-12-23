---
title: Hotjar
summary: Hotjar records sessions, builds heatmaps and runs on-site surveys from one script; it no longer takes new customers and existing accounts are being moved onto Contentsquare.
status: proven
checked: 2026-12-22
sources:
  - url: https://contentsquare.com/hotjar/
    quotes:
      - "Hotjar is now Contentsquare."
      - "Everything you know from Hotjar — heatmaps, recordings, and surveys"
      - "It's no longer possible to create a new account on Hotjar."
      - "Sessions captured 35 / day"
  - url: https://contentsquare.com/press/contentsquare-acquires-hotjar/
    quotes:
      - "Wednesday, September 1, 2021 — Contentsquare, the global leader in digital experience analytics, today announces it is joining forces with Hotjar"
  - url: https://contentsquare.com/hotjar/your-new-ai-powered-platform/
    quotes:
      - "You have 30 days to explore Contentsquare alongside Hotjar."
      - "Contentsquare will become your main platform unless your Account Owner opts out by the deadline"
      - "Your Hotjar account stops collecting new data and becomes read-only for 12 months."
  - url: https://www.responsly.com/blog/hotjar-surveys-alternative/
    quotes:
      - "since August 26, 2026 existing accounts have been getting 30-day notices"
      - "its own documentation says it is “not compatible with mobile apps”"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - '_hjSettings.wsHost="ws.hotjar.com"'
      - 'hj.debug.emit("mutation",a)'
      - "Setting up mouse move listeners."
      - "Setting up mouse click listeners."
      - "Setting up scroll listeners."
      - 'pageInfo:{url:e,urlMD5'
      - 'r&&B(e)?(n||hj.metrics.count("tracked-features",{tag:{feature:"data-hj-allow"}'
      - "f=/([+(]{0,2}\\d[-_ ()/]{0,4}){9,}/"
      - 'o=["password","email","hidden"]'
      - 'hj.settings.session_capture_console_consent&&(hj.isPreview'
      - 'window.addEventListener("unhandledrejection",D.onUnhandledRejection)'
      - "Visitor has opted out of tracking."
      - "Cookies are not enabled"
      - "Included in session/CC sample? "
      - "t.event=function(e){l(e),h([[e[0]]])}"
      - "(0,L.deferToCSQTag)((function(){(0,s.runWidgets)(e)}))"
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/src/utils.ts
    quotes:
      - "'https://static.hotjar.com/c/hotjar-','.js?sv='"
  - url: https://static.hotjar.com/c/hotjar-14.js?sv=6
    quotes:
      - "For security reasons, Hotjar only works over HTTPS."
      - "Hotjar not launching due to suspicious userAgent:"
  - url: https://documentation.consenter.eu/tools-configuration/hotjar
    quotes:
      - "following the merger of Hotjar Ltd. into Contentsquare on 1 July 2025"
      - "session capture is required for heatmap generation"
      - "Disabled (country-level location data collected)"
  - url: https://www.marketingupgrade.pro/glossary/hotjar
    quotes:
      - "Above the plan's daily session limit Hotjar samples evenly across the day"
---

Hotjar shows what visitors did on your pages: where they clicked and scrolled (heatmaps), what a single visit looked like (recordings), and what they said when asked (surveys).[^1] One script per site does all three.

## Status: being folded into Contentsquare

Contentsquare announced the purchase on 1 September 2021[^2] and merged Hotjar Ltd. into itself on 1 July 2025.[^8] New Hotjar accounts can no longer be created.[^1] Third-party guides date the first notices to [[fact:hotjar#move_start]].[^4] Each account gets 30 days with both products, then switches to Contentsquare unless the Account Owner opts out. Hotjar then stops collecting and stays read-only for [[fact:hotjar#read_only_period]] before it is deleted.[^3] [Moving to Contentsquare](doc:hotjar/admin/move-to-contentsquare) covers what carries over.

So this book is for people who still run Hotjar, who opted out of the move, or who are working out what an existing Hotjar setup does before it changes.

## How it works

1. A short loader fetches your site's settings from `static.hotjar.com`, using a numeric site ID.[^6]
2. The main script watches page changes, mouse movement, clicks and scrolling, and sends them over a WebSocket to `ws.hotjar.com`.[^5]
3. Recordings are therefore not video. They are the page's structure plus a log of what changed. Heatmaps need the same session capture to be on.[^8]
4. Surveys run separately from capture, so they can appear to visitors who are not being recorded.[^5]

## What it captures and what it does not

This table is read from Hotjar's own script, as served on 22 December 2026.[^5]

| Captured | Not captured |
|---|---|
| Page changes, clicks, mouse movement, scrolling, full page URLs | What is typed in a field, unless you [allow the field](doc:hotjar/setup/masking#reveal-an-input-field) |
| Names of events sent with `hj('event', ...)` | Password, email and hidden fields, and numbers of [[fact:hotjar#digit_mask]] |
| Attributes sent with `hj('identify', ...)` | Visitors with Do Not Track on, or with cookies or browser storage off |
| Uncaught JavaScript errors, if the setting is on | Sessions left out by sampling |

The visitor's country is stored too, unless you suppress it.[^8] The loader refuses to start on plain HTTP pages and for browsers that identify as bots.[^7]

## Sampling decides how much you see

Hotjar's free plan captures 35 sessions a day.[^1] Above a plan's daily limit, Hotjar samples evenly across the day, according to a third-party review that read Hotjar's documentation.[^9] Expect far fewer sessions than in your analytics tool. The rules are in [Limits](doc:hotjar/reference/limits).

## When to use something else

- **You need exact counts.** Hotjar samples; it is not an analytics counter.
- **You need replays of mobile apps.** Hotjar does not support them.[^4]
- **You cannot send page content to a third party.** Masking reduces what leaves the browser, but you have to configure it.
- **You are starting fresh.** Hotjar is closed to you. Contentsquare, [Microsoft Clarity](doc:microsoft-clarity) and others cover the same ground.

If you still run it, check [the tracking code](doc:hotjar/setup/install) and [masking](doc:hotjar/setup/masking) first.
