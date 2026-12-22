---
title: Common problems
summary: Why Hotjar shows no data, far fewer sessions than analytics, broken-looking recordings, blank areas or split sessions, and how to fix each.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820019419537
  - https://help.hotjar.com/hc/en-us/articles/36819965976977
  - https://help.hotjar.com/hc/en-us/articles/36819990504593
  - https://help.hotjar.com/hc/en-us/articles/36820026388881
  - https://help.hotjar.com/hc/en-us/articles/36819964544913
  - https://help.hotjar.com/hc/en-us/articles/36819988791313
  - https://help.hotjar.com/hc/en-us/articles/36819973371409
  - https://help.hotjar.com/hc/en-us/articles/36819957176721
  - https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
  - https://static.hotjar.com/c/hotjar-14.js?sv=6
order: 1
---

Start most checks by opening the page with `?hjDebug=1` and reading the browser console.

## No recordings at all

| Cause | Fix |
|---|---|
| Code missing, or the wrong site's code | Compare the `hjid` in the page source with the site ID, or use **View tracking code → Verify installation** in the site list |
| Two copies of the code | The console says `Multiple Hotjar tracking codes were detected on this page`. Remove one |
| This visit was sampled out | The debug console says `Included in session/CC sample? false`. [Force it in](doc:hotjar/setup/install#4-check-it) or try a new session |
| An automated or headless browser | Hotjar refuses user agents containing words such as `bot` or `headless` and logs `Hotjar not launching due to suspicious userAgent`. Test in a normal browser |
| AMP page, native app, or a host that forbids custom JavaScript | Hotjar cannot run there |
| Content Security Policy blocks the script or WebSocket | Look for CSP errors in the console; add the [allowances](doc:hotjar/setup/install#3-allow-it-through-your-content-security-policy) |
| Session capture is switched off | Turn it on in the site's settings |
| Page is plain HTTP, including `http://localhost` | Test on HTTPS |
| You browsed for under 30 seconds | Stay longer and interact, or allow short sessions |
| Your IP is blocked, or your browser sends Do Not Track | Test from another network or browser |
| Not enough time | Allow up to an hour |

The site list shows **Inactive** after an hour with no visits. That only means nobody came.

## Far fewer sessions than analytics

Expected. Hotjar [samples](doc:hotjar/reference/limits#sampling) above the daily allowance, drops sessions under 30 seconds and sessions with no interaction, skips HTTP pages, and cannot run for visitors who block scripts, cookies or storage, or have Do Not Track on. Targeting rules shrink it further. Use Hotjar for what people did, and your analytics tool for how many.

## Recordings look unstyled or images are missing

The player rebuilds pages on `insights.hotjar.com` and fetches your CSS, fonts and images from there. If your server blocks other origins, certain countries or IP ranges, or requires a login for assets, they fail.

- Fonts and icons as boxes: allow cross-origin requests for font files.
- 403 errors on assets: allow `https://insights.hotjar.com` as a referrer, or Hotjar's published IP addresses.
- 404 errors: the asset changed or was removed after the session. Old recordings of redesigned pages look broken for this reason.

## Blank areas in recordings

Hotjar does not capture inside iframes (embedded maps, chat widgets, third-party forms, ads), `<canvas>` or WebGL. Video elements show but their controls do not replay. Allowed iframe domains, in site settings, only help for iframes you host yourself.

## Recordings split or stop early

- The visitor was idle for [[fact:hotjar#session_timeout]], or the session hit [[fact:hotjar#session_max]].
- They reached a page without the code, or with a different site's code.
- They moved to another top-level domain or an external payment page. See [Subdomains and other domains](doc:hotjar/setup/cross-domain).

## Scrolling looks stuck

When both `html` and `body` have `overflow-x: hidden`, browsers do not report scrolling to JavaScript. Remove it from one of them.

## Survey does not appear

In debug mode, `POLL: Poll #… has matched` means targeting worked; `POLL: Poll was already submitted` means this browser already answered. To see it again, delete both the `_hjDonePolls` cookie and the local storage item of the same name; the script restores one from the other. If the survey uses an event and a user attribute, the `identify` call must come first.

## Text shows as asterisks

That is [masking](doc:hotjar/setup/masking). Numbers of [[fact:hotjar#digit_mask]] are always hidden; other masking can be adjusted.
