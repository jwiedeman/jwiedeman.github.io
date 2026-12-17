---
title: Common problems
summary: Why Lucky Orange shows no data, fewer visitors than analytics, asterisks, blank iframes or a sudden stop, and what to do about each.
status: reviewed
checked: 2026-12-16
sources:
  - https://help-preview.luckyorange.com/article/284-how-to-check-if-lucky-orange-was-installed-correctly
  - https://help-preview.luckyorange.com/article/275-faq-why-some-visitors-aren-t-tracked
  - https://help-preview.luckyorange.com/article/407-why-do-asterisks-show-in-session-recordings
  - https://help-preview.luckyorange.com/article/288-how-to-track-iframe-content
  - https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
  - https://help-preview.luckyorange.com/article/264-how-to-block-an-ip-address-including-your-own-from-being-tracked
  - https://developers.luckyorange.com/libraries/browser
  - https://developers.luckyorange.com/libraries/browser/content-security-policy
order: 1
---

## No data at all

| Cause | Fix |
|---|---|
| Script missing | Run **Check Tracking Code Status** from the code icon; add the script before `</head>` |
| CSP blocks it | Look for errors in the console and add the [CSP entries](doc:lucky-orange/setup/install#3-content-security-policy) |
| **Require Consent** is on but nothing calls `setConsentStatus(true)` | Add the [consent call](doc:lucky-orange/setup/consent), or turn the setting off |
| Your IP is blocked | Blocked visitors are not tracked and cannot see chat or surveys. Check **Settings → Blocked Visitors** |
| Session allowance used up | See below |

Turn on `localStorage.setItem('debug', '*')` to see what the script is doing.

## Tracking, chat and surveys stopped together

The plan's sessions for this 30-day cycle are used up. Upgrade, turn on **Keep Me Tracking**, or wait for the cycle to reset. See [Limits](doc:lucky-orange/reference/limits).

## Fewer visitors than your analytics tool

Visitors who opted out, have Do Not Track on, are blocked by IP, block JavaScript or use a tracker blocker, use very old browsers, or are known bots are not tracked. A 15-minute session timeout produces more sessions than tools that use 30 minutes, so compare visitors, not sessions.

## Asterisks in typed fields

Expected and permanent: Lucky Orange never records keystrokes.

## Grey box with a broken-page icon

That is an iframe from another source, such as a review widget, a hosted form or a social feed. Lucky Orange cannot see inside it. If you control the iframe's content, add the tracking code inside it too.

## "LO is not defined"

Your code ran before the script loaded. Wrap calls in `window.LOQ.push(['ready', ...])` and wait for the module with `LO.$internal.ready(...)`, as in [Track events](doc:lucky-orange/setup/track-events).
