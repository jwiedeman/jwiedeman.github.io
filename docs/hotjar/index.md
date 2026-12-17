---
title: Hotjar
summary: Hotjar records sessions, builds heatmaps and runs on-site surveys from one script; it no longer takes new customers and existing accounts are being moved onto Contentsquare.
status: reviewed
checked: 2026-12-16
sources:
  - https://contentsquare.com/hotjar/
  - https://contentsquare.com/press/contentsquare-acquires-hotjar/
  - https://help.hotjar.com/hc/en-us/articles/46691014447761
  - https://help.hotjar.com/hc/en-us/articles/36819964438545
  - https://help.hotjar.com/hc/en-us/articles/36820043374865
  - https://help.hotjar.com/hc/en-us/articles/36820034051601
  - https://help.hotjar.com/hc/en-us/articles/36819957176721
  - https://help.hotjar.com/hc/en-us/articles/36819990504593
  - https://help.hotjar.com/hc/en-us/articles/36819956605329
  - https://support.contentsquare.com/hc/en-us/articles/37271913608721
---

Hotjar shows what visitors did on your pages: where they clicked and scrolled (heatmaps), what a single visit looked like (recordings), and what they said when asked (surveys). One script per site does all three.

## Status: being folded into Contentsquare

Contentsquare bought Hotjar in 2021 and merged the company into its group on 1 July 2025. Contentsquare's Hotjar page now says new Hotjar accounts cannot be created, and hotjar.com redirects to contentsquare.com. From [[fact:hotjar#move_start]], existing accounts are offered a 30-day trial of Contentsquare and then switched to it unless the account owner opts out. After a switch, Hotjar stops collecting and stays read-only for [[fact:hotjar#read_only_period]] before the data is deleted. [Moving to Contentsquare](doc:hotjar/admin/move-to-contentsquare) covers what carries over.

So this book is for people who still run Hotjar, who opted out of the move, or who are working out what an existing Hotjar setup does before it changes. If you are choosing a tool today, Hotjar is not on offer.

## How it works

1. An account holds one or more **organizations**, and each organization holds **sites**. Each site has its own tracking code with a numeric site ID.
2. The script loads from `static.hotjar.com`, sets first-party cookies, and streams page changes and interactions to Hotjar over a WebSocket.
3. Recordings are not video. Hotjar captures the page structure and what changed, then rebuilds the page in its player. Heatmaps are drawn from the same recorded sessions.
4. Surveys are separate. They are shown by targeting rules and count against a monthly response allowance, not the session allowance.

## What it captures and what it does not

| Captured | Not captured |
|---|---|
| Page structure and changes, clicks, taps, mouse movement, scrolling, page URLs | Keystrokes in form fields, unless you allow a field |
| Device, browser, country (can be suppressed) | Numbers of [[fact:hotjar#digit_mask]], email-like text, password fields |
| Events you send with `hj('event', ...)` | Content inside iframes, `<canvas>` and WebGL |
| User attributes you send with `hj('identify', ...)` | Pages served over plain HTTP |
| Browser console logs, if you turn that on | Visitors with Do Not Track on, cookies off, or the script blocked |

## Sampling decides how much you see

Each site has a daily session allowance set by the plan. When traffic exceeds it, Hotjar records an even sample through the day rather than stopping at midday. By default it also drops sessions shorter than 30 seconds. Both mean Hotjar shows far fewer sessions than your analytics tool, and that is expected. The rules are in [Limits](doc:hotjar/reference/limits).

## When to use something else

- **You need every session, or exact counts.** Hotjar samples; it is not an analytics counter.
- **You need replays of apps.** Hotjar is for websites. It does not work in native iOS, Android or desktop apps, or on AMP pages.
- **Your key screens live in iframes or canvas.** Those areas show up blank.
- **You cannot send page content to a third party.** Masking reduces what leaves the browser but you must configure it page by page.
- **You are starting fresh.** New Hotjar accounts are closed. Contentsquare, [Microsoft Clarity](doc:microsoft-clarity) and others cover the same ground.

Start with [installing the tracking code](doc:hotjar/setup/install), then [set up masking](doc:hotjar/setup/masking) before real traffic arrives.
