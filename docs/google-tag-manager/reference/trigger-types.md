---
title: "Trigger types"
summary: "Every web trigger, the event behind it, its options and its blind spots."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://support.google.com/tagmanager/answer/7679319
  - https://support.google.com/tagmanager/answer/7679320
  - https://support.google.com/tagmanager/answer/7679217
  - https://support.google.com/tagmanager/answer/7679219
  - https://support.google.com/tagmanager/answer/7679218
  - https://support.google.com/tagmanager/answer/7679410
  - https://support.google.com/tagmanager/answer/7679325
  - https://support.google.com/tagmanager/answer/7679322
  - https://support.google.com/tagmanager/answer/7679323
  - https://support.google.com/tagmanager/answer/7679411
  - https://support.google.com/tagmanager/answer/9164222
  - https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
order: 2
---

How to choose one is in [triggers](doc:google-tag-manager/use/triggers).

## Page triggers, in firing order

| Trigger | Event | When |
|---|---|---|
| Consent Initialization | `gtm.init_consent` | Before everything. Consent tags only |
| Initialization | `gtm.init` | Before all other triggers |
| Page View | `gtm.js` | As the page starts to load |
| DOM Ready | `gtm.dom` | The HTML is complete |
| Window Loaded | `gtm.load` | Images and scripts have finished too |

A visitor who leaves before the page has fully loaded never reaches Window Loaded, so do not count page views with it.

## Interaction triggers

| Trigger | Event | Options | Misses |
|---|---|---|---|
| Click - All Elements | `gtm.click` | | Clicks inside iframes. Still hears clicks that another script stops, because it listens in the capture phase |
| Click - Just Links | `gtm.linkClick` | Wait for Tags, Check Validation | Clicks inside iframes, clicks that another script stops, and buttons styled as links |
| Form Submission | `gtm.formSubmit` | Wait for Tags, Check Validation | Forms sent by JavaScript, inside iframes, or whose event another script stops |
| Element Visibility | `gtm.elementVisibility` | By ID or CSS selector; once per page, once per element, or every time; minimum percent (50 by default); minimum time; observe DOM changes | Elements added later, unless Observe DOM changes is on |
| Scroll Depth | `gtm.scrollDepth` | Vertical, horizontal; percentages or pixels | Content that loads while scrolling |
| YouTube Video | `gtm.video` | Start, complete, pause/seek/buffer, progress by percent or seconds | Other players; videos added later if neither a YouTube embed nor its API was on the page at load |

Notes:

- Scroll Depth fires each threshold once per page, and fires at once for thresholds already visible on a short page.
- Visibility time adds up across separate viewings. Observing DOM changes or a selector that matches many elements costs performance.
- The YouTube option **Add JavaScript API support to all YouTube videos** can reload a video that is already playing.

## Other triggers

| Trigger | Event | Notes |
|---|---|---|
| Custom Event | Your event name | Exact and case-sensitive, or regex. The regex `.*` also matches all of GTM's own events |
| History Change | `gtm.historyChange` | `pushState`, `replaceState`, back/forward and hash changes. See [single-page apps](doc:google-tag-manager/setup/single-page-apps) |
| JavaScript Error | `gtm.pageError` | Uncaught errors only, and only after GTM has loaded |
| Timer | `gtm.timer` | Interval in milliseconds and an optional limit. Without a limit it runs until the visitor leaves |
| Trigger Group | | Fires when every trigger in it has fired |

Server containers have one general type, **Custom**, which checks conditions on each incoming event.
