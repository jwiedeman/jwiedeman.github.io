---
title: Lucky Orange
summary: Lucky Orange records sessions and builds heatmaps, form reports and funnels, and adds live chat and surveys, from one script; every plan has every feature and plans differ only in monthly sessions.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.luckyorange.com/pricing
  - https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
  - https://help-preview.luckyorange.com/article/342-what-information-does-lucky-orange-collect-about-my-visitors
  - https://help-preview.luckyorange.com/article/407-why-do-asterisks-show-in-session-recordings
  - https://help-preview.luckyorange.com/article/460-what-platforms-aren-t-compatible-with-lucky-orange
  - https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
  - https://developers.luckyorange.com/
---

Lucky Orange is a behavior tool for small and mid-sized websites, with its own Shopify app. Alongside session recordings it offers dynamic heatmaps, form analytics, conversion funnels, page insights, live chat, surveys, announcements and an AI assistant called Discovery (a paid add-on).

There are two products. The current Lucky Orange, with the `lo.js` script and the `LO` JavaScript object, replaced **Lucky Orange Classic**, which used a `_loq` queue. Classic accounts still exist and have their own prices, storage and help pages. This book covers the current product; see [Timeline](doc:lucky-orange/history/timeline) for Classic.

## How it works

1. You add a site and get a numeric site ID and a one-line script.
2. The script loads from `tools.luckyorange.com`, sets first-party cookies such as `lo-uid`, and creates a visitor profile and a session as soon as it loads, unless you [require consent](doc:lucky-orange/setup/consent).
3. It captures the page's HTML and every change to it, plus clicks, moves, scrolls, touches, console logs and images. Recordings and heatmaps are rebuilt from that, not from video.
4. Every keystroke in an input or text area is replaced with asterisks before it leaves the browser. That cannot be turned off.

## What it costs

| Plan | Sessions a month | Price a month, billed yearly | Billed monthly |
|---|---|---|---|
| Free | [[fact:lucky-orange#free_sessions]] | $0 | $0 |
| Build | 3,500 | $32 | $39 |
| Grow | 10,000 | $72 | Not shown |
| Expand | From 50,000 | $199 | $249 |
| Scale | From 300,000 | $839 | $1,049 |
| Enterprise | From 700,000 | Custom | Custom |

Published prices as of December 2026. Lucky Orange's help center describes Build as 5,000 sessions and Grow as 15,000; the pricing page is newer. All features and unlimited team members are on every plan; extra sites cost $5 a month each and share the plan's sessions. Storage is [[fact:lucky-orange#base_storage]], extendable to 365 days on paid plans. When sessions run out, tracking stops unless **Keep Me Tracking** upgrades you automatically; see [Limits](doc:lucky-orange/reference/limits).

## When to use something else

- **Apps.** Lucky Orange works only on websites and web apps, not native iOS or Android, Flutter, Cordova or Electron.
- **Shadow DOM.** Sites built with Lit or Polymer are not supported.
- **Long history by default.** Two months of storage is short for seasonal comparisons unless you pay for more.
- **You need typed text** in search boxes or forms. Lucky Orange never records it.

Start with [installing the script](doc:lucky-orange/setup/install).
